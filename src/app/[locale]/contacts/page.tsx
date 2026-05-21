import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock, Heart, Share2, Video } from 'lucide-react';
import Image from 'next/image';

export default function ContactsPage() {
  const t = useTranslations('contacts');
  
  const contacts = [
    {
      icon: <MapPin className="text-primary" size={32} />,
      title: 'Адрес',
      value: 'г. Бишкек, ул. Абдымомунова, 183',
    },
    {
      icon: <Phone className="text-primary" size={32} />,
      title: 'Телефон',
      value: '+996 (312) 55-66-77',
    },
    {
      icon: <Mail className="text-primary" size={32} />,
      title: 'Email',
      value: 'info@kfu.kg',
    },
    {
      icon: <Clock className="text-primary" size={32} />,
      title: 'Режим работы',
      value: 'Пн-Пт: 09:00 - 18:00',
    },
  ];

  const socials = [
    { icon: <Heart size={24} />, name: 'Facebook', url: '#' },
    { icon: <Share2 size={24} />, name: 'Instagram', url: '#' },
    { icon: <Video size={24} />, name: 'YouTube', url: '#' },
  ];

  return (
    <div className="min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="h-[2px] w-12 bg-primary inline-block mb-6"></span>
          <h1 className="text-6xl font-black italic uppercase">Контакты</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <p className="text-xl text-silver/70 leading-relaxed">
              Кыргызский Футбольный Союз всегда открыт к общению. Если у вас есть вопросы, предложения или вы хотите сотрудничать с нами — свяжитесь с нами любым удобным способом.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {contacts.map((item, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-silver/50">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6">Мы в социальных сетях</h3>
              <div className="flex gap-4">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 h-[500px] relative">
            <Image
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000"
              alt="Карта с расположением офиса КФС в Бишкеке"
              fill
              className="object-cover grayscale opacity-80"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="text-primary mx-auto mb-4" size={48} />
                <p className="text-white font-bold">Офис КФС, Бишкек</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}