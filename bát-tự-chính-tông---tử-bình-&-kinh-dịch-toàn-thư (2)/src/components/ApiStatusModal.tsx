import React, { useEffect, useState } from 'react';
import { Activity, CheckCircle2, Server, Cpu, RefreshCw, X } from 'lucide-react';

interface ApiStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApiStatusModal: React.FC<ApiStatusModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStatus = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/status');
      const data = await res.json();
      setStatus(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchStatus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm max-w-2xl w-full p-5 sm:p-6 shadow-xl space-y-5 animate-in fade-in zoom-in-95 duration-150 text-[#1C1917] max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1C1917] text-amber-200 flex items-center justify-center font-bold text-sm shadow-sm">
              <Activity className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#1C1917]">
                Tình Trạng Kết Nối & Cấu Hình Hệ Thống
              </h3>
              <p className="text-[11px] text-[#78350F]">Kiến trúc an toàn qua Server Proxy</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Chart Engine Card */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-2">
              <div className="flex items-center gap-1.5">
                <Server className="w-4 h-4 text-[#991B1B]" />
                <h4 className="font-serif font-bold text-sm text-[#1C1917]">Engine Tính Lập Lá Số</h4>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-sm text-[10px] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>Hoạt Động</span>
              </span>
            </div>
            <div className="text-xs space-y-1.5 text-[#44403C]">
              <p>
                <strong>Trạng thái:</strong> {status?.customChartEngineUrl || 'Đang kết nối'}
              </p>
              <p className="text-[#57534E] leading-relaxed text-[11px]">
                Thuật toán thiên văn Julian Day Number tính chuẩn xác 4 trụ Can Chi, 10 Thần, Tàng Can, Nạp Âm 60 Hoa Giáp, Mệnh Quái Bát Trạch và 8 chu kỳ đại vận.
              </p>
            </div>
          </div>

          {/* AI Interpretation Engine Card */}
          <div className="bg-white border border-[#E7DEC8] rounded-sm p-4 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-2">
              <div className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#B45309]" />
                <h4 className="font-serif font-bold text-sm text-[#1C1917]">Mô Hình AI Luận Giải</h4>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-sm text-[10px] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>{status?.aiProvider || 'Sẵn sàng'}</span>
              </span>
            </div>
            <div className="text-xs space-y-1.5 text-[#44403C]">
              <p>
                <strong>Nhà cung cấp:</strong> <span className="font-bold text-[#991B1B]">{status?.aiProvider}</span>
              </p>
              <p className="text-[#57534E] leading-relaxed text-[11px]">
                Hệ thống hỗ trợ song hành cả <strong>Google Gemini API</strong> và <strong>DeepSeek API</strong> với chế độ fallback tự động và kiểm thực schema bằng Zod.
              </p>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="flex justify-between items-center pt-2 border-t border-[#E7DEC8]">
          <button
            onClick={fetchStatus}
            className="text-xs text-[#78350F] hover:text-[#991B1B] flex items-center gap-1.5 cursor-pointer font-medium"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Làm mới trạng thái</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-[#D6CEBE] text-xs font-semibold rounded-sm text-[#1C1917] hover:bg-stone-50 cursor-pointer"
          >
            Đóng lại
          </button>
        </div>
      </div>
    </div>
  );
};
