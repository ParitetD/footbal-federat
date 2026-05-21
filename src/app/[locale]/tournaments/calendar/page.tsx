import Image from 'next/image';
import { generatePageMetadata } from '../../../../lib/seoUtils';
import { Calendar, MapPin, Users, Trophy } from 'lucide-react';

export async function generateMetadata() {
  return generatePageMetadata({
    title: 'Календарь матчей',
    description: 'Полный календарь матчей Кыргызской Премьер-лиги и национальной сборной. Расписание предстоящих игр и результаты.',
    path: '/ru/tournaments/calendar',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200'
  });
}

const upcomingMatches = [
  {
    date: '2024-06-06',
    homeTeam: 'Кыргызстан',
    awayTeam: 'Оман',
    time: '19:00',
    venue: 'Стадион Чолпон Айтиев, Бишкек',
    competition: 'Отборочные матчи ЧМ 2026',
    status: 'upcoming'
  },
  {
    date: '2024-06-11',
    homeTeam: 'Абдыш-Ата',
    awayTeam: 'Дордой',
    time: '18:30',
    venue: 'Стадион имени Ленина',
    competition: 'Чемпионат Кыргызстана',
    status: 'upcoming'
  },
  {
    date: '2024-06-15',
    homeTeam: 'Мурас Юнайтед',
    awayTeam: 'Абдыш-Ата',
    time: '17:00',
    venue: 'Стадион Молодежи',
    competition: 'Чемпионат Кыргызстана',
    status: 'upcoming'
  }
];

const pastMatches = [
  {
    date: '2024-05-20',
    homeTeam: 'Кыргызстан',
    homeScore: 2,
    awayTeam: 'Таджикистан',
    awayScore: 1,
    venue: 'Стадион Чолпон Айтиев',
    competition: 'Отборочные матчи ЧМ 2026',
    status: 'finished'
  },
  {
    date: '2024-05-15',
    homeTeam: 'Дордой',
    homeScore: 3,
    awayTeam: 'Мурас Юнайтед',
    awayScore: 2,
    venue: 'Стадион имени Ленина',
    competition: 'Чемпионат Кыргызстана',
    status: 'finished'
  }
];

export default function CalendarPage() {
  return (
    <div className="py-32">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
        <span className="h-[2px] w-12 bg-primary inline-block mb-6"></span>
        <h1 className="text-6xl font-black italic uppercase mb-4">Календарь матчей</h1>
        <p className="text-xl text-silver/60 max-w-2xl">
          Полное расписание матчей Кыргызской Премьер-лиги и национальной сборной.
        </p>
      </section>

      {/* Upcoming Matches */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
        <div className="mb-12">
          <h2 className="text-4xl font-black italic uppercase mb-2">Предстоящие матчи</h2>
          <div className="h-1 w-20 bg-primary"></div>
        </div>

        <div className="space-y-6">
          {upcomingMatches.map((match, idx) => (
            <div key={idx} className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl hover:bg-white/[0.05] transition-all">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase rounded-full">{match.competition}</span>
                    <span className="text-[10px] text-silver/40 uppercase font-bold">{new Date(match.date).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <div className="flex items-center gap-8 mb-4">
                    <div>
                      <p className="text-2xl font-black uppercase">{match.homeTeam}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-black text-primary">vs</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black uppercase">{match.awayTeam}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-silver/60">
                    <Calendar size={16} />
                    <span>{match.time}</span>
                    <MapPin size={16} className="ml-4" />
                    <span>{match.venue}</span>
                  </div>
                </div>
                <button className="px-6 py-3 bg-primary text-white font-black uppercase text-xs rounded-lg hover:bg-secondary transition-all whitespace-nowrap">
                  Узнать больше
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past Matches */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-black italic uppercase mb-2">Результаты</h2>
          <div className="h-1 w-20 bg-primary"></div>
        </div>

        <div className="space-y-6">
          {pastMatches.map((match, idx) => (
            <div key={idx} className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-secondary/20 text-secondary text-[10px] font-black uppercase rounded-full">{match.competition}</span>
                    <span className="text-[10px] text-silver/40 uppercase font-bold">{new Date(match.date).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <div className="flex items-center gap-8 mb-4">
                    <div>
                      <p className="text-2xl font-black uppercase">{match.homeTeam}</p>
                      <p className="text-4xl font-black text-primary mt-2">{match.homeScore}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-black text-silver/40">:</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black uppercase">{match.awayTeam}</p>
                      <p className="text-4xl font-black text-secondary mt-2">{match.awayScore}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-silver/60">
                    <MapPin size={16} />
                    <span>{match.venue}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Options */}
      <section className="max-w-7xl mx-auto px-4 mt-32">
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8">
          <h3 className="text-2xl font-black uppercase mb-6">Фильтрация</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-black uppercase mb-3 text-silver/60">Команда</label>
              <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-primary outline-none transition-colors">
                <option>Все команды</option>
                <option>Абдыш-Ата</option>
                <option>Дордой</option>
                <option>Мурас Юнайтед</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-black uppercase mb-3 text-silver/60">Турнир</label>
              <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-primary outline-none transition-colors">
                <option>Все турниры</option>
                <option>Премьер-лига</option>
                <option>Первый дивизион</option>
                <option>Сборная</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-black uppercase mb-3 text-silver/60">Статус</label>
              <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-primary outline-none transition-colors">
                <option>Все матчи</option>
                <option>Предстоящие</option>
                <option>Завершенные</option>
              </select>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
