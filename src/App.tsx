import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone, Mail, MapPin, Clock, Coffee, Calendar, Music2, Menu, X,
  ChevronRight, Star, Shield, Flame, Zap, Users, Trophy, Sun,
} from 'lucide-react';

const CONTACT = {
  phone: '+216 25 068 765',
  email: 'moezmoezterrain@gmail.com',
  location: 'Menzel Bourguiba, Bizerte, Tunisie',
  mapsUrl: 'https://maps.google.com/?q=Menzel+Bourguiba+Bizerte',
  facebook: 'https://www.facebook.com/profile.php?id=61590715988729',
  instagram: 'https://www.instagram.com/parc_deprince?igsh=MTY5M282NmNmOGdnYg%3D%3D',
  tiktok: 'https://tiktok.com/@parcdeprince',
};

const OPENING_DATE = new Date('2026-06-27T18:00:00');
const PRICE_90_MIN = 72;

// function Logo({ className = 'h-16 w-16' }: { className?: string }) {
//   return (
//     <svg className={className} viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
//       <path d="M100 5L185 45V145L100 235L15 145V45L100 5Z" fill="#050505" stroke="#f97316" strokeWidth="4" />
//       <path d="M100 25L165 55V135L100 205L35 135V55L100 25Z" fill="#0a0a0a" stroke="#f8fafc" strokeWidth="2" />
//       <circle cx="100" cy="75" r="28" fill="#f8fafc" stroke="#050505" strokeWidth="2" />
//       <path d="M100 55L112 67L108 83L92 83L88 67Z" fill="#050505" />
//       <path d="M78 65L88 67L85 80" fill="#050505" />
//       <path d="M122 65L112 67L115 80" fill="#050505" />
//       <path d="M92 97L100 87L108 97" fill="#050505" />
//       <rect x="55" y="55" width="3" height="40" fill="#f97316" opacity="0.8" />
//       <rect x="62" y="55" width="3" height="40" fill="#f97316" opacity="0.8" />
//       <rect x="69" y="55" width="3" height="40" fill="#f97316" opacity="0.8" />
//       <rect x="128" y="55" width="3" height="40" fill="#f97316" opacity="0.8" />
//       <rect x="135" y="55" width="3" height="40" fill="#f97316" opacity="0.8" />
//       <rect x="142" y="55" width="3" height="40" fill="#f97316" opacity="0.8" />
//       <text x="100" y="122" textAnchor="middle" fill="#f8fafc" fontSize="16" fontFamily="Oswald, sans-serif" fontWeight="700">PARC DE</text>
//       <text x="100" y="150" textAnchor="middle" fill="#f8fafc" fontSize="28" fontFamily="Oswald, sans-serif" fontWeight="700">PRINCE</text>
//       <text x="100" y="170" textAnchor="middle" fill="#f97316" fontSize="10" fontFamily="Oswald, sans-serif" letterSpacing="2">FOOTBALL CLUB</text>
//       <path d="M80 195V185H120V195C120 205 112 212 100 212C88 212 80 205 80 195Z" fill="#f8fafc" />
//       <path d="M120 188H126C130 188 132 191 132 194C132 198 130 201 126 201H120" stroke="#f8fafc" strokeWidth="3" fill="none" />
//       <path d="M90 180C90 180 95 170 100 180C105 190 110 180 110 180" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
//       <path d="M96 175C96 175 100 168 104 175" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
//       <path d="M100 12L102 18H108L103 22L105 28L100 24L95 28L97 22L92 18H98Z" fill="#f97316" />
//       <path d="M100 218L102 224H108L103 228L105 234L100 230L95 234L97 228L92 224H98Z" fill="#f97316" />
//     </svg>
//   );
// }
function Logo({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Parc de Prince Football Club"
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function SocialIcon({ href, children, label }: { href: string; children: React.ReactNode; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 transition-all hover:border-orange-500 hover:bg-orange-500 hover:text-black">
      {children}
    </a>
  );
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  function getTimeLeft() {
    const now = new Date();
    const diff = OPENING_DATE.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);
  const items = [
    { value: timeLeft.days, label: 'Jours' },
    { value: timeLeft.hours, label: 'Heures' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Secondes' },
  ];
  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col items-center justify-center rounded-xl border border-orange-500/20 bg-black/60 px-2 py-3 backdrop-blur-sm">
          <span className="font-display text-2xl font-bold text-white sm:text-4xl">{String(item.value).padStart(2, '0')}</span>
          <span className="text-[10px] uppercase tracking-wider text-zinc-400 sm:text-xs">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function NavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <a href={href} onClick={onClick} className="group relative px-3 py-2 text-sm font-medium uppercase tracking-wider text-zinc-300 transition-colors hover:text-white">
      {children}
      <span className="absolute bottom-0 left-3 h-0.5 w-0 bg-orange-500 transition-all duration-300 group-hover:w-[calc(100%-24px)]" />
    </a>
  );
}

function SectionTitle({ subtitle, title, centered = false }: { subtitle: string; title: string; centered?: boolean }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <span className="mb-2 inline-block font-display text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">{subtitle}</span>
      <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h2>
      <div className={`mt-4 h-1 w-20 bg-gradient-to-r from-orange-500 to-orange-700 ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <motion.div whileHover={{ y: -5 }} className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-zinc-900">
      <div className="mb-4 inline-flex rounded-xl bg-orange-500/10 p-3 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-black">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 font-display text-xl font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
    </motion.div>
  );
}

function StadiumCard({ number, title, features }: { number: string; title: string; features: string[] }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-8">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="relative">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 font-display text-2xl font-bold text-black">{number}</div>
        <h3 className="mb-3 font-display text-2xl font-bold text-white">{title}</h3>
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-zinc-400">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

// export default function App() {
  // const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
const [formStatus, setFormStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxSiak68GwRUpa27iKjhePhTTTmRsKEtDogu8mi07wFFgxXcNC3SmwxU8xffPYNx7F1MA/exec';

async function handleSubmit() {
  setFormStatus('loading');
  try {
    await fetch(SHEET_URL, {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    setFormStatus('success');
    setFormData({ name: '', phone: '', message: '' });
  } catch {
    setFormStatus('error');
  }
}
  // const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#terrains', label: 'Terrains' },
    { href: '#tarifs', label: 'Tarifs' },
    { href: '#coffee', label: 'Coffee' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050505] text-zinc-100">
      {/* Navigation */}
      <header className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-zinc-800/50 bg-black/90 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#accueil" className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-lg font-bold tracking-wide text-white">PARC DE PRINCE</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-orange-500">Football Club</span>
            </div>
          </a>
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (<NavLink key={link.href} href={link.href}>{link.label}</NavLink>))}
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="ml-4 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-black transition-all hover:bg-orange-400">
              <Phone className="h-4 w-4" />Réserver
            </a>
          </nav>
          <button onClick={() => setMobileMenuOpen(true)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 text-white md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ type: 'tween', duration: 0.3 }} className="fixed inset-0 z-[60] bg-black">
            <div className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <Logo className="h-12 w-12" />
                <button onClick={() => setMobileMenuOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-12 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="font-display text-3xl font-bold uppercase text-white hover:text-orange-500">{link.label}</a>
                ))}
              </nav>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} onClick={() => setMobileMenuOpen(false)} className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-4 font-display text-lg font-bold uppercase tracking-wider text-black">
                <Phone className="h-5 w-5" />Réserver maintenant
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section id="accueil" className="relative flex min-h-screen items-center justify-center pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 pitch-bg opacity-30" />
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#050505] to-transparent" />
          <div className="absolute left-0 right-0 top-0 h-64 bg-gradient-to-b from-[#050505] to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400">
            <Flame className="h-4 w-4" />Ouverture le 27 Juin 2026
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="mb-8 flex justify-center">
            <Logo className="h-40 w-40 sm:h-56 sm:w-56" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-display text-5xl font-bold leading-tight text-white sm:text-7xl lg:text-8xl text-glow">
            Parc de Prince
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Deux terrains de football haut de gamme, un coffee shop premium, une expérience unique à <span className="font-semibold text-orange-500">Menzel Bourguiba, Bizerte</span>.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mx-auto mt-10 max-w-2xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-500">Compte à rebours</p>
            <Countdown />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-orange-400 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]">
              <Phone className="h-5 w-5" />Réserver un terrain
            </a>
            <a href="#terrains" className="group inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/50 px-8 py-4 font-display text-lg font-bold uppercase tracking-wider text-white transition-all hover:border-orange-500 hover:bg-zinc-900">
              Découvrir<ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <SectionTitle subtitle="Le Projet" title="Le football comme tu ne l'as jamais vécu" />
              <p className="mb-6 text-lg leading-relaxed text-zinc-400">Parc de Prince Football Club est le nouveau complexe sportif de Menzel Bourguiba pensé pour les vrais passionnés. Deux terrains professionnels côte à côte, un éclairage de stade, et un coffee shop où se ressourcer avant et après le match.</p>
              <p className="mb-8 text-lg leading-relaxed text-zinc-400">Que tu organises un match entre amis, un tournoi ou un entraînement d'équipe, Parc de Prince t'offre le cadre, l'ambiance et le service qu'il te faut.</p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[{n:'2',l:'Terrains'},{n:'90',l:'Min / match'},{n:'7/7',l:'Ouverture'},{n:'1',l:'Coffee Shop'}].map(i => (
                  <div key={i.l} className="text-center">
                    <div className="font-display text-4xl font-bold text-orange-500">{i.n}</div>
                    <div className="text-xs uppercase tracking-wider text-zinc-500">{i.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
              <div className="aspect-square overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-black to-zinc-900">
                  <div className="text-center">
                    <Logo className="mx-auto h-48 w-48 opacity-90" />
                    <p className="mt-6 font-display text-xl uppercase tracking-widest text-orange-500">Menzel Bourguiba</p>
                    <p className="text-sm text-zinc-500">Bizerte, Tunisie</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Terrains */}
      <section id="terrains" className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Nos Terrains" title="Deux stades, une seule passion" centered />
          <div className="grid gap-8 md:grid-cols-2">
            <StadiumCard number="01" title="Terrain Principal" features={['Gazon synthétique haute qualité','Éclairage LED pour matchs de nuit','Cages et filets professionnels','Bancs de remplacement']} />
            <StadiumCard number="02" title="Terrain Secondaire" features={['Surface réglementaire 5v5 / 6v6','Accès direct au coffee shop','Idéal pour entraînements et tournois','Ambiance compétitive garantie']} />
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={Zap} title="Éclairage Pro" description="Des projecteurs LED puissants pour jouer comme sur un vrai stade, même la nuit." />
            <FeatureCard icon={Users} title="Groupes & Équipes" description="Accueil des équipes, amis, tournois et événements sportifs sur réservation." />
            <FeatureCard icon={Trophy} title="Tournois" description="Possibilité d'organiser des compétitions avec les deux terrains en simultané." />
            <FeatureCard icon={Clock} title="Horaires Flexibles" description="Réserve ton créneau en journée ou en soirée selon tes disponibilités." />
          </div>
        </div>
      </section>

      {/* Tarifs */}
      {/* Tarifs */}
<section id="tarifs" className="relative py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <SectionTitle subtitle="Tarifs" title="Un prix simple, une expérience complète" centered />
    <div className="grid gap-8 md:grid-cols-2 mt-10">

      {/* Carte 1 - Créneau standard */}
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <div className="relative overflow-hidden rounded-3xl border-2 border-orange-500 bg-gradient-to-b from-zinc-900 to-black p-8 text-center glow-orange h-full">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="relative">
            <div className="mb-4 inline-flex rounded-full bg-orange-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-orange-500">Créneau standard</div>
            <div className="mb-2 flex items-baseline justify-center gap-2">
              <span className="font-display text-6xl font-bold text-white">{PRICE_90_MIN}</span>
              <span className="text-2xl font-semibold text-orange-500">DT</span>
            </div>
            <p className="mb-8 text-zinc-400">pour 90 minutes de jeu</p>
            <ul className="mb-8 space-y-4 text-left">
              {['Terrain équipé et éclairé','Ballons disponibles sur demande','Accès au coffee shop','Parking à proximité'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-zinc-300">
                  <Star className="h-5 w-5 fill-orange-500 text-orange-500" />{item}
                </li>
              ))}
            </ul>
            <p className="mb-2 text-zinc-400">  </p>
            <p className="mb-2 text-zinc-400">  </p>
          
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="block w-full rounded-full bg-orange-500 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-orange-400">
              Réserver maintenant
            </a>
          </div>
        </div>
      </motion.div>

      {/* Carte 2 - Offre du mois */}
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
        <div className="relative overflow-hidden rounded-3xl border-2 border-orange-500 bg-gradient-to-b from-zinc-900 to-black p-8 text-center glow-orange h-full">
        {/* <div className="relative overflow-hidden rounded-3xl border-2 border-zinc-700 bg-gradient-to-b from-zinc-900 to-black p-8 text-center hover:border-orange-500/50 transition-all duration-300 h-full"> */}
          <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="relative">
            <div className="mb-4 inline-flex rounded-full bg-orange-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-orange-500">Offre du mois</div>
            <div className="mb-2 flex items-baseline justify-center gap-2">
              <span className="font-display text-6xl font-bold text-white">{Math.round(PRICE_90_MIN * 4 * 0.9)}</span>
              <span className="text-2xl font-semibold text-orange-500">DT</span>
            </div>
            <p className="mb-2 text-zinc-400">pour 4 matchs dans le même mois</p>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-sm font-semibold text-green-400">
              🎉 -10% de réduction
            </div>
            <ul className="mb-8 space-y-4 text-left">
              {[
                '4 créneaux de 90 minutes',
                'Économise ' + Math.round(PRICE_90_MIN * 4 * 0.1) + ' DT par mois',
                'Terrains éclairés inclus',
                'Accès au coffee shop',
                'Valable tout le mois',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-zinc-300">
                  <Star className="h-5 w-5 fill-orange-500 text-orange-500" />{item}
                </li>
              ))}
            </ul>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="block w-full rounded-full bg-orange-500 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-orange-400">
              Profiter de l'offre
            </a>
          </div>
        </div>
      </motion.div>

    </div>
    <p className="mt-8 text-center text-sm text-zinc-500">* Tarifs spéciaux pour tournois, abonnements et groupes sur demande.</p>
  </div>
</section>  


      

      {/* Coffee Shop */}
      <section id="coffee" className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-black to-zinc-900">
                <div className="flex h-full w-full flex-col items-center justify-center gap-4">
                  <Coffee className="h-24 w-24 text-orange-500" />
                  <div className="text-center">
                    <p className="font-display text-2xl font-bold uppercase tracking-wider text-white">Parc de Prince</p>
                    <p className="text-orange-500">Coffee Shop</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-1 lg:order-2">
              <SectionTitle subtitle="Coffee Shop" title="Recharge tes batteries" />
              <p className="mb-6 text-lg leading-relaxed text-zinc-400">Avant le coup d'envoi ou après la victoire, profite de notre coffee shop ambiance stade. Café frais, boissons fraîches, snacks et une atmosphère footballistique unique.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <FeatureCard icon={Coffee} title="Café & Snacks" description="Sélection de boissons chaudes, froides et encas pour toute la journée." />
                <FeatureCard icon={Users} title="Espace Lounge" description="Un espace convivial pour attendre, célébrer ou organiser ton match." />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Pourquoi Parc de Prince ?" title="L'expérience complète" centered />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Sun, title: 'Jour & Nuit', desc: 'Terrains disponibles en journée comme en soirée grâce à un éclairage professionnel.' },
              { icon: MapPin, title: 'Bien situé', desc: 'Menzel Bourguiba, Bizerte. Un emplacement accessible pour tous les passionnés de la région.' },
              { icon: Shield, title: 'Équipement Pro', desc: 'Gazon synthétique, cages réglementaires, filets de qualité et espaces dédiés.' },
            ].map((item, idx) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 text-center">
                <div className="mx-auto mb-4 inline-flex rounded-full bg-orange-500/10 p-4 text-orange-500"><item.icon className="h-8 w-8" /></div>
                <h3 className="mb-3 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Contact" title="Réserve ton créneau" centered />
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p className="mb-8 text-lg text-zinc-400">Une question ? Un créneau à réserver ? Un tournoi à organiser ? Contacte-nous directement par téléphone, WhatsApp ou email.</p>
              <div className="space-y-6">
                {[
                  { href: `tel:${CONTACT.phone.replace(/\s/g,'')}`, icon: Phone, label: 'Téléphone / WhatsApp', value: CONTACT.phone },
                  { href: `mailto:${CONTACT.email}`, icon: Mail, label: 'Email', value: CONTACT.email },
                  { href: CONTACT.mapsUrl, icon: MapPin, label: 'Adresse', value: CONTACT.location },
                  { href: '#', icon: Calendar, label: 'Ouverture', value: '27 Juin 2026' },
                ].map((item) => (
                  <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 transition-all hover:border-orange-500/30 hover:bg-zinc-900">
                    <div className="inline-flex rounded-full bg-orange-500/10 p-3 text-orange-500 group-hover:bg-orange-500 group-hover:text-black"><item.icon className="h-6 w-6" /></div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500">{item.label}</p>
                      <p className="font-display text-xl font-semibold text-white">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
              <div className="mt-8 flex gap-4">
                <SocialIcon href={CONTACT.facebook} label="Facebook"><FacebookIcon className="h-5 w-5" /></SocialIcon>
                <SocialIcon href={CONTACT.instagram} label="Instagram"><InstagramIcon className="h-5 w-5" /></SocialIcon>
                <SocialIcon href={CONTACT.tiktok} label="TikTok"><Music2 className="h-5 w-5" /></SocialIcon>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
  <div className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-8">
    <h3 className="mb-6 font-display text-2xl font-bold text-white">Envoyer un message</h3>
    <div className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-400">Nom complet</label>
        <input
          type="text" id="name" name="name" required
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white placeholder-zinc-600 outline-none transition-colors focus:border-orange-500"
          placeholder="Votre nom"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-400">Téléphone</label>
        <input
          type="tel" id="phone" name="phone" required
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white placeholder-zinc-600 outline-none transition-colors focus:border-orange-500"
          placeholder="+216 XX XXX XXX"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-400">Message</label>
        <textarea
          id="message" name="message" rows={4} required
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white placeholder-zinc-600 outline-none transition-colors focus:border-orange-500"
          placeholder="Je souhaite réserver un terrain..."
        />
      </div>
      <button
        onClick={handleSubmit}
        disabled={formStatus === 'loading'}
        className="w-full rounded-full bg-orange-500 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-orange-400 disabled:opacity-50"
      >
        {formStatus === 'loading' ? 'Envoi...' : formStatus === 'success' ? '✓ Envoyé !' : 'Envoyer'}
      </button>
      {formStatus === 'success' && (
        <p className="text-center text-sm text-green-400">Message envoyé avec succès !</p>
      )}
      {formStatus === 'error' && (
        <p className="text-center text-sm text-red-400">Erreur, réessaie.</p>
      )}
    </div>
  </div>
</motion.div>
            {/* <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-8">
                <h3 className="mb-6 font-display text-2xl font-bold text-white">Envoyer un message</h3>
                <div className="space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-400">Nom complet</label>
                    <input type="text" id="name" name="name" required className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white placeholder-zinc-600 outline-none transition-colors focus:border-orange-500" placeholder="Votre nom" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-400">Téléphone</label>
                    <input type="tel" id="phone" name="phone" required className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white placeholder-zinc-600 outline-none transition-colors focus:border-orange-500" placeholder="+216 XX XXX XXX" />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-400">Message</label>
                    <textarea id="message" name="message" rows={4} required className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white placeholder-zinc-600 outline-none transition-colors focus:border-orange-500" placeholder="Je souhaite réserver un terrain..." />
                  </div>
                  <button type="submit" className="w-full rounded-full bg-orange-500 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-orange-400">Envoyer</button>
                </div>
              </form>
            </motion.div> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-black py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <div>
                <p className="font-display font-bold text-white">PARC DE PRINCE</p>
                <p className="text-xs text-zinc-500">Football Club & Coffee Shop</p>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-6 text-sm text-zinc-400">
              {navLinks.map((link) => (<a key={link.href} href={link.href} className="hover:text-orange-500">{link.label}</a>))}
            </nav>
            <div className="flex gap-3">
              <SocialIcon href={CONTACT.facebook} label="Facebook"><FacebookIcon className="h-5 w-5" /></SocialIcon>
              <SocialIcon href={CONTACT.instagram} label="Instagram"><InstagramIcon className="h-5 w-5" /></SocialIcon>
              <SocialIcon href={CONTACT.tiktok} label="TikTok"><Music2 className="h-5 w-5" /></SocialIcon>
            </div>
          </div>
          <div className="mt-8 border-t border-zinc-900 pt-8 text-center text-sm text-zinc-600">
            <p>© 2026 Parc de Prince Football Club. Tous droits réservés.</p>
            <p className="mt-1">Menzel Bourguiba, Bizerte, Tunisie</p>
          </div>
        </div>
      </footer>
    </div>
    
  );
}