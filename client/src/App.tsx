import { motion } from 'framer-motion';
import type { ReactNode, SVGProps } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Section from './components/Section';
import AnnotatedImage from './components/AnnotatedImage';

import heroImg from './assets/hero.png';
import erosionImg from './assets/erosion.jpeg';
import falaiseImg from './assets/falaise.jpeg';
import granulometrieImg from './assets/granulometrie.jpeg';
import mesureDirectionImg from './assets/mesure-direction.jpeg';
import panoramaAfourarImg from './assets/panorama-afourar.jpeg';
import panoramaBarrageImg from './assets/panorama-barrage.jpeg';
import paroiCalcaireImg from './assets/paroi-calcaire.jpeg';
import stratificationImg from './assets/stratification.jpeg';
import rourate1Img from './assets/station-rourate1.jpeg';
import rourate2Img from './assets/station-rourate2.jpeg';
import adoumaz1Img from './assets/station-2-adoumaz1.jpeg';
import adoumaz2Img from './assets/station-2-adoumaz2.jpeg';
import barrage1Img from './assets/station-3-barrage-bin-elouidan.jpeg';
import barrage2Img from './assets/station-3-barrage-bin-elouidan1.jpeg';
import type1Img from './assets/type-1.jpeg';
import type2Img from './assets/type-2.jpeg';

type IconProps = SVGProps<SVGSVGElement>;

function CompassIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 15 2.7-6 5.3-2.2L14.2 12 9 15Z" />
    </svg>
  );
}

function SunIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M4.9 19.1l2.2-2.2M16.9 7.1l2.2-2.2" />
    </svg>
  );
}

function MapIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </svg>
  );
}

function MountainIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m2 20 6.8-11.5L13 14l2.8-4.5L22 20H2Z" />
      <path d="m8.2 9 1.5 2.5 1.7-2.4" />
    </svg>
  );
}

function LayersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m12 3 8 4.5-8 4.5L4 7.5 12 3Z" />
      <path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5" />
    </svg>
  );
}

function FlaskIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M10 3h4M11 3v6.5L5 19a1.5 1.5 0 0 0 1.3 2.2h11.4A1.5 1.5 0 0 0 19 19l-6-9.5V3" />
      <path d="M8 16h8" />
    </svg>
  );
}

function RulerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m3.5 17.5 10-10a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3l-10 10-4 .5.5-4Z" />
      <path d="m14 7 3 3M9 12l3 3" />
    </svg>
  );
}

function DamIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M4 19h16M8 19V7l8-2v14M8 11h8M8 15h8" />
      <path d="M2 7c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
    </svg>
  );
}

function FootprintIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <ellipse cx="8" cy="13" rx="2.6" ry="4.2" />
      <ellipse cx="14.5" cy="16" rx="3" ry="4.8" />
      <circle cx="6.2" cy="7.5" r="1.2" />
      <circle cx="8.8" cy="6.2" r="1" />
      <circle cx="11" cy="6.5" r="0.9" />
      <circle cx="13" cy="7.6" r="0.9" />
    </svg>
  );
}

function ThankYouIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 21s-7-4.4-9-9a4.8 4.8 0 0 1 8-4.6A4.8 4.8 0 0 1 19 12c-2 4.6-7 9-7 9Z" />
    </svg>
  );
}

function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function BoltIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z" />
    </svg>
  );
}

function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 3 5 6v6c0 5 3.3 7.6 7 9 3.7-1.4 7-4 7-9V6l-7-3Z" />
    </svg>
  );
}

function SproutIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 21v-7" />
      <path d="M12 14c0-4.5 3.2-7 8-7-0.1 4.7-2.6 8-8 8Z" />
      <path d="M12 11c0-3.5-2.6-6-7-6 0 4.3 2.2 7 7 7Z" />
    </svg>
  );
}

function DropletIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 3c3.3 4 6.5 7.6 6.5 11A6.5 6.5 0 1 1 5.5 14C5.5 10.6 8.7 7 12 3Z" />
    </svg>
  );
}

interface PillarCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  tone?: 'terracotta' | 'teal';
}

function PillarCard({ icon, title, description, tone = 'terracotta' }: PillarCardProps) {
  const toneClass = tone === 'teal' ? 'border-teal/30 text-teal' : 'border-terracotta/30 text-terracotta';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.01 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white border border-terracotta/15 p-5 sm:p-6 rounded-sm shadow-[0_12px_30px_-24px_rgba(16,24,40,0.55)] min-h-[168px] sm:min-h-[186px]"
    >
      <div className="flex items-start gap-4">
        <div className={`h-11 w-11 shrink-0 rounded-sm border ${toneClass} flex items-center justify-center`}>{icon}</div>
        <div>
          <h4 className="text-sm sm:text-base font-black tracking-tight text-gray-900 uppercase break-words">{title}</h4>
          <p className="mt-2 text-[0.95rem] sm:text-sm font-serif leading-relaxed text-gray-700 break-words">{description}</p>
        </div>
      </div>
    </motion.article>
  );
}

const reportChapters = [
  {
    id: 'intro',
    index: '01',
    title: 'Introduction',
    summary: 'Contexte académique, objectifs et zone de mission.',
    tone: 'terracotta',
    icon: MapIcon,
  },
  {
    id: 'station1',
    index: '02',
    title: "Station 1 · Route d'Afourar",
    summary: 'Orientation terrain, topographie et cadre géologique national.',
    tone: 'teal',
    icon: CompassIcon,
  },
  {
    id: 'station2',
    index: '03',
    title: "Station 2 · Col d'Adoumaz",
    summary: 'Lithologie, mesures de pendage et cycle des roches.',
    tone: 'terracotta',
    icon: RulerIcon,
  },
  {
    id: 'station3',
    index: '04',
    title: 'Station 3 · Barrage et ichnofossiles',
    summary: "Génie civil, contexte d'ancrage et empreintes tridactyles.",
    tone: 'teal',
    icon: DamIcon,
  },
  {
    id: 'conclusion',
    index: '05',
    title: 'Conclusion & remerciements',
    summary: 'Synthèse scientifique et message final de gratitude.',
    tone: 'terracotta',
    icon: ThankYouIcon,
  },
] as const;

const marocDomains = [
  {
    title: 'Domaine Rifain',
    detail: 'Au Nord, caractérisé par une tectonique complexe (nappes de charriage).',
  },
  {
    title: 'Meseta (Orientale & Occidentale)',
    detail: 'Zones hercyniennes stables.',
  },
  {
    title: 'Domaine de l’Atlas',
    detail: "Moyen et Haut Atlas: chaînes intracontinentales issues de l'orogenèse alpine.",
  },
  {
    title: 'Domaine de l’Anti-Atlas',
    detail: 'Bordure nord du craton saharien, riche en formations du Précambrien.',
  },
  {
    title: 'Domaine Saharien',
    detail: 'Au Sud, correspondant au bouclier africain.',
  },
];

const sedimentaryFamilies = [
  {
    title: 'Détritiques',
    detail: 'Issues de fragments de roches (ex: sable, grès).',
    tone: 'terracotta',
  },
  {
    title: 'Chimiques',
    detail: 'Précipitation directe (ex: calcaire).',
    tone: 'teal',
  },
  {
    title: 'Bio-chimiques',
    detail: "Formation avec intervention d'êtres vivants.",
    tone: 'terracotta',
  },
  {
    title: 'Évaporitiques',
    detail: 'Précipitation après évaporation (ex: gypse, halite).',
    tone: 'teal',
  },
] as const;

const damRoles = [
  {
    title: "Production d'électricité",
    detail: 'Énergie hydroélectrique.',
    tone: 'terracotta',
    icon: BoltIcon,
  },
  {
    title: 'Protection',
    detail: 'Lutte contre les inondations.',
    tone: 'teal',
    icon: ShieldIcon,
  },
  {
    title: 'Agriculture',
    detail: 'Irrigation de la plaine du Tadla.',
    tone: 'terracotta',
    icon: SproutIcon,
  },
  {
    title: 'AEP',
    detail: 'Approvisionnement en eau potable.',
    tone: 'teal',
    icon: DropletIcon,
  },
] as const;

const orientationMethods = [
  {
    title: 'La boussole',
    detail: 'Déterminer le Nord magnétique et mesurer la direction des structures.',
    tone: 'terracotta',
    icon: CompassIcon,
  },
  {
    title: 'Le soleil',
    detail: "Orientation en absence d'outil: lever à l'Est, coucher à l'Ouest.",
    tone: 'teal',
    icon: SunIcon,
  },
  {
    title: 'Repères anthropiques',
    detail: 'Lignes de haute tension et infrastructures visibles sur la carte topographique.',
    tone: 'terracotta',
    icon: MapIcon,
  },
] as const;

function App() {
  return (
    <SmoothScroll>
      <div className="bg-cream min-h-screen topo-bg selection:bg-terracotta/20 text-gray-900 overflow-x-clip">
        <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/88 backdrop-blur-xl border-b border-terracotta/10 px-3 sm:px-5 md:px-8 py-3.5 sm:py-4 flex justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-terracotta flex items-center justify-center text-white font-bold text-xs rounded-sm shrink-0">GA</div>
            <span className="hidden sm:inline text-xs md:text-sm font-black tracking-tight uppercase">Rapport Géodynamique</span>
          </div>
          <div className="hidden xl:flex items-center gap-5 text-[10px] uppercase tracking-[0.2em] font-bold">
            <a href="#intro" className="hover:text-terracotta transition-colors">Introduction</a>
            <a href="#station1" className="hover:text-terracotta transition-colors">Station 1</a>
            <a href="#station2" className="hover:text-terracotta transition-colors">Station 2</a>
            <a href="#station3" className="hover:text-terracotta transition-colors">Station 3</a>
            <a href="#conclusion" className="hover:text-terracotta transition-colors">Conclusion</a>
            <a href="#thanks" className="hover:text-terracotta transition-colors">Remerciements</a>
          </div>
          <div className="text-[10px] font-bold text-terracotta uppercase tracking-[0.18em] border border-terracotta/20 px-2.5 sm:px-3 py-1 rounded-sm whitespace-nowrap">
            Beni Mellal · 2026
          </div>
        </nav>

        <header className="relative min-h-[88dvh] pt-24 sm:pt-28 md:pt-32 pb-16 flex flex-col items-center justify-center overflow-hidden border-b border-terracotta/20">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.16 }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
            className="absolute inset-0 pointer-events-none"
          >
            <img src={heroImg} alt="Haut Atlas" className="w-full h-full object-cover" />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white/70" />
          <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.2rem,9vw,6.7rem)] font-black tracking-tight mb-6 sm:mb-8 leading-[0.92] text-gray-950 uppercase break-words"
            >
              Rapport de sortie <br />
              <span className="italic font-serif font-light text-terracotta">géologique</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.9 }}
              className="text-[clamp(1rem,2.8vw,1.25rem)] font-serif text-charcoal/75 max-w-3xl mx-auto leading-relaxed"
            >
              Afourar - Adoumaz - Bin El Ouidane · Module de Géodynamique Externe
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3"
            >
              <div className="bg-white/80 backdrop-blur-sm border border-terracotta/25 px-3 sm:px-4 py-2 rounded-sm text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-gray-800">
                Créatrice · <span className="text-terracotta">SALMA SRIJ</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-teal/25 px-3 sm:px-4 py-2 rounded-sm text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-gray-800">
                Filière <span className="text-teal">GB</span> · Groupe <span className="text-teal">GR5</span>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-8 sm:bottom-12 flex flex-col items-center gap-3 sm:gap-4 text-terracotta/50">
            <span className="text-[8px] uppercase tracking-[0.3em] sm:tracking-[0.5em] font-bold">Défiler pour explorer</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-terracotta to-transparent" />
          </div>
        </header>

        <Section id="intro" title="Introduction" subtitle="Contexte & objectifs">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed font-serif">
              <p>
                Dans le cadre du module de Géodynamique Externe, une sortie géologique a été organisée le <strong>10 avril 2026</strong>
                {' '}sous l’encadrement de notre professeur. L’objectif principal de cette sortie était de mettre en pratique les
                notions théoriques acquises en cours: orientation sur le terrain, lecture des cartes (topographique et géologique)
                et identification des formations sédimentaires.
              </p>
              <p>
                Le départ a eu lieu à <strong>07h30</strong> depuis la FST de Beni Mellal vers la région d'Afourar. Cette zone constitue un
                terrain d'étude privilégié grâce à sa diversité géologique et sa position stratégique entre la plaine de Tadla
                et le Haut Atlas.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <PillarCard
                icon={<CompassIcon className="h-5 w-5" />}
                title="Orientation terrain"
                description="Maîtriser les repères de base pour relier observation, position et structure." 
              />
              <PillarCard
                tone="teal"
                icon={<MapIcon className="h-5 w-5" />}
                title="Lecture cartographique"
                description="Lire les cartes topographiques et géologiques pour interpréter relief et âge des formations." 
              />
              <PillarCard
                icon={<LayersIcon className="h-5 w-5" />}
                title="Analyse sédimentaire"
                description="Identifier les roches, leur ordre stratigraphique et les environnements anciens de dépôt." 
              />
            </div>
          </div>

          <div className="mt-12 sm:mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
              <h3 className="text-sm sm:text-base font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-gray-800">
                Navigation du rapport
              </h3>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.18em] font-bold text-terracotta">
                5 chapitres
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {reportChapters.map((chapter, index) => {
                const Icon = chapter.icon;
                const isTeal = chapter.tone === 'teal';

                return (
                  <motion.a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                    className="group relative overflow-hidden rounded-sm border border-terracotta/15 bg-white/80 backdrop-blur-sm p-4 sm:p-5 min-h-[170px] sm:min-h-[182px] flex flex-col cursor-pointer"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 ${isTeal ? 'bg-gradient-to-r from-teal/90 to-teal/40' : 'bg-gradient-to-r from-terracotta/90 to-terracotta/40'}`} />
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-black tracking-[0.18em] uppercase text-gray-500">Chapitre {chapter.index}</span>
                      <span className={`h-8 w-8 rounded-sm border flex items-center justify-center ${isTeal ? 'border-teal/40 text-teal bg-teal/5' : 'border-terracotta/40 text-terracotta bg-terracotta/5'}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h4 className="text-base font-black tracking-tight text-gray-900 leading-snug break-words">{chapter.title}</h4>
                    <p className="mt-2 text-sm font-serif text-gray-600 leading-relaxed break-words">
                      {chapter.summary}
                    </p>
                    <span className={`mt-auto pt-4 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 transition-colors ${isTeal ? 'text-teal group-hover:text-teal/80' : 'text-terracotta group-hover:text-terracotta/80'}`}>
                      Ouvrir
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </Section>

        <Section id="station1" title="Station 1 : Route d'Afourar (Rourate)" subtitle="Orientation, topographie et contexte national">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="bg-white border border-terracotta/10 rounded-sm overflow-hidden">
                <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-terracotta/12 flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-gray-900">
                    Orientation de terrain
                  </h4>
                  <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-terracotta">
                    Rourate · méthodes croisées
                  </span>
                </div>
                <div className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {orientationMethods.map((method, index) => {
                    const MethodIcon = method.icon;
                    const isTeal = method.tone === 'teal';

                    return (
                      <motion.article
                        key={method.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-sm border border-terracotta/15 bg-gradient-to-br from-white to-soft-beige/35 p-4"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <span className={`h-9 w-9 rounded-sm border flex items-center justify-center ${isTeal ? 'border-teal/35 text-teal bg-teal/5' : 'border-terracotta/35 text-terracotta bg-terracotta/5'}`}>
                            <MethodIcon className="h-4 w-4" />
                          </span>
                          <h5 className="text-sm font-black uppercase tracking-tight text-gray-900 break-words">{method.title}</h5>
                        </div>
                        <p className="text-sm font-serif text-gray-700 leading-relaxed break-words">{method.detail}</p>
                      </motion.article>
                    );
                  })}
                </div>
                <div className="px-5 sm:px-7 pb-5 sm:pb-7">
                  <div className="rounded-sm border border-terracotta/15 bg-gradient-to-r from-soft-beige/60 via-white to-soft-beige/60 p-4 sm:p-5 flex gap-3 sm:gap-4">
                    <MapIcon className="h-5 w-5 text-terracotta mt-0.5 shrink-0" />
                    <p className="text-sm font-serif text-gray-700 leading-relaxed">
                      Positionnement validé grâce au croisement des méthodes de repérage et à l'appui des infrastructures visibles sur la carte.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-terracotta/10 rounded-sm overflow-hidden">
                <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-terracotta/12">
                  <h4 className="text-lg sm:text-xl font-black uppercase tracking-tight">Lecture de la carte topographique</h4>
                  <p className="mt-2 text-sm font-serif text-gray-600 leading-relaxed">
                    Les courbes de niveau permettent d'interpréter immédiatement l'intensité du relief.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="p-5 sm:p-6 bg-soft-beige/45 border-b sm:border-b-0 sm:border-r border-terracotta/10">
                    <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-teal mb-2">Zone agricole (Plaine)</p>
                    <p className="text-sm font-serif text-gray-700 leading-relaxed">
                      Courbes de niveau très écartées → relief plat.
                    </p>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-terracotta mb-2">Zone montagneuse</p>
                    <p className="text-sm font-serif text-gray-700 leading-relaxed">
                      Courbes très serrées (brusques) → pente forte et relief accidenté.
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-7 py-4 sm:py-5 border-t border-terracotta/10 bg-gradient-to-r from-white via-soft-beige/35 to-white">
                  <p className="text-sm font-serif text-gray-700 leading-relaxed break-words">
                    <strong>Remarque (falaise et escarpement):</strong> lorsque les courbes sont très proches, la pente devient très raide, voire une falaise, comme observé sur les versants du Haut Atlas.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-terracotta/10 p-5 sm:p-7 space-y-4 rounded-sm">
                <h4 className="text-lg sm:text-xl font-black uppercase tracking-tight">Contexte géologique national</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {marocDomains.map((domain, index) => (
                    <motion.article
                      key={domain.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-sm border border-terracotta/15 bg-gradient-to-br from-white to-soft-beige/40 p-4"
                    >
                      <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-terracotta">Domaine {index + 1}</p>
                      <h5 className="mt-1 text-sm font-black tracking-tight text-gray-900 break-words">{domain.title}</h5>
                      <p className="mt-2 text-sm font-serif text-gray-700 leading-relaxed break-words">{domain.detail}</p>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <motion.figure
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white border border-terracotta/15 rounded-sm overflow-hidden"
              >
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden">
                  <img
                    src={rourate1Img}
                    alt="Station rourate 1"
                    className="w-full h-full object-cover md:grayscale"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4 sm:p-5 flex flex-col justify-end">
                    <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-terracotta mb-1">Rourate · point de départ</p>
                    <h4 className="text-white text-base sm:text-lg font-black tracking-tight">Repérage initial du terrain</h4>
                  </div>
                </div>
                <figcaption className="px-4 sm:px-5 py-3 sm:py-4 border-t border-terracotta/10">
                  <p className="text-xs sm:text-sm font-serif italic text-gray-600 leading-relaxed break-words">
                    <span className="font-bold text-terracotta mr-2 not-italic">Figure:</span>
                    Premiers repères de terrain à Rourate.
                  </p>
                </figcaption>
              </motion.figure>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <AnnotatedImage src={rourate2Img} alt="Station rourate 2" caption="Lecture structurale des niveaux sédimentaires." className="my-0" />
                <AnnotatedImage src={erosionImg} alt="Paroi d'érosion" caption="Paroi rocheuse montrant les effets de l'érosion physique." className="my-0" />
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-4 space-y-5 sm:space-y-6">
              <div className="bg-charcoal text-cream p-5 sm:p-7 space-y-4 rounded-sm">
                <h4 className="text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.35em] font-black text-terracotta">Code couleur géologique</h4>
                <p className="font-serif text-white/85 leading-relaxed text-sm">
                  Paléozoïque: teintes sombres/marron · Mésozoïque: bleu (Jurassique), vert (Crétacé) · Cénozoïque: jaune/orange.
                </p>
                <p className="font-serif text-white/85 leading-relaxed text-sm">
                  Dans notre zone d'étude, le bleu domine: sédiments jurassiques. Trias: apparition des premiers dinosaures.
                  Jurassique: expansion des dinosaures, archétypes d'oiseaux (Archéoptéryx) et sédimentation marine importante
                  (calcaires).
                </p>
              </div>

              <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                <h4 className="text-base sm:text-lg font-black uppercase tracking-tight mb-3">Observations à Rourate</h4>
                <p className="font-serif text-gray-700 leading-relaxed text-sm">
                  L'analyse de la carte géologique couplée aux observations de terrain confirme la prédominance jurassique
                  (environ 250 à 65 Ma). D'un point de vue structural, la succession des couches suit un ordre logique normal,
                  de l'inférieur (ancien) vers le supérieur (récent), conformément au principe de superposition.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <AnnotatedImage src={paroiCalcaireImg} alt="Paroi calcaire" caption="Paroi calcaire abrupte témoignant de la sédimentation jurassique." />
              <AnnotatedImage src={stratificationImg} alt="Stratification" caption="Stratification apparente des couches sédimentaires." />
              <div className="sm:col-span-2 bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                <div className="flex items-center gap-3 mb-3">
                  <MountainIcon className="h-5 w-5 text-terracotta" />
                  <h4 className="text-base sm:text-lg font-black uppercase tracking-tight">Thalweg et ligne de crête</h4>
                </div>
                <p className="font-serif text-gray-700 leading-relaxed text-sm mb-3">
                  Le <strong>Thalweg</strong> est la ligne qui joint les points les plus bas d'une vallée. Sur la carte topographique,
                  il correspond à des courbes en "V" dont la pointe est dirigée vers l'amont.
                </p>
                <p className="font-serif text-gray-700 leading-relaxed text-sm">
                  La <strong>ligne de crête</strong> (ligne de faîte) joint les points les plus hauts et sépare les bassins versants.
                  Son "V" topographique pointe vers l'aval. Entre deux lignes de thalweg, on trouve nécessairement une ligne de crête.
                </p>
                <div className="mt-4">
                  <AnnotatedImage src={panoramaAfourarImg} alt="Panorama Afourar" caption="Panorama de la vallée d'Afourar et contrastes géomorphologiques." />
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="station2" title="Station 2 : Col d'Adoumaz (1331 m)" subtitle="Pétrographie, mesures structurales et climat ancien">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <PillarCard
                  icon={<LayersIcon className="h-5 w-5" />}
                  title="Lithologie"
                  description="Affleurements du Jurassique moyen. Roche dominante: calcaire sédimentaire carbonaté."
                />
                <PillarCard
                  tone="teal"
                  icon={<FlaskIcon className="h-5 w-5" />}
                  title="Test HCl"
                  description="Effervescence immédiate avec dégagement de CO2, confirmant la nature calcaire."
                />
              </div>

              <div className="bg-charcoal text-cream p-6 sm:p-8 rounded-sm">
                <h4 className="text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.35em] font-black text-terracotta mb-4">Structure interne du globe</h4>
                <ul className="space-y-3 font-serif text-sm text-white/90 leading-relaxed">
                  <li>
                    <strong>Croûte</strong> (30 à 130 km sous les continents, 7 à 12 km sous les océans): riche en SiAl.
                  </li>
                  <li>
                    <strong>Manteau</strong> (jusqu'à 2900 km): riche en SiMa.
                  </li>
                  <li>
                    <strong>Noyau</strong> (NiFe): externe liquide et interne solide; séparations de Gutenberg et Lehmann (5150 km).
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                  <h4 className="text-base font-black uppercase tracking-tight mb-3 flex items-center gap-2">
                    <RulerIcon className="h-4 w-4 text-terracotta" />
                    Cycle des roches et genèse
                  </h4>
                  <ul className="space-y-2 text-sm font-serif text-gray-700">
                    <li>• Altération/érosion (physique et chimique).</li>
                    <li>• Transport (eau, vent, gravité).</li>
                    <li>• Sédimentation dans les bassins (océans, lacs).</li>
                    <li>• Roches sédimentaires, magmatiques et métamorphiques.</li>
                  </ul>
                </div>
                <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                  <h4 className="text-base font-black uppercase tracking-tight mb-3 flex items-center gap-2">
                    <LayersIcon className="h-4 w-4 text-teal" />
                    Polarité des couches
                  </h4>
                  <ul className="space-y-2 text-sm font-serif text-gray-700">
                    <li>• Toit (sommet): limite supérieure.</li>
                    <li>• Mur (plancher): limite inférieure.</li>
                    <li>• Séquence normale: toit en haut.</li>
                    <li>• Séquence inverse: mur en haut (tectonique/plis).</li>
                    <li>• Contrôle de pente: l'écoulement d'une bouteille d'eau indique la ligne de plus grande pente.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <AnnotatedImage src={adoumaz1Img} alt="Station 2 Adoumaz 1" caption="Affleurements du Jurassique moyen à 1331 m d'altitude." />
              <AnnotatedImage src={adoumaz2Img} alt="Station 2 Adoumaz 2" caption="Versant d'Adoumaz et observations de terrain." />
              <AnnotatedImage src={falaiseImg} alt="Falaise Adoumaz" caption="Roche sédimentaire carbonatée dominante (calcaire)." />
            </div>
          </div>

          <div className="mt-12 sm:mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                <h4 className="text-lg font-black uppercase tracking-tight mb-4">Classification des roches sédimentaires</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sedimentaryFamilies.map((family, index) => {
                    const isTeal = family.tone === 'teal';

                    return (
                      <div
                        key={family.title}
                        className="rounded-sm border border-terracotta/15 bg-gradient-to-br from-white to-soft-beige/35 p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className={`mt-0.5 h-7 w-7 rounded-sm border text-[11px] font-black flex items-center justify-center ${isTeal ? 'border-teal/35 text-teal bg-teal/5' : 'border-terracotta/35 text-terracotta bg-terracotta/5'}`}>
                            {index + 1}
                          </span>
                          <div>
                            <h5 className="text-sm font-black tracking-tight text-gray-900 break-words">{family.title}</h5>
                            <p className="mt-1 text-sm font-serif text-gray-700 leading-relaxed break-words">{family.detail}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-soft-beige border border-terracotta/20 p-5 text-center">
                  <p className="text-3xl font-black text-terracotta">N120°</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Direction</p>
                </div>
                <div className="bg-soft-beige border border-terracotta/20 p-5 text-center">
                  <p className="text-3xl font-black text-teal">30°</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Pendage</p>
                </div>
                <div className="bg-soft-beige border border-terracotta/20 p-5 text-center">
                  <p className="text-3xl font-black text-terracotta">SSW</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Sens du pendage</p>
                </div>
              </div>

              <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                <h4 className="text-base font-black uppercase tracking-tight mb-3">Histoire de la Terre et changements climatiques</h4>
                <p className="font-serif text-gray-700 leading-relaxed text-sm">
                  L'étude des fossiles renseigne sur les alternances glaciaires/interglaciaires (nous sommes actuellement en période
                  interglaciaire). Les fossiles marins retrouvés à 1331 m prouvent qu'une partie de cette zone était autrefois
                  une plateforme continentale marine. Des régions comme Agadir ou Safi ont connu des transgressions marines,
                  et ce paradoxe altitude/mer s'explique par la dynamique tectonique régionale.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <AnnotatedImage
                src={granulometrieImg}
                alt="Classification granulométrique"
                caption="Classification granulométrique des roches détritiques."
              />
              <AnnotatedImage
                src={mesureDirectionImg}
                alt="Mesure direction pendage"
                caption="Mesure de la direction, du pendage et contrôle de la plus grande pente avec la boussole/clinomètre."
              />
            </div>
          </div>
        </Section>

        <Section id="station3" title="Station 3 : Barrage Bin El Ouidane et site paléontologique" subtitle="Génie civil, géologie d'ancrage et ichnofossiles">
          <div className="mb-10 sm:mb-14">
            <div className="aspect-[21/9] overflow-hidden rounded-sm relative group border border-terracotta/15">
              <img src={panoramaBarrageImg} alt="Panorama barrage" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] sm:tracking-[0.45em] text-terracotta mb-2">Barrage voûte</span>
                <h3 className="text-2xl md:text-4xl text-white font-bold tracking-tighter">Ouvrage stratégique majeur pour la région</h3>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <PillarCard
                  icon={<DamIcon className="h-5 w-5" />}
                  title="Dimension"
                  description="Digue de 280 m de longueur et 133 m de hauteur."
                />
                <PillarCard
                  tone="teal"
                  icon={<DamIcon className="h-5 w-5" />}
                  title="Capacité"
                  description="Stockage d'environ 1,5 milliard de mètre cube d'eau."
                />
                <PillarCard
                  icon={<MountainIcon className="h-5 w-5" />}
                  title="Contexte"
                  description="Confluent des oueds Ahansal et El Abid en zone semi-aride à aride."
                />
              </div>

              <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                <h4 className="text-base font-black uppercase tracking-tight mb-3">Rôles principaux</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {damRoles.map((role) => {
                    const RoleIcon = role.icon;
                    const isTeal = role.tone === 'teal';

                    return (
                      <div
                        key={role.title}
                        className="rounded-sm border border-terracotta/15 bg-gradient-to-br from-white to-soft-beige/35 p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className={`h-8 w-8 rounded-sm border flex items-center justify-center shrink-0 ${isTeal ? 'border-teal/35 text-teal bg-teal/5' : 'border-terracotta/35 text-terracotta bg-terracotta/5'}`}>
                            <RoleIcon className="h-4 w-4" />
                          </span>
                          <div>
                            <h5 className="text-sm font-black tracking-tight text-gray-900 break-words">{role.title}</h5>
                            <p className="mt-1 text-sm font-serif text-gray-700 leading-relaxed break-words">{role.detail}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-charcoal text-cream p-6 sm:p-8 rounded-sm">
                <h4 className="text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.35em] font-black text-terracotta mb-4">Pourquoi ce site ?</h4>
                <ul className="space-y-3 text-sm font-serif text-white/85 leading-relaxed">
                  <li>• Barrage ancré dans du calcaire dur du Jurassique, résistant à la pression de l'eau.</li>
                  <li>• Présence d'argile: étanchéité potentielle, mais vigilance nécessaire à cause du gonflement.</li>
                  <li>• Choix du site non fortuit: conditions géologiques favorables à la tenue de l'ouvrage.</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 grid gap-4 sm:gap-5">
              <AnnotatedImage src={barrage1Img} alt="Barrage Bin El Ouidane" caption="Vue de terrain du barrage et de ses versants calcaires." />
              <AnnotatedImage src={barrage2Img} alt="Barrage Bin El Ouidane vue 2" caption="Contexte géomorphologique autour de l'ouvrage." />
            </div>
          </div>

          <div className="mt-12 sm:mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <div className="bg-white border border-terracotta/10 p-5 sm:p-7 rounded-sm">
                <h4 className="text-lg font-black uppercase tracking-tight mb-3 flex items-center gap-2">
                  <FootprintIcon className="h-5 w-5 text-terracotta" />
                  Site paléontologique
                </h4>
                <p className="font-serif text-gray-700 leading-relaxed text-sm">
                  En fin de journée, nous avons observé des fossiles de traces (ichnofossiles): empreintes de pas de dinosaures
                  sur dalles d'argilite, principalement de type tridactyle.
                </p>
                <p className="font-serif text-gray-700 leading-relaxed text-sm mt-3">
                  Ces traces indiquent un ancien milieu côtier ou marécageux. Leur proximité suggère un déplacement lent,
                  voire un comportement grégaire.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <AnnotatedImage src={type1Img} alt="Type 1" caption="Type 1 - Empreintes tridactyles sur argilite." />
              <AnnotatedImage src={type2Img} alt="Type 2" caption="Type 2 - Traces complémentaires de déplacement." />
            </div>
          </div>
        </Section>

        <Section
          id="conclusion"
          title="Conclusion"
          subtitle="Synthèse de l'expédition"
          className="bg-charcoal text-cream py-20 sm:py-24 md:py-28 !max-w-none"
          titleClassName="text-cream"
          subtitleClassName="text-[#D29B7C]"
        >
          <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 font-serif text-white/85 leading-relaxed">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-20 sm:w-24 h-1 bg-terracotta mb-8 sm:mb-10"
            />
            <p className="text-base sm:text-lg">
              Cette sortie géologique sur le terrain, d'Afourar jusqu'au barrage de Bin El Ouidane, nous a permis de confronter
              nos connaissances théoriques aux réalités géologiques du Haut Atlas.
            </p>
            <p className="text-base sm:text-lg">
              Nous avons appris à décrypter le paysage à travers les cartes topographiques et géologiques, en identifiant les
              structures clés (thalwegs, lignes de crête, falaises). L'utilisation de la boussole et du clinomètre a permis de
              déterminer précisément l'orientation et le pendage des couches jurassiques.
            </p>
            <p className="text-base sm:text-lg">
              L'analyse pétrographique a éclairé le cycle des roches, de l'altération à la sédimentation. Les traces de dinosaures
              tridactyles observées en fin de parcours confirment l'importance paléontologique de la région et aident à reconstruire
              l'histoire climatique et environnementale.
            </p>
            <p className="text-base sm:text-lg">
              Enfin, l'étude du barrage de Bin El Ouidane montre l'application directe de la géologie en génie civil. La réussite
              d'un tel ouvrage dépend de la nature des roches d'appui et des conditions tectoniques locales.
            </p>
            <p className="text-2xl md:text-3xl italic text-white pt-3">
              "La géologie n'est pas seulement l'étude du passé, mais une science vivante indispensable au développement
              socio-économique et à la gestion des ressources naturelles."
            </p>
          </div>
        </Section>

        <Section id="thanks" title="Remerciements" subtitle="Clôture" className="py-16 sm:py-20 md:py-24">
          <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6 bg-white border border-terracotta/15 p-5 sm:p-8 md:p-12 rounded-sm shadow-[0_20px_45px_-35px_rgba(16,24,40,0.5)]">
            <div className="flex items-center gap-3 text-terracotta">
              <ThankYouIcon className="h-5 w-5" />
              <p className="text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.35em] font-black">Message de gratitude</p>
            </div>
            <p className="font-serif text-gray-700 leading-relaxed">
              Je tiens à exprimer ma profonde gratitude à notre professeur pour son encadrement précieux, sa patience et le
              partage de son expertise tout au long de cette journée. Grâce à ses explications claires, nous avons pu faire le
              lien entre la théorie des cours de géologie et la réalité fascinante du terrain.
            </p>
            <p className="font-serif text-gray-700 leading-relaxed">
              Je remercie également mes collègues pour l'esprit d'équipe et d'entraide qui a régné pendant cette sortie.
              Cette expérience restera un moment fort de mon parcours universitaire à la FST de Beni Mellal.
            </p>
          </div>
        </Section>

        <footer className="py-10 sm:py-12 px-4 sm:px-8 border-t border-terracotta/10 flex flex-col md:flex-row justify-between gap-2 sm:gap-3 items-center text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.35em] text-gray-500 text-center md:text-left">
          <span>Plateforme digitale de sortie géologique</span>
          <span className="normal-case tracking-normal text-[11px] sm:text-xs font-semibold text-gray-600 px-3 py-1 border border-terracotta/15 rounded-sm bg-white/70">
            Créé par SALMA SRIJ · Filière GB · Groupe GR5
          </span>
          <span>© 2026 Geolab Research</span>
        </footer>
      </div>
    </SmoothScroll>
  );
}

export default App;
