"use client";

import { useState, useEffect } from "react";
import { Link, usePathname } from "../../i18n/navigation";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Search, User } from "lucide-react";
import LocaleSwitcher from "../ui/LocaleSwitcher";

export default function BaseLayout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const t = useTranslations('nav');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [pathname]);

  const navConfig = [
    {
      key: 'federation',
      items: [
        { key: 'leadership', href: '/federation/leadership' },
        { key: 'history', href: '/federation/history' },
        { key: 'structure', href: '/federation/structure' },
        { key: 'documents', href: '/federation/documents' },
      ]
    },
    {
      key: 'nationalTeams',
      items: [
        { key: 'mainTeam', href: '/national-teams/main' },
        { key: 'youthTeams', href: '/national-teams/youth' },
        { key: 'womenTeam', href: '/national-teams/women' },
        { key: 'futsal', href: '/national-teams/futsal' },
      ]
    },
    {
      key: 'tournaments',
      items: [
        { key: 'topLeague', href: '/tournaments/top-league' },
        { key: 'firstLeague', href: '/tournaments/first-league' },
        { key: 'cup', href: '/tournaments/cup' },
        { key: 'superCup', href: '/tournaments/super-cup' },
      ]
    },
    {
      key: 'development',
      items: [
        { key: 'referees', href: '/development/referees' },
        { key: 'coaches', href: '/development/coaches' },
        { key: 'grassroots', href: '/development/grassroots' },
        { key: 'academies', href: '/development/academies' },
      ]
    },
    {
      key: 'media',
      items: [
        { key: 'news', href: '/media/news' },
        { key: 'photo', href: '/media/photo' },
        { key: 'video', href: '/media/video' },
        { key: 'contacts', href: '/contacts' },
      ]
    },
  ];

  const darkMode = true;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#0A0A0F] text-white' : 'bg-white text-black'}`}>
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? darkMode 
              ? 'bg-[#0A0A0F]/95 backdrop-blur-xl py-4 shadow-2xl' 
              : 'bg-white/95 backdrop-blur-xl py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
              <span className="relative text-white font-black text-xl italic">KFU</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-black text-lg leading-none uppercase italic tracking-tighter">Kyrgyz</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Football Union</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Основная навигация" className="hidden lg:flex items-center space-x-1">
            {navConfig.map((item) => (
              <div key={item.key} className="relative">
                <button
                  onMouseEnter={() => setActiveMegaMenu(item.key)}
                  aria-expanded={activeMegaMenu === item.key}
                  aria-haspopup="true"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveMegaMenu(activeMegaMenu === item.key ? null : item.key);
                    }
                  }}
                  className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-1 group ${
                    activeMegaMenu === item.key ? "text-primary" : ""
                  } focus:outline-none focus:text-primary`}
                >
                  {t(item.key)}
                  <ChevronDown size={12} className={`transition-transform duration-300 ${activeMegaMenu === item.key ? "rotate-180" : ""}`} />
                </button>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors hidden sm:block">
              <Search size={20} className="text-silver/40" />
            </button>
            <Link href="/admin" className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
              <User size={16} className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest">Portal</span>
            </Link>
            <LocaleSwitcher />
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2">
              <Menu />
            </button>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMegaMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onMouseLeave={() => setActiveMegaMenu(null)}
              className={`absolute left-0 right-0 top-full shadow-2xl border-b border-white/5 ${darkMode ? "bg-[#141424]" : "bg-white"}`}
            >
              <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-4 gap-12">
                {navConfig.find(n => n.key === activeMegaMenu)?.items.map((subItem) => (
                  <Link 
                    key={subItem.key} 
                    href={subItem.href}
                    role="menuitem"
                    tabIndex={0}
                    className="group"
                    onClick={() => setActiveMegaMenu(null)}
                  >
                    <p className="text-xs font-black uppercase tracking-widest text-primary mb-2">{t(subItem.key)}</p>
                    <p className="text-sm text-silver/50 group-hover:text-white transition-colors">Подробнее о разделе</p>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween" }}
            className="fixed inset-0 z-[100] bg-[#0A0A0F] lg:hidden"
          >
            <div className="p-6 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-xl rotate-45"></div>
                  <span className="relative text-white font-bold text-lg italic">KFU</span>
                </div>
                <span className="font-black uppercase italic">Kyrgyz Football Union</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-8">
              {navConfig.map((item) => (
                <div key={item.key} className="space-y-4">
                  <h3 className="text-lg font-black uppercase tracking-widest text-primary">{t(item.key)}</h3>
                  <div className="pl-4 space-y-3">
                    {item.items.map((subItem) => (
                      <Link 
                        key={subItem.key} 
                        href={subItem.href}
                        className="block py-2 text-silver/70 hover:text-white transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {t(subItem.key)}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-[#0F0F17] border-t border-white/5' : 'bg-gray-100'} mt-24 py-16`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-xl rotate-45"></div>
                  <span className="relative text-white font-bold text-lg italic">KFU</span>
                </div>
                <span className="font-black uppercase italic">Kyrgyz Football Union</span>
              </div>
              <p className="text-sm text-silver/50">Официальный сайт Кыргызского Футбольного Союза. Все права защищены.</p>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest mb-6 text-primary">Навигация</h4>
              <div className="space-y-3">
                <Link href="/federation" className="block text-sm text-silver/50 hover:text-white transition-colors">Федерация</Link>
                <Link href="/national-teams" className="block text-sm text-silver/50 hover:text-white transition-colors">Сборные</Link>
                <Link href="/tournaments" className="block text-sm text-silver/50 hover:text-white transition-colors">Турниры</Link>
                <Link href="/contacts" className="block text-sm text-silver/50 hover:text-white transition-colors">Контакты</Link>
              </div>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest mb-6 text-primary">Контакты</h4>
              <div className="space-y-3 text-sm text-silver/50">
                <p>г. Бишкек, ул. Абдымомунова, 183</p>
                <p>+996 (312) 55-66-77</p>
                <p>info@kfu.kg</p>
              </div>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest mb-6 text-primary">Соцсети</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <span className="text-xs">FB</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <span className="text-xs">IG</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <span className="text-xs">YT</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 mt-12 pt-8 text-center text-sm text-silver/40">
            © {new Date().getFullYear()} Кыргызский Футбольный Союз. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}