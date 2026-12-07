import React, { useState, useMemo } from 'react';
import { Coins, Sparkles, RefreshCw, BookOpen, Clock, Hash, Zap, CheckCircle2 } from 'lucide-react';
import { findHexagramByLines, HexagramMeta, HEXAGRAMS_64 } from '../utils/ichingData.ts';
import { InterpretationResultView } from './InterpretationResultView.tsx';
import { AncientIChingCoin } from './AncientIChingCoin.tsx';
import { NajiaTable } from './NajiaTable.tsx';
import { buildLiuyaoChart, castMeihuaByNumbers, castMeihuaByCurrentTime, LiuyaoChart } from '../utils/liuyaoEngine.ts';
import { SupportedLang, t } from '../utils/i18n.ts';

interface TossLine {
  round: number; // 1 to 6
  coins: [number, number, number]; // 2 or 3
  sum: number; // 6, 7, 8, 9
  isYang: boolean; // 7, 9 are Yang
  isMoving: boolean; // 6, 9 are Moving
  name: string;
}

interface IChingModuleProps {
  onOpenConsult?: () => void;
  currentLang?: SupportedLang;
}

// Âm thanh kim loại gieo xu rơi xuống khay (Web Audio API không cần file ngoài)
function playCoinClinkSound() {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [0.01, 0.07, 0.14].forEach((delay, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2400 + i * 420 + Math.random() * 80, now + delay);
      osc.frequency.exponentialRampToValueAtTime(1200, now + delay + 0.12);
      gain.gain.setValueAtTime(0.06, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.13);
    });
  } catch {}
}

export const IChingModule: React.FC<IChingModuleProps> = ({ onOpenConsult, currentLang = 'vi' }) => {
  // Method: 'liuyao' (3 coins) | 'meihua_num' (mind numbers) | 'meihua_time' (lunar time)
  const [method, setMethod] = useState<'liuyao' | 'meihua_num' | 'meihua_time'>('liuyao');
  
  const [question, setQuestion] = useState('Dự định công việc, tài vận và nhân duyên trong thời gian tới');
  
  // Liuyao state
  const [tosses, setTosses] = useState<TossLine[]>([]);
  const [isTossing, setIsTossing] = useState(false);
  const [currentCoins, setCurrentCoins] = useState<[number, number, number]>([3, 2, 3]);

  // Meihua Number input state
  const [meihuaNum1, setMeihuaNum1] = useState<number>(7);
  const [meihuaNum2, setMeihuaNum2] = useState<number>(18);
  const [meihuaMovingInput, setMeihuaMovingInput] = useState<number | ''>('');

  // Meihua Time state
  const [timeResult, setTimeResult] = useState<{
    queChu: HexagramMeta;
    movingLines: number[];
    queBien: HexagramMeta;
  } | null>(null);

  // Interpretation state
  const [interpretation, setInterpretation] = useState<any>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // 1. LIUYAO TOSS ONCE
  const handleTossOnce = () => {
    if (tosses.length >= 6 || isTossing) return;
    setIsTossing(true);

    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(20);
      } catch {}
    }

    let flips = 0;
    const interval = setInterval(() => {
      setCurrentCoins([
        Math.random() > 0.5 ? 3 : 2,
        Math.random() > 0.5 ? 3 : 2,
        Math.random() > 0.5 ? 3 : 2
      ]);
      flips++;
      if (flips >= 9) {
        clearInterval(interval);
        const finalCoins: [number, number, number] = [
          Math.random() > 0.5 ? 3 : 2,
          Math.random() > 0.5 ? 3 : 2,
          Math.random() > 0.5 ? 3 : 2
        ];
        setCurrentCoins(finalCoins);
        const sum = finalCoins[0] + finalCoins[1] + finalCoins[2];
        const isYang = sum === 7 || sum === 9;
        const isMoving = sum === 6 || sum === 9;

        playCoinClinkSound();

        if ('vibrate' in navigator) {
          try {
            navigator.vibrate([15, 30, 20]);
          } catch {}
        }

        let name = '';
        if (sum === 6) name = 'Lão Âm (Hào Động biến Dương)';
        else if (sum === 7) name = 'Thiếu Dương (Dương Tĩnh)';
        else if (sum === 8) name = 'Thiếu Âm (Âm Tĩnh)';
        else if (sum === 9) name = 'Lão Dương (Hào Động biến Âm)';

        setTosses(prev => [
          ...prev,
          {
            round: prev.length + 1,
            coins: finalCoins,
            sum,
            isYang,
            isMoving,
            name
          }
        ]);
        setIsTossing(false);
      }
    }, 90);
  };

  // 2. LIUYAO QUICK TOSS ALL
  const handleQuickToss = () => {
    if (isTossing) return;
    const newTosses: TossLine[] = [];
    for (let i = 1; i <= 6; i++) {
      const c1 = Math.random() > 0.5 ? 3 : 2;
      const c2 = Math.random() > 0.5 ? 3 : 2;
      const c3 = Math.random() > 0.5 ? 3 : 2;
      const sum = c1 + c2 + c3;
      const isYang = sum === 7 || sum === 9;
      const isMoving = sum === 6 || sum === 9;

      let name = '';
      if (sum === 6) name = 'Lão Âm (Hào Động biến Dương)';
      else if (sum === 7) name = 'Thiếu Dương (Dương Tĩnh)';
      else if (sum === 8) name = 'Thiếu Âm (Âm Tĩnh)';
      else if (sum === 9) name = 'Lão Dương (Hào Động biến Âm)';

      newTosses.push({
        round: i,
        coins: [c1, c2, c3],
        sum,
        isYang,
        isMoving,
        name
      });
    }
    setTosses(newTosses);
    setInterpretation(null);
  };

  // 3. MEIHUA CAST BY NUMBERS
  const handleCastMeihuaNumbers = () => {
    const res = castMeihuaByNumbers(
      meihuaNum1,
      meihuaNum2,
      typeof meihuaMovingInput === 'number' ? meihuaMovingInput : undefined
    );
    // Convert to tosses format for consistent pipeline
    const lines = res.queChu.lines;
    const movingSet = new Set(res.movingLines);
    const convertedTosses: TossLine[] = lines.map((val, idx) => {
      const round = idx + 1;
      const isMoving = movingSet.has(round);
      const isYang = val === 1;
      const sum = isYang ? (isMoving ? 9 : 7) : (isMoving ? 6 : 8);
      let name = isYang ? (isMoving ? 'Lão Dương' : 'Thiếu Dương') : (isMoving ? 'Lão Âm' : 'Thiếu Âm');
      return {
        round,
        coins: isYang ? [3, 2, 2] : [2, 2, 2],
        sum,
        isYang,
        isMoving,
        name
      };
    });
    setTosses(convertedTosses);
    setInterpretation(null);
  };

  // 4. MEIHUA CAST BY TIME
  const handleCastMeihuaTime = () => {
    const res = castMeihuaByCurrentTime(new Date());
    setTimeResult(res);

    const lines = res.queChu.lines;
    const movingSet = new Set(res.movingLines);
    const convertedTosses: TossLine[] = lines.map((val, idx) => {
      const round = idx + 1;
      const isMoving = movingSet.has(round);
      const isYang = val === 1;
      const sum = isYang ? (isMoving ? 9 : 7) : (isMoving ? 6 : 8);
      let name = isYang ? (isMoving ? 'Lão Dương' : 'Thiếu Dương') : (isMoving ? 'Lão Âm' : 'Thiếu Âm');
      return {
        round,
        coins: isYang ? [3, 2, 2] : [2, 2, 2],
        sum,
        isYang,
        isMoving,
        name
      };
    });
    setTosses(convertedTosses);
    setInterpretation(null);
  };

  const handleReset = () => {
    setTosses([]);
    setInterpretation(null);
    setErrorMsg(null);
    setTimeResult(null);
  };

  const isComplete = tosses.length === 6;
  let primaryLines: number[] = [];
  let transformedLines: number[] = [];
  let movingPositions: number[] = [];

  if (isComplete) {
    primaryLines = tosses.map(t => (t.isYang ? 1 : 0));
    transformedLines = tosses.map(t => {
      if (t.isMoving) {
        return t.isYang ? 0 : 1;
      }
      return t.isYang ? 1 : 0;
    });
    movingPositions = tosses.filter(t => t.isMoving).map(t => t.round);
  }

  const primaryHex = isComplete ? findHexagramByLines(primaryLines) : null;
  const hasMoving = movingPositions.length > 0;
  const transformedHex = isComplete && hasMoving ? findHexagramByLines(transformedLines) : null;

  // Build full Liu Yao Chart
  const liuyaoChart: LiuyaoChart | null = useMemo(() => {
    if (!isComplete || !primaryHex) return null;
    return buildLiuyaoChart(primaryHex, movingPositions);
  }, [isComplete, primaryHex, movingPositions]);

  // AI Interpretation trigger
  const handleInterpretIChing = async () => {
    if (!isComplete || !primaryHex || !liuyaoChart) return;
    setIsLoadingAi(true);
    setErrorMsg(null);
    try {
      const linesSummary = liuyaoChart.lines.map(l => 
        `Hào ${l.position} (${l.positionName}): ${l.isYang ? 'Dương' : 'Âm'} ${l.isMoving ? '[ĐỘNG]' : ''} | Nạp Giáp: ${l.ganChi} | Lục Thân: ${l.liuQin} | Lục Thú: ${l.liuShou} ${l.isShi ? '[THẾ]' : ''} ${l.isYing ? '[ỨNG]' : ''}`
      ).join('\n');

      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feature: 'iching',
          charts: {},
          params: {
            question: question.trim() || 'Dự đoán thời vận sự việc',
            lang: currentLang,
            queChu: {
              name: primaryHex.name,
              number: primaryHex.number,
              hanzi: primaryHex.hanzi,
              symbol: primaryHex.symbol,
              nature: primaryHex.nature,
              quaiTu: primaryHex.quaiTu,
              tuongTruyen: primaryHex.tuongTruyen,
              trigrams: `${primaryHex.trigramUpper} Thượng, ${primaryHex.trigramLower} Hạ`,
              lines: primaryLines
            },
            queBien: transformedHex ? {
              name: transformedHex.name,
              number: transformedHex.number,
              hanzi: transformedHex.hanzi,
              symbol: transformedHex.symbol,
              nature: transformedHex.nature,
              quaiTu: transformedHex.quaiTu,
              tuongTruyen: transformedHex.tuongTruyen,
              trigrams: `${transformedHex.trigramUpper} Thượng, ${transformedHex.trigramLower} Hạ`,
              lines: transformedLines
            } : undefined,
            movingLines: movingPositions,
            najiaData: {
              palace: liuyaoChart.palace,
              dayGanChi: liuyaoChart.dayGanChi,
              monthGanChi: liuyaoChart.monthGanChi,
              meihua: liuyaoChart.meihua,
              linesSummary
            }
          }
        })
      });

      const text = await response.text();
      let resData: any = {};
      try {
        resData = JSON.parse(text);
      } catch (parseErr) {
        throw new Error(`Máy chủ phản hồi không đúng định dạng (${response.status})`);
      }
      if (!response.ok) {
        throw new Error(resData?.error || 'Lỗi khi luận giải quẻ');
      }
      setInterpretation(resData.data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Không thể thỉnh quẻ và luận giải');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const renderHexLine = (isYang: boolean, isMoving: boolean) => {
    if (isYang) {
      return (
        <div className={`h-3.5 sm:h-4 w-36 sm:w-44 rounded-xs transition-all ${
          isMoving ? 'bg-amber-600 ring-2 ring-amber-400' : 'bg-[#991B1B]'
        }`} />
      );
    }
    return (
      <div className="flex gap-2 w-36 sm:w-44 justify-between">
        <div className={`h-3.5 sm:h-4 w-16 sm:w-20 rounded-xs transition-all ${
          isMoving ? 'bg-amber-600 ring-2 ring-amber-400' : 'bg-[#1C1917]'
        }`} />
        <div className={`h-3.5 sm:h-4 w-16 sm:w-20 rounded-xs transition-all ${
          isMoving ? 'bg-amber-600 ring-2 ring-amber-400' : 'bg-[#1C1917]'
        }`} />
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-sans">
      
      {/* Intro Header Card */}
      <div className="bg-[#FAF7F2] border-2 border-[#E7DEC8] rounded-sm p-4 sm:p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-2 right-4 pointer-events-none select-none text-8xl font-serif text-[#991B1B]/5">
          易
        </div>
        
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#78350F]">
            <Coins className="w-4 h-4 text-[#991B1B]" />
            <span>{t('iching_title', currentLang)}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1917]">
            {t('iching_title', currentLang)}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed max-w-3xl">
            {t('iching_subtitle', currentLang)}
          </p>
        </div>

        {/* Method Switcher Tabs */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E7DEC8]/80 mt-4 text-xs font-medium">
          <button
            type="button"
            onClick={() => { setMethod('liuyao'); handleReset(); }}
            className={`px-3 py-1.5 rounded-xs border cursor-pointer transition-colors flex items-center gap-1.5 ${
              method === 'liuyao'
                ? 'bg-[#991B1B] text-white border-[#7F1D1D] font-bold shadow-xs'
                : 'bg-white text-[#44403C] border-[#D6CEBE] hover:bg-stone-50'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            <span>{t('iching_method_liuyao', currentLang)}</span>
          </button>

          <button
            type="button"
            onClick={() => { setMethod('meihua_num'); handleReset(); }}
            className={`px-3 py-1.5 rounded-xs border cursor-pointer transition-colors flex items-center gap-1.5 ${
              method === 'meihua_num'
                ? 'bg-[#991B1B] text-white border-[#7F1D1D] font-bold shadow-xs'
                : 'bg-white text-[#44403C] border-[#D6CEBE] hover:bg-stone-50'
            }`}
          >
            <Hash className="w-3.5 h-3.5" />
            <span>{t('iching_method_meihua_num', currentLang)}</span>
          </button>

          <button
            type="button"
            onClick={() => { setMethod('meihua_time'); handleReset(); }}
            className={`px-3 py-1.5 rounded-xs border cursor-pointer transition-colors flex items-center gap-1.5 ${
              method === 'meihua_time'
                ? 'bg-[#991B1B] text-white border-[#7F1D1D] font-bold shadow-xs'
                : 'bg-white text-[#44403C] border-[#D6CEBE] hover:bg-stone-50'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{t('iching_method_meihua_time', currentLang)}</span>
          </button>
        </div>
      </div>

      {/* Question Input Section */}
      <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 sm:p-5 shadow-xs space-y-3">
        <label className="block text-xs uppercase tracking-wider font-bold text-[#78350F]">
          Tâm Niệm Sở Cầu / Câu Hỏi Khi Gieo Quẻ:
        </label>
        <div className="relative">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t('iching_question_placeholder', currentLang)}
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-[#D6CEBE] rounded-xs text-xs sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#991B1B] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Divination Interactive Section */}
      <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 sm:p-6 shadow-xs space-y-6">
        
        {/* METHOD 1: 3 COINS LIU YAO */}
        {method === 'liuyao' && (
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center p-6 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#78350F] font-semibold">
                Khay Gieo Đồng Xu Cổ Càn Long
              </span>

              {/* 3 Ancient Coins */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 py-2">
                {currentCoins.map((val, idx) => (
                  <AncientIChingCoin
                    key={idx}
                    side={val}
                    isFlipping={isTossing}
                    coinIndex={idx as 0 | 1 | 2}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleTossOnce}
                  disabled={isComplete || isTossing}
                  className="px-5 py-2.5 bg-[#991B1B] hover:bg-[#7F1D1D] disabled:opacity-50 text-white rounded-xs font-serif font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <Coins className="w-4 h-4" />
                  <span>
                    {isComplete ? 'Đã Đủ 6 Hào' : t('iching_toss_coin', currentLang, { n: tosses.length + 1 })}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleQuickToss}
                  disabled={isTossing}
                  className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-[#44403C] rounded-xs font-medium text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t('iching_toss_all', currentLang)}</span>
                </button>

                {tosses.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-2.5 bg-white border border-[#D6CEBE] hover:bg-stone-50 text-[#78716C] rounded-xs text-xs transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t('iching_reset', currentLang)}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* METHOD 2: MEIHUA NUMBERS */}
        {method === 'meihua_num' && (
          <div className="p-5 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-4">
            <div className="text-xs font-semibold text-[#78350F] flex items-center gap-1.5">
              <Hash className="w-4 h-4 text-[#991B1B]" />
              <span>Mai Hoa Dịch Số — Khởi Quẻ Theo Tâm Niệm Báo Số</span>
            </div>
            <p className="text-xs text-[#57534E]">
              Tâm khởi niệm lành, nghĩ đến việc cần hỏi và nhập các con số ngẫu nhiên xuất hiện trong tâm trí bạn.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                  {t('meihua_num1', currentLang)}
                </label>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={meihuaNum1}
                  onChange={(e) => setMeihuaNum1(parseInt(e.target.value, 10) || 1)}
                  className="w-full px-3 py-2 bg-white border border-[#D6CEBE] rounded-xs text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                  {t('meihua_num2', currentLang)}
                </label>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={meihuaNum2}
                  onChange={(e) => setMeihuaNum2(parseInt(e.target.value, 10) || 1)}
                  className="w-full px-3 py-2 bg-white border border-[#D6CEBE] rounded-xs text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#44403C] mb-1">
                  {t('meihua_num3', currentLang)}
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={meihuaMovingInput}
                  placeholder="Tự động tính"
                  onChange={(e) => setMeihuaMovingInput(e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 bg-white border border-[#D6CEBE] rounded-xs text-xs font-mono"
                />
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={handleCastMeihuaNumbers}
                className="px-5 py-2 bg-[#991B1B] hover:bg-[#7F1D1D] text-white rounded-xs font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('meihua_btn_cast', currentLang)}</span>
              </button>
              {tosses.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2 bg-white border border-[#D6CEBE] hover:bg-stone-50 text-[#78716C] rounded-xs text-xs transition-colors cursor-pointer"
                >
                  {t('iching_reset', currentLang)}
                </button>
              )}
            </div>
          </div>
        )}

        {/* METHOD 3: MEIHUA CURRENT TIME */}
        {method === 'meihua_time' && (
          <div className="p-5 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-4">
            <div className="text-xs font-semibold text-[#78350F] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#991B1B]" />
              <span>Mai Hoa Dịch Số — Khởi Quẻ Theo Thiên Thời Âm Lịch</span>
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed">
              {t('meihua_time_desc', currentLang)}
            </p>

            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleCastMeihuaTime}
                className="px-5 py-2.5 bg-[#991B1B] hover:bg-[#7F1D1D] text-white rounded-xs font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Thỉnh Quẻ Theo Thời Khắc Hiện Tại</span>
              </button>
              {tosses.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2.5 bg-white border border-[#D6CEBE] hover:bg-stone-50 text-[#78716C] rounded-xs text-xs transition-colors cursor-pointer"
                >
                  {t('iching_reset', currentLang)}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Hexagram Preview Box (Visual 6 lines) */}
        {tosses.length > 0 && (
          <div className="p-4 sm:p-5 bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E7DEC8]">
              <span className="text-xs font-bold font-serif text-[#78350F] uppercase tracking-wider">
                Diễn Tiến 6 Hào (Từ Hào 1 Sơ Hào đến Hào 6 Thượng Hào)
              </span>
              <span className="text-xs text-[#78716C] font-mono">
                {tosses.length}/6 Hào
              </span>
            </div>

            <div className="flex flex-col-reverse items-center justify-center gap-2.5 py-2">
              {tosses.map((toss) => (
                <div key={toss.round} className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#78350F] w-12 text-right">
                    Hào {toss.round}:
                  </span>
                  {renderHexLine(toss.isYang, toss.isMoving)}
                  <span className={`text-[11px] font-medium w-36 ${toss.isMoving ? 'text-amber-700 font-bold' : 'text-[#57534E]'}`}>
                    {toss.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FULL NAJIA TABLE & PALACE DISPLAY */}
        {isComplete && liuyaoChart && (
          <div className="space-y-4 pt-2">
            <NajiaTable chart={liuyaoChart} currentLang={currentLang} />

            {/* Trigger AI interpretation button */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleInterpretIChing}
                disabled={isLoadingAi}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#991B1B] to-[#7F1D1D] hover:from-[#7F1D1D] hover:to-[#5E1212] text-white rounded-xs font-serif font-bold text-sm sm:text-base shadow-md transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {isLoadingAi ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                    <span>{t('iching_asking_ai', currentLang)}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{t('iching_btn_interpret', currentLang)}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xs text-xs text-rose-800">
            {errorMsg}
          </div>
        )}
      </div>

      {/* AI INTERPRETATION DETAILED RESULT */}
      {interpretation && (
        <div className="pt-4">
          <InterpretationResultView
            feature="iching"
            data={interpretation}
            title={`Chu Dịch Luận Giải: ${question}`}
            onOpenConsult={onOpenConsult}
            primaryHex={primaryHex || undefined}
            transformedHex={transformedHex || undefined}
            tosses={tosses}
            question={question}
          />
        </div>
      )}
    </div>
  );
};
