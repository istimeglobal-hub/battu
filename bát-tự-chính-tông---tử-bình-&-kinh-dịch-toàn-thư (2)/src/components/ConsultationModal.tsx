import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Phone, Mail, User, Sparkles } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  defaultTopic = 'Tư vấn Bát Tự & Hướng nghiệp'
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    // Simulate interactive booking / submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFullName('');
        setPhone('');
        setEmail('');
        setMessage('');
      }, 2500);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-[#FAF7F2] border border-[#E7DEC8] rounded-sm max-w-lg w-full p-5 sm:p-6 shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150 text-[#1C1917] max-h-[95vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7DEC8] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#991B1B] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#1C1917]">
                Đăng Ký Tham Vấn Mệnh Lý
              </h3>
              <p className="text-[11px] text-[#78350F]">Tư vấn chuyên sâu Bát Tự, Chu Dịch & Phong Thủy</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif font-bold text-lg text-emerald-900">
              Đăng Ký Tham Vấn Thành Công!
            </h4>
            <p className="text-xs text-[#57534E] max-w-sm mx-auto leading-relaxed">
              Cảm ơn quý bạn. Chuyên gia mệnh lý sẽ liên hệ trực tiếp qua số điện thoại/Zalo <strong>{phone}</strong> trong thời gian sớm nhất.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs sm:text-sm">
            <div>
              <label className="font-bold text-[#78350F] block mb-1">
                Họ và Tên (*):
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white"
                />
                <User className="w-4 h-4 text-stone-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-[#78350F] block mb-1">
                  Số Điện Thoại / Zalo (*):
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 xxx xxx"
                    className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white"
                  />
                  <Phone className="w-4 h-4 text-stone-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              <div>
                <label className="font-bold text-[#78350F] block mb-1">
                  Email (Tùy chọn):
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban@gmail.com"
                    className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white"
                  />
                  <Mail className="w-4 h-4 text-stone-400 absolute left-2.5 top-2.5" />
                </div>
              </div>
            </div>

            <div>
              <label className="font-bold text-[#78350F] block mb-1">
                Lĩnh Vực Cần Tham Vấn:
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white"
              >
                <option value="Tư vấn Bát Tự & Hướng nghiệp">Định hướng nghề nghiệp & Khởi nghiệp kinh doanh</option>
                <option value="Hôn nhân & Hòa hợp vợ chồng">Hôn nhân gia đạo & Hòa hợp vợ chồng</option>
                <option value="Tài Khố & Đầu tư đất đai">Khai thông Tài Khố & Thời điểm đầu tư tài chính</option>
                <option value="Chọn giờ sinh mổ cho con">Chọn giờ sinh mổ an lành cho con</option>
                <option value="Phong thủy hướng nhà Bát Trạch">Phong thủy hướng nhà & Bố trí nội thất</option>
                <option value="Xem quẻ sự việc cụ thể">Chiêm bái sự việc cụ thể qua Chu Dịch</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-[#78350F] block mb-1">
                Chi Tiết Câu Hỏi / Tình Trạng Hiện Tại:
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mô tả hoàn cảnh, năm sinh hoặc các băn khoăn cụ thể của bạn..."
                className="w-full px-3 py-2 text-xs sm:text-sm border border-[#D6CEBE] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#991B1B] bg-white"
              ></textarea>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E7DEC8]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs border border-[#D6CEBE] text-[#57534E] rounded-sm hover:bg-stone-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 text-xs font-semibold bg-[#991B1B] hover:bg-[#7F1D1D] text-white rounded-sm shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Đang gửi...' : 'Gửi Yêu Cầu Tham Vấn'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
