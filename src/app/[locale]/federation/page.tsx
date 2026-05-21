import { generatePageMetadata } from '../../../lib/seoUtils';
import { Link } from '../../../i18n/navigation';
import { ArrowRight, Users, FileText, Map, Handshake, Briefcase, BookOpen, HelpCircle } from 'lucide-react';
import React from 'react';

export async function generateMetadata() {
  return generatePageMetadata({
    title: 'Федерация',
    description: 'Информация о Кыргызском Футбольном Союзе, его структуре, руководстве и деятельности. Все необходимые документы и регламенты.',
    path: '/ru/federation',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200'
  });
}

const sections: Array<{
  icon: React.ComponentType<{ size: number; className?: string }>;
  title: string;
  description: string;
  href: "/" | "/federation" | "/federation/leadership" | "/federation/structure" | "/federation/departments" | "/federation/history" | "/federation/documents" | "/federation/partners" | "/federation/vacancies" | "/federation/faq" | "/federation/regulations";
}> = [
  {
    icon: Users,
    title: 'Руководство',
    description: 'Познакомьтесь с руководящим составом КФС',
    href: '/federation/leadership'
  },
  {
    icon: Map,
    title: 'Структура',
    description: 'Организационная структура федерации',
    href: '/federation/structure'
  },
  {
    icon: Briefcase,
    title: 'Подразделения',
    description: 'Основные отделы и подразделения КФС',
    href: '/federation/departments'
  },
  {
    icon: BookOpen,
    title: 'История',
    description: 'История развития футбола в Кыргызстане',
    href: '/federation/history'
  },
  {
    icon: FileText,
    title: 'Документы',
    description: 'Официальные документы и уставы',
    href: '/federation/documents'
  },
  {
    icon: Handshake,
    title: 'Партнёры',
    description: 'Стратегические партнеры КФС',
    href: '/federation/partners'
  },
  {
    icon: Briefcase,
    title: 'Вакансии',
    description: 'Работа в Кыргызском Футбольном Союзе',
    href: '/federation/vacancies'
  },
  {
    icon: HelpCircle,
    title: 'FAQ',
    description: 'Часто задаваемые вопросы',
    href: '/federation/faq'
  }
];

export default function FederationPage() {
  return (
    <div className="py-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
        <div className="mb-8">
          <span className="h-[2px] w-12 bg-primary inline-block mb-6"></span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase mb-4 leading-tight">Кыргызский<br />Футбольный<br />Союз</h1>
          <p className="text-xl text-silver/60 max-w-2xl leading-relaxed">
            Официальный орган управления футболом в Кыргызской Республике. Развиваем спорт от любительского уровня до международной арены.
          </p>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl">
            <div className="text-4xl font-black text-primary mb-4">1992</div>
            <h3 className="font-black uppercase text-lg mb-2">Год основания</h3>
            <p className="text-silver/60 text-sm">Кыргызский Футбольный Союз официально зарегистрирован как независимая организация</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl">
            <div className="text-4xl font-black text-secondary mb-4">84</div>
            <h3 className="font-black uppercase text-lg mb-2">Профессиональные клубы</h3>
            <p className="text-silver/60 text-sm">Активно участвуют в чемпионатах и развивают футбол</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl">
            <div className="text-4xl font-black text-primary mb-4">#103</div>
            <h3 className="font-black uppercase text-lg mb-2">Рейтинг FIFA</h3>
            <p className="text-silver/60 text-sm">Текущий рейтинг кыргызской национальной сборной</p>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-4xl font-black italic uppercase mb-2">Разделы федерации</h2>
          <div className="h-1 w-20 bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section) => {
            const IconComponent = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="group bg-white/[0.02] border border-white/5 p-8 rounded-2xl hover:bg-white/[0.05] hover:border-primary/30 transition-all cursor-pointer block"
              >
                <div className="mb-6 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                  <IconComponent size={24} className="text-primary" />
                </div>
                <h3 className="font-black uppercase text-lg mb-2 group-hover:text-primary transition-colors">{section.title}</h3>
                <p className="text-silver/60 text-sm mb-4">{section.description}</p>
                <div className="flex items-center gap-2 text-primary text-sm font-black uppercase">
                  Подробнее <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 mt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-black italic uppercase mb-6">Наша миссия</h3>
            <div className="h-1 w-16 bg-primary mb-6"></div>
            <p className="text-silver/60 leading-relaxed mb-4">
              Развивать и популяризировать футбол на всех уровнях в Кыргызской Республике, создавая благоприятные условия для развития молодых талантов и достижения высоких результатов.
            </p>
            <p className="text-silver/60 leading-relaxed">
              Обеспечивать гармоничное развитие футбола от детско-юношеского спорта до профессионального уровня, укрепляя позицию кыргызского футбола на мировой арене.
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-black italic uppercase mb-6">Наши ценности</h3>
            <div className="h-1 w-16 bg-primary mb-6"></div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-silver/60">Справедливость и честная игра</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-silver/60">Профессионализм и компетентность</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-silver/60">Развитие и инновации</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-silver/60">Сотрудничество и партнерство</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
