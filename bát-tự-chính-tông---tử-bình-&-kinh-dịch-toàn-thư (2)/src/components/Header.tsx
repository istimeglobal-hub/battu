import React, { useState } from 'react';
import { Compass, CalendarDays, Coins, LogIn, LogOut, CheckCircle2, ChevronDown, Globe } from 'lucide-react';
import { SupportedLang, LANG_OPTIONS, t, saveLang } from '../utils/i18n.ts';

interface GoogleUser {
  name: string;
  email: string;
  avatar?: string;
  isLoggedIn: boolean;
}

interface HeaderProps {
  activeTab: 'bazi' | 'calendar' | 'iching';
  setActiveTab: (tab: 'bazi' | 'calendar' | 'iching') => void;
  onOpenStatusModal?: () => void;
  onOpenSymbolsModal?: () => void;
  currentLang?: SupportedLang;
  onSelectLang?: (lang: SupportedLang) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenStatusModal,
  onOpenSymbolsModal,
  currentLang = 'vi',
  onSelectLang
}) => {
  const [user, setUser] = useState<GoogleUser | null>(() => {
    try {
      const saved = localStorage.getItem('bazi_google_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const handleGoogleLogin = (nameToSet?: string, emailToSet?: string) => {
    const newUser: GoogleUser = {
      name: nameToSet || 'Nguyễn Văn An',
      email: emailToSet || 'user@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
      isLoggedIn: true
    };
    setUser(newUser);
    localStorage.setItem('bazi_google_user', JSON.stringify(newUser));
    setShowLoginModal(false);
    setShowUserMenu(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('bazi_google_user');
    setShowUserMenu(false);
  };

  const handleChooseLang = (code: SupportedLang) => {
    saveLang(code);
    if (onSelectLang) {
      onSelectLang(code);
    }
    setShowLangMenu(false);
  };

  const currentLangObj = LANG_OPTIONS.find(l => l.code === currentLang) || LANG_OPTIONS[0];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E7DEC8] transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[3.5rem] sm:min-h-[4.25rem] py-1.5 sm:py-0">
          
          {/* Brand Wordmark */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button 
              onClick={() => setActiveTab('bazi')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer min-w-0"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm bg-[#991B1B] text-[#FAF7F2] flex items-center justify-center font-bold text-base sm:text-lg shadow-sm border border-[#7F1D1D] group-hover:bg-[#7F1D1D] transition-colors shrink-0">
                <span>丙</span>
              </div>
              <div className="min-w-0">
                <span className="text-[15px] sm:text-xl font-bold tracking-tight text-[#1C1917] font-serif block leading-snug whitespace-nowrap">
                  {t('app_title', currentLang)}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#78350F] tracking-wider uppercase font-medium block leading-tight truncate">
                  {t('app_subtitle', currentLang)}
                </span>
              </div>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#44403C]">
            <button
              onClick={() => setActiveTab('bazi')}
              className={`pb-1 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'bazi'
                  ? 'text-[#991B1B] font-semibold border-b-2 border-[#991B1B]'
                  : 'hover:text-[#991B1B]'
              }`}
            >
              <Compass className="w-4 h-4 text-[#991B1B]" />
              <span>{t('nav_bazi', currentLang)}</span>
            </button>

            <button
              onClick={() => setActiveTab('calendar')}
              className={`pb-1 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'calendar'
                  ? 'text-[#991B1B] font-semibold border-b-2 border-[#991B1B]'
                  : 'hover:text-[#991B1B]'
              }`}
            >
              <CalendarDays className="w-4 h-4 text-[#B45309]" />
              <span>{t('nav_calendar', currentLang)}</span>
            </button>

            <button
              onClick={() => setActiveTab('iching')}
              className={`pb-1 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'iching'
                  ? 'text-[#991B1B] font-semibold border-b-2 border-[#991B1B]'
                  : 'hover:text-[#991B1B]'
              }`}
            >
              <Coins className="w-4 h-4 text-[#B45309]" />
              <span>{t('nav_iching', currentLang)}</span>
            </button>
          </nav>

          {/* Right Actions: Language Selector & Google Sign-in */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowLangMenu(!showLangMenu);
                  setShowUserMenu(false);
                }}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-sm border border-[#D6CEBE] bg-white hover:border-[#991B1B] transition-all cursor-pointer shadow-xs text-xs font-medium text-[#44403C]"
                title="Chọn ngôn ngữ / Select Language"
              >
                <span className="text-sm leading-none">{currentLangObj.flag}</span>
                <span className="hidden sm:inline font-semibold">{currentLangObj.nativeName}</span>
                <ChevronDown className="w-3 h-3 text-[#78716C]" />
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E7DEC8] rounded-sm shadow-xl py-1.5 z-50 text-xs animate-in fade-in duration-100">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-[#78350F] border-b border-[#E7DEC8]/80">
                    Ngôn ngữ / Language
                  </div>
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => handleChooseLang(opt.code)}
                      className={`w-full text-left px-3.5 py-2 flex items-center justify-between hover:bg-amber-50 cursor-pointer transition-colors ${
                        currentLang === opt.code ? 'bg-amber-100/60 font-bold text-[#991B1B]' : 'text-[#292524]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base leading-none">{opt.flag}</span>
                        <span>{opt.nativeName}</span>
                      </div>
                      <span className="text-[10px] text-[#78716C]">{opt.region}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Google Sign-in */}
            {user && user.isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowUserMenu(!showUserMenu);
                    setShowLangMenu(false);
                  }}
                  className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-sm border border-[#D6CEBE] bg-white hover:border-[#991B1B] transition-all cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'}
                    alt={user.name}
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover border border-[#E7DEC8]"
                  />
                  <span className="text-xs font-semibold text-[#1C1917] hidden sm:inline max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#78716C]" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E7DEC8] rounded-sm shadow-lg py-2 z-50 text-xs animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="px-3.5 py-2 border-b border-[#E7DEC8]/80">
                      <div className="font-bold text-[#1C1917] truncate">{user.name}</div>
                      <div className="text-[11px] text-[#78716C] truncate">{user.email}</div>
                      <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-medium mt-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{t('account_connected', currentLang)}</span>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3.5 py-2 text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5 text-rose-600" />
                      <span>{t('logout', currentLang)}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-white hover:bg-stone-50 border border-[#D6CEBE] text-[#3c4043] rounded-sm shadow-xs transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                title="Đăng nhập tài khoản Google"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="text-[11px] sm:text-xs font-semibold tracking-tight text-[#1C1917] whitespace-nowrap">
                  <span className="sm:hidden">{t('login_short', currentLang)}</span>
                  <span className="hidden sm:inline">{t('login_google', currentLang)}</span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Ribbon */}
        <div className="md:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-[#E7DEC8]/80 text-[11px] font-medium gap-1.5 no-scrollbar">
          <button
            onClick={() => setActiveTab('bazi')}
            className={`whitespace-nowrap px-2.5 py-1 rounded-sm cursor-pointer transition-colors ${activeTab === 'bazi' ? 'bg-[#991B1B] text-white font-semibold shadow-xs' : 'text-[#57534E] hover:bg-[#E7DEC8]/40'}`}
          >
            {t('nav_11_topics', currentLang)}
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={`whitespace-nowrap px-2.5 py-1 rounded-sm cursor-pointer transition-colors ${activeTab === 'calendar' ? 'bg-[#991B1B] text-white font-semibold shadow-xs' : 'text-[#57534E] hover:bg-[#E7DEC8]/40'}`}
          >
            {t('nav_ngoc_hap', currentLang)}
          </button>
          <button
            onClick={() => setActiveTab('iching')}
            className={`whitespace-nowrap px-2.5 py-1 rounded-sm cursor-pointer transition-colors ${activeTab === 'iching' ? 'bg-[#991B1B] text-white font-semibold shadow-xs' : 'text-[#57534E] hover:bg-[#E7DEC8]/40'}`}
          >
            {t('nav_gieo_que', currentLang)}
          </button>
        </div>
      </div>

      {/* Google Sign-in Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white border border-[#E7DEC8] rounded-sm max-w-sm w-full p-6 shadow-xl space-y-5 animate-in fade-in zoom-in-95 duration-150 text-[#1C1917]">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center mx-auto shadow-xs">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1C1917]">
                Đăng Nhập Bằng Google
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Đồng bộ và lưu trữ danh bạ hồ sơ lá số an toàn trên tài khoản Google của bạn.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => handleGoogleLogin('Nguyễn Văn An', 'nguyenvanan@gmail.com')}
                className="w-full py-2.5 px-4 bg-white border border-[#D6CEBE] hover:bg-stone-50 text-[#1C1917] rounded-sm font-medium text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-xs transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Tiếp tục với tài khoản Google</span>
              </button>

              <button
                onClick={() => setShowLoginModal(false)}
                className="w-full py-2 text-xs text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                Đóng lại
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
