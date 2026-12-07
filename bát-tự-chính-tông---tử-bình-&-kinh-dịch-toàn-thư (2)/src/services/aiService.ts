import crypto from 'crypto';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT } from '../../prompts/system.ts';
import {
  buildLifetimePrompt, lifetimeSchema,
  buildCouplePrompt, coupleSchema,
  buildChildBirthPrompt, childBirthSchema,
  buildGrandOpeningHourPrompt, grandOpeningHourSchema,
  buildYearOpeningPrompt, yearOpeningSchema,
  buildLoveMarriagePrompt, loveMarriageSchema,
  buildHouseDirectionPrompt, houseDirectionSchema,
  buildCareerPrompt, careerSchema,
  buildBossStaffPrompt, bossStaffSchema,
  buildYearFortunePrompt, yearFortuneSchema,
  buildIChingPrompt, ichingSchema,
  buildCalendarAdvicePrompt, calendarAdviceSchema,
  buildWealthVaultPrompt, wealthVaultSchema
} from '../../prompts/index.ts';

// In-memory cache: hash -> { result: any, timestamp: number }
const cache = new Map<string, { result: any; timestamp: number }>();
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

// IP Rate limit map: ip -> { count: number, resetAt: number }
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 30;

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  entry.count++;
  return true;
}

export function computeCacheKey(feature: string, charts: any, params: any): string {
  const payload = JSON.stringify({ feature, charts, params });
  return crypto.createHash('sha256').update(payload).digest('hex');
}

// Clean JSON response from LLM if wrapped in backticks
function cleanJsonOutput(text: string): string {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return cleaned.trim();
}

async function callDeepSeek(systemPrompt: string, userPrompt: string): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error('DEEPSEEK_API_KEY is not configured');
  }

  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.4,
      response_format: { type: 'json_object' }
    }),
    signal: AbortSignal.timeout(35000)
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`DeepSeek API error ${response.status}: ${errBody}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('Empty response from DeepSeek API');
  }
  return content;
}

const DEFAULT_GEMINI_KEY = 'AQ.Ab8RN6Knu_k5fM4XZSeZkz7hLvcBr_myRZfAfRSA6LACXzS9Nw';

async function callGemini(systemPrompt: string, userPrompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY || DEFAULT_GEMINI_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const ai = new GoogleGenAI({ apiKey });
  const candidateModels = ['gemini-3.1-flash-lite', 'gemini-3.8-flash'];
  let lastErr: any = null;

  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }
        ],
        config: {
          temperature: 0.4,
          responseMimeType: 'application/json'
        }
      });

      const text = response.text;
      if (text) {
        return text;
      }
    } catch (err: any) {
      lastErr = err;
      console.warn(`Gemini model ${model} attempt failed:`, err.message?.slice(0, 100));
    }
  }

  throw lastErr || new Error('Empty response from Gemini API');
}

export async function interpretFeature(feature: string, charts: any, params: any): Promise<any> {
  // Check cache first
  const cacheKey = computeCacheKey(feature, charts, params);
  const cached = cache.get(cacheKey);
  if (cached && (Date.now() - cached.timestamp < CACHE_TTL_MS)) {
    return cached.result;
  }

  let userPrompt = '';
  let schema: any = null;

  switch (feature) {
    case 'lifetime': {
      userPrompt = buildLifetimePrompt(JSON.stringify(charts.mainChart || charts), params?.userQuestion);
      schema = lifetimeSchema;
      break;
    }
    case 'couple': {
      userPrompt = buildCouplePrompt(
        JSON.stringify(charts.chartA),
        JSON.stringify(charts.chartB),
        params?.userQuestion
      );
      schema = coupleSchema;
      break;
    }
    case 'child_birth': {
      userPrompt = buildChildBirthPrompt(
        params.expectedDate,
        JSON.stringify(params.chartsByHour),
        charts.parentChart ? JSON.stringify(charts.parentChart) : undefined
      );
      schema = childBirthSchema;
      break;
    }
    case 'grand_opening_hour': {
      userPrompt = buildGrandOpeningHourPrompt(
        JSON.stringify(charts.mainChart || charts),
        params.targetDate,
        JSON.stringify(params.hoursWithStems),
        params.businessType
      );
      schema = grandOpeningHourSchema;
      break;
    }
    case 'year_opening': {
      userPrompt = buildYearOpeningPrompt(
        JSON.stringify(charts.mainChart || charts),
        params.yearPillar,
        params.currentLuck,
        params.businessPlan
      );
      schema = yearOpeningSchema;
      break;
    }
    case 'love_marriage': {
      userPrompt = buildLoveMarriagePrompt(
        JSON.stringify(charts.mainChart || charts),
        params.gender,
        JSON.stringify(params.yearsList),
        params.currentStatus
      );
      schema = loveMarriageSchema;
      break;
    }
    case 'house_direction': {
      userPrompt = buildHouseDirectionPrompt(
        JSON.stringify(charts.mainChart || charts),
        params.menhQuai,
        params.houseDirection,
        params.additionalNotes
      );
      schema = houseDirectionSchema;
      break;
    }
    case 'career': {
      userPrompt = buildCareerPrompt(
        JSON.stringify(charts.mainChart || charts),
        params.currentIndustry,
        params.ambition
      );
      schema = careerSchema;
      break;
    }
    case 'boss_staff': {
      userPrompt = buildBossStaffPrompt(
        JSON.stringify(charts.chartBoss),
        JSON.stringify(charts.chartStaff),
        params.currentRole
      );
      schema = bossStaffSchema;
      break;
    }
    case 'year_fortune': {
      const yr = params.targetYear || 2026;
      userPrompt = buildYearFortunePrompt(
        JSON.stringify(charts.mainChart || charts),
        yr,
        params.targetYearStemBranch || `${yr}`,
        params.userQuestion
      );
      schema = yearFortuneSchema;
      break;
    }
    case 'iching': {
      userPrompt = buildIChingPrompt(
        params.question,
        params.queChu,
        params.queBien,
        params.movingLines,
        params.najiaData,
        params.lang
      );
      schema = ichingSchema;
      break;
    }
    case 'calendar': {
      userPrompt = buildCalendarAdvicePrompt(
        params.dateInfo,
        params.userAgeYearCanChi,
        params.purpose,
        params.lang
      );
      schema = calendarAdviceSchema;
      break;
    }
    case 'wealth_vault': {
      userPrompt = buildWealthVaultPrompt(
        JSON.stringify(charts.mainChart || charts),
        JSON.stringify(params.yearsList || []),
        params.investField,
        params.userQuestion
      );
      schema = wealthVaultSchema;
      break;
    }
    default:
      throw new Error(`Unsupported feature: ${feature}`);
  }

  // Attempt call with retry once if JSON invalid
  let rawJson = '';
  let parsed: any = null;
  let lastError: any = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      if (process.env.DEEPSEEK_API_KEY && process.env.DEEPSEEK_API_KEY.trim() !== '') {
        try {
          rawJson = await callDeepSeek(SYSTEM_PROMPT, userPrompt);
        } catch (dsErr) {
          console.warn('DeepSeek call failed, attempting Gemini fallback:', dsErr);
          if (process.env.GEMINI_API_KEY) {
            rawJson = await callGemini(SYSTEM_PROMPT, userPrompt);
          } else {
            throw dsErr;
          }
        }
      } else if (process.env.GEMINI_API_KEY || DEFAULT_GEMINI_KEY) {
        rawJson = await callGemini(SYSTEM_PROMPT, userPrompt);
      } else {
        throw new Error('Chưa cấu hình GEMINI_API_KEY hoặc DEEPSEEK_API_KEY trong môi trường.');
      }

      const cleaned = cleanJsonOutput(rawJson);
      parsed = JSON.parse(cleaned);

      // Validate with zod
      if (schema) {
        const validation = schema.safeParse(parsed);
        if (!validation.success) {
          console.warn('Schema validation warning (retrying):', validation.error);
          if (attempt === 0) {
            userPrompt += '\n\nLƯU Ý QUAN TRỌNG: Lần trước trả về chưa đúng định dạng. Vui lòng trả về CHÍNH XÁC cấu trúc JSON theo đúng các trường đã yêu cầu.';
            continue;
          }
        }
      }
      break; // Success
    } catch (err: any) {
      lastError = err;
      if (attempt === 0) {
        console.warn('Attempt 1 failed, retrying once...', err.message);
        continue;
      }
    }
  }

  if (!parsed) {
    throw new Error(`Không thể luận giải: ${lastError?.message || 'Lỗi xử lý AI'}`);
  }

  // Save to cache
  cache.set(cacheKey, { result: parsed, timestamp: Date.now() });
  return parsed;
}
