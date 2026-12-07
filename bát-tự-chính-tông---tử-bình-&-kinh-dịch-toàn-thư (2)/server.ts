import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { getBaziChart } from './src/services/chartAdapter.ts';
import { interpretFeature, checkRateLimit } from './src/services/aiService.ts';
import { analyzeBazi } from './src/engine/index.ts';
import { render as renderBaziReport } from './src/engine/report.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '10mb' }));

  // API 1: /api/chart - Adapter lập lá số Bát Tự
  app.post('/api/chart', async (req: Request, res: Response) => {
    try {
      const { fullName, gender, birthDate, birthHour, birthMinute, timeZone, placeOfBirth } = req.body;
      if (!birthDate || gender === undefined) {
        return res.status(400).json({ error: 'Thiếu thông tin ngày sinh hoặc giới tính' });
      }

      const chart = await getBaziChart({
        fullName: fullName || 'Đương số',
        gender: gender || 'Nam',
        birthDate,
        birthHour: birthHour !== undefined ? parseInt(birthHour, 10) : 12,
        birthMinute: birthMinute !== undefined ? parseInt(birthMinute, 10) : 0,
        timeZone: timeZone !== undefined ? parseInt(timeZone, 10) : 7,
        placeOfBirth: placeOfBirth || 'Việt Nam'
      });

      return res.json(chart);
    } catch (err: any) {
      console.error('Error generating chart:', err);
      return res.status(500).json({ error: 'Lỗi khi lập lá số: ' + err.message });
    }
  });

  // API 1B: /api/bazi - Lập lá số Bát Tự & Đại Vận chuẩn xác (lunar-javascript)
  app.post('/api/bazi', (req: Request, res: Response) => {
    try {
      const { year, month, day, hour, minute, female } = req.body;
      if (!year || !month || !day) {
        return res.status(400).json({ error: 'Thiếu năm, tháng hoặc ngày sinh' });
      }

      const result = analyzeBazi(
        parseInt(year, 10),
        parseInt(month, 10),
        parseInt(day, 10),
        hour !== undefined ? parseInt(hour, 10) : 12,
        {
          female: Boolean(female),
          minute: minute !== undefined ? parseInt(minute, 10) : 0
        }
      );

      const reportText = renderBaziReport(result);
      return res.json({ success: true, data: result, reportText });
    } catch (err: any) {
      console.error('Error calculating bazi:', err);
      return res.status(500).json({ error: 'Lỗi tính toán Bát Tự: ' + err.message });
    }
  });

  // API 2: /api/interpret - Luận giải chuyên sâu qua AI
  app.post('/api/interpret', async (req: Request, res: Response) => {
    try {
      const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';
      if (!checkRateLimit(clientIp)) {
        return res.status(429).json({ error: 'Quá nhiều yêu cầu. Vui lòng thử lại sau 1 phút.' });
      }

      const { feature, charts, params } = req.body;
      if (!feature) {
        return res.status(400).json({ error: 'Thiếu tham số feature chuyên đề' });
      }

      const result = await interpretFeature(feature, charts || {}, params || {});
      return res.json({ success: true, feature, data: result });
    } catch (err: any) {
      console.error('Error interpreting feature:', err);
      return res.status(500).json({ error: err.message || 'Lỗi khi gửi luận giải AI' });
    }
  });

  // API 3: /api/status - Trạng thái cấu hình server
  app.get('/api/status', (req: Request, res: Response) => {
    res.json({
      hasCustomChartEngine: !!process.env.CHART_ENGINE_URL,
      customChartEngineUrl: process.env.CHART_ENGINE_URL ? 'Đã định cấu hình URL' : 'Đang dùng engine nội suy chuẩn thiên văn',
      aiProvider: process.env.DEEPSEEK_API_KEY ? 'DeepSeek AI' : (process.env.GEMINI_API_KEY ? 'Google Gemini' : 'Chưa định cấu hình API Key'),
      serverTime: new Date().toISOString()
    });
  });

  // Mount Vite middleware in dev or static files in prod
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server khởi chạy tại: http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Không thể khởi động server:', err);
});
