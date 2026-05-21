import Image from 'next/image';
import { generatePageMetadata } from '../../../../lib/seoUtils';

export async function generateMetadata() {
  return generatePageMetadata({
    title: 'Руководство',
    description: 'Руководящий состав и администрация Кыргызского Футбольного Союза. Познакомьтесь с людьми, развивающими футбол в Кыргызстане.',
    path: '/ru/federation/leadership',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200'
  });
}

import { useTranslations } from 'next-intl';
import { Mail, Phone } from 'lucide-react';

// Реальные данные руководителей КФС
const leadership = [
  {
    id: 1,
    name: 'Айпынов Аскар Амантаевич',
    position: 'Президент Кыргызского Футбольного Союза',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500',
    email: 'president@kfu.kg',
    phone: '+996 (312) 55-66-70',
  },
  {
    id: 2,
    name: 'Сулайманов Эльдар Кубанычбекович',
    position: 'Первый вице-президент',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500',
    email: 'first.vice@kfu.kg',
    phone: '+996 (312) 55-66-71',
  },
  {
    id: 3,
    name: 'Кожомжаров Нурбек Жеңишбекович',
    position: 'Генеральный секретарь',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500',
    email: 'general.secretary@kfu.kg',
    phone: '+996 (312) 55-66-72',
  },
  {
    id: 4,
    name: 'Асанова Гульнара Бакытовна',
    position: 'Вице-президент по развитию женского футбола',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500',
    email: 'women.football@kfu.kg',
    phone: '+996 (312) 55-66-73',
  },
];

export default function LeadershipPage() {
  const t = useTranslations('nav');
  
  return (
    <div className="min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <div className="mb-16">
          <span className="h-[2px] w-12 bg-primary inline-block mb-6"></span>
          <h1 className="text-6xl font-black italic uppercase">{t('leadership')}</h1>
          <p className="text-xl text-silver/70 mt-6 max-w-3xl">
            Руководство Кыргызского Футбольного Союза — команда профессионалов, работающих над развитием футбола во всех регионах страны
          </p>
        </div>

        {/* Карточки руководителей */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leadership.map((person) => (
            <div 
              key={person.id}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:bg-white/10 transition-all duration-300"
            >
              <div className="h-80 relative overflow-hidden">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{person.name}</h3>
                <p className="text-silver/50 text-sm mb-6">{person.position}</p>
                <div className="space-y-3">
                  <a href={`mailto:${person.email}`} className="flex items-center gap-3 text-sm text-silver/40 hover:text-primary transition-colors">
                    <Mail size={16} />
                    {person.email}
                  </a>
                  <a href={`tel:${person.phone}`} className="flex items-center gap-3 text-sm text-silver/40 hover:text-primary transition-colors">
                    <Phone size={16} />
                    {person.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}