import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  Handshake, 
  Fingerprint, 
  Globe, 
  Menu, 
  X, 
  Search, 
  Phone, 
  Mail, 
  ShieldCheck,
  CheckCircle2,
  Plane
} from 'lucide-react';

import { COMPANY_INFO, IMAGES, PLANS_DATA, ROUTE_LOCATIONS, DIFFERENTIATORS } from './data/companyData';
import { PlanItem, BookingRequest, PocketBaseCollectionStatus, MeilisearchStats, UmamiEvent } from './types';
import { PHONE_REGEX } from './utils/validation';

import { TechStackBar } from './components/TechStackBar';
import { useEscapeKey, useBodyScrollLock } from './hooks/useModalHooks';

const MeilisearchModal = lazy(() => import('./components/MeilisearchModal'));
const PocketBaseBookingModal = lazy(() => import('./components/PocketBaseBookingModal'));
const PlanDetailModal = lazy(() => import('./components/PlanDetailModal'));
const TechDrawer = lazy(() => import('./components/TechDrawer'));

const InteractiveMap = lazy(() => import('./components/InteractiveMap'));

const prefetchMeilisearch = () => import('./components/MeilisearchModal');
const prefetchMap = () => import('./components/InteractiveMap');

function ModalFallback() {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-4 border-[#E5B84B] border-t-transparent rounded-full"></div>
    </div>
  );
}

function MapSkeleton() {
  return (
    <div className="bg-[#F5F0E5] editorial-border rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="h-[450px] rounded-xl bg-[#ebefeb] animate-pulse flex items-center justify-center text-sm text-[#3e4944] font-sans">
        Cargando mapa interactivo de Boyacá…
      </div>
    </div>
  );
}

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'inicio' | 'planes' | 'rutas' | 'contacto'>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEscapeKey(mobileMenuOpen, () => setMobileMenuOpen(false));
  useBodyScrollLock(mobileMenuOpen);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [contactSent, setContactSent] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const contactTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear pending contact timer on unmount
  useEffect(() => {
    return () => {
      if (contactTimerRef.current) clearTimeout(contactTimerRef.current);
    };
  }, []);

  // Modals & Panels State
  const [isMeilisearchOpen, setIsMeilisearchOpen] = useState(false);
  const [isTechDrawerOpen, setIsTechDrawerOpen] = useState(false);
  const [selectedPlanForDetail, setSelectedPlanForDetail] = useState<PlanItem | null>(null);
  const [selectedPlanForBooking, setSelectedPlanForBooking] = useState<PlanItem | null>(null);

  // Category Filter for Plans
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('Todos');

  // PocketBase DB Simulated State
  const [bookings, setBookings] = useState<BookingRequest[]>([
    {
      id: 'PB-REC-502491',
      planId: 'circuito-tejiendo-paz',
      planTitle: 'Circuito Tejiendo Paz',
      customerName: 'Carlos Eduardo Mendoza',
      customerEmail: 'carlos.mendoza@ejemplo.co',
      customerPhone: '+57 310 987 6543',
      travelersCount: 2,
      tentativeDate: '2026-09-15',
      departureCity: 'Bogotá D.C.',
      specialRequests: 'Interés especial en talleres de telar de pedal',
      status: 'confirmada',
      createdAt: new Date().toISOString()
    }
  ]);

  const [pocketbaseStatus, setPocketbaseStatus] = useState<PocketBaseCollectionStatus>({
    planesCount: PLANS_DATA.length,
    reservasCount: 1,
    rutasCount: ROUTE_LOCATIONS.length,
    status: 'online',
    lastSync: 'Hace 2s',
    rntVerified: true
  });

  // Meilisearch Stats
  const [meilisearchStats, setMeilisearchStats] = useState<MeilisearchStats>({
    query: '*',
    processingTimeMs: 1.2,
    hitsCount: PLANS_DATA.length + ROUTE_LOCATIONS.length,
    facetDistribution: {
      Cultura: 3,
      Esmeraldas: 2,
      Naturaleza: 2,
      Gastronomía: 1,
      Aventura: 1
    }
  });

  // Scroll to top whenever the active tab changes
  const isFirstTabRender = React.useRef(true);
  useEffect(() => {
    if (isFirstTabRender.current) {
      isFirstTabRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Update document title per tab
  useEffect(() => {
    const titles: Record<string, string> = {
      inicio: 'Boyacá in The World | Conecta con el corazón de Colombia',
      planes: 'Planes de Viaje | Boyacá in The World',
      rutas: 'Rutas Turísticas | Boyacá in The World',
      contacto: 'Contacto | Boyacá in The World'
    };
    document.title = titles[activeTab] ?? titles.inicio;
  }, [activeTab]);

  // Umami Event Analytics Stream
  const [umamiEvents, setUmamiEvents] = useState<UmamiEvent[]>([
    {
      id: 'evt-1',
      type: 'pageview',
      url: '/',
      timestamp: new Date().toISOString(),
      userAgent: 'Mozilla/5.0 (Client; BoyacaInTheWorld)',
      country: 'CO'
    }
  ]);

  // Log Umami Analytics Events
  const recordUmamiEvent = (eventType: string, url: string) => {
    const newEvent: UmamiEvent = {
      id: 'evt-' + Math.random().toString(36).slice(2, 8),
      type: eventType,
      url,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      country: 'CO'
    };
    setUmamiEvents(prev => [newEvent, ...prev.slice(0, 15)]);
  };

  const handleSaveBooking = (newBooking: BookingRequest) => {
    setBookings(prev => [newBooking, ...prev]);
    setPocketbaseStatus(prev => ({
      ...prev,
      reservasCount: prev.reservasCount + 1,
      lastSync: 'Justo ahora'
    }));
    recordUmamiEvent('booking_submit', `/plans/${newBooking.planId}`);
  };

  const handleFlightBookingClick = () => {
    recordUmamiEvent('click_flights', '/vuelos');
    window.open(COMPANY_INFO.flightBookingUrl, '_blank');
  };

  useEffect(() => {
    const titles: Record<string, string> = {
      inicio: 'Boyacá in The World | Conecta con el corazón de Colombia',
      planes: 'Planes Turísticos | Boyacá in The World',
      rutas: 'Rutas y Municipios | Boyacá in The World',
      contacto: 'Contacto | Boyacá in The World',
    };
    document.title = titles[activeTab] ?? titles.inicio;
  }, [activeTab]);

  // Reset the contact success message when leaving the contact tab
  useEffect(() => {
    if (activeTab !== 'contacto') setContactSent(false);
  }, [activeTab]);

  // Press "/" to open the Meilisearch finder (skips form fields)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target?.isContentEditable ?? false);
      if (isTyping) return;
      e.preventDefault();
      setIsMeilisearchOpen(true);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactSubmitting) return;
    setContactSubmitting(true);

    contactTimerRef.current = setTimeout(() => {
      setContactSent(true);
      recordUmamiEvent('contact_submit', '/contacto');
      setContactForm({ name: '', email: '', phone: '', message: '' });
      setContactSubmitting(false);
    }, 600);
  };

  const openPlanDetail = (plan: PlanItem) => {
    setSelectedPlanForDetail(plan);
    recordUmamiEvent('view_plan_detail', `/plans/${plan.id}`);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#F5F0E5] text-[#181d1a] font-sans flex flex-col selection:bg-[#E5B84B] selection:text-[#174B3F]">

      {/* Skip link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#174B3F] focus:text-[#F5F0E5] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-bold"
      >
        Saltar al contenido principal
      </a>
      
      {/* 1. Tech Stack Live Status Bar */}
      <TechStackBar
        pocketbaseStatus={pocketbaseStatus}
        meilisearchStats={meilisearchStats}
        recentAnalytics={umamiEvents}
        onOpenTechDrawer={() => setIsTechDrawerOpen(true)}
        techDrawerOpen={isTechDrawerOpen}
      />

      {/* 2. Sticky Header / TopNavBar */}
      <header className="sticky top-0 z-40 bg-[#F5F0E5]/95 backdrop-blur-md border-b border-[#174B3F]/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); setActiveTab('inicio'); recordUmamiEvent('nav_home', '/'); }}
            className="font-serif text-2xl sm:text-3xl font-bold text-[#174B3F] tracking-tight hover:opacity-95 transition-opacity"
          >
            Boyacá in The World
          </a>

          {/* Desktop Links */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8 text-base">
            <button
              onClick={() => { setActiveTab('inicio'); recordUmamiEvent('nav_tab', '/inicio'); }}
              aria-current={activeTab === 'inicio' ? 'page' : undefined}
              className={`pb-0.5 transition-all font-semibold ${
                activeTab === 'inicio' 
                  ? 'text-[#174B3F] border-b-2 border-[#174B3F]' 
                  : 'text-[#3e4944] hover:text-[#174B3F]'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => { setActiveTab('planes'); recordUmamiEvent('nav_tab', '/planes'); }}
              aria-current={activeTab === 'planes' ? 'page' : undefined}
              className={`pb-0.5 transition-all font-semibold ${
                activeTab === 'planes' 
                  ? 'text-[#174B3F] border-b-2 border-[#174B3F]' 
                  : 'text-[#3e4944] hover:text-[#174B3F]'
              }`}
            >
              Planes
            </button>
            <button
              onClick={() => { setActiveTab('rutas'); recordUmamiEvent('nav_tab', '/rutas'); }}
              onMouseEnter={prefetchMap}
              onFocus={prefetchMap}
              aria-current={activeTab === 'rutas' ? 'page' : undefined}
              className={`pb-0.5 transition-all font-semibold ${
                activeTab === 'rutas' 
                  ? 'text-[#174B3F] border-b-2 border-[#174B3F]' 
                  : 'text-[#3e4944] hover:text-[#174B3F]'
              }`}
            >
              Rutas
            </button>
            <button
              onClick={() => { setActiveTab('contacto'); recordUmamiEvent('nav_tab', '/contacto'); }}
              aria-current={activeTab === 'contacto' ? 'page' : undefined}
              className={`pb-0.5 transition-all font-semibold ${
                activeTab === 'contacto' 
                  ? 'text-[#174B3F] border-b-2 border-[#174B3F]' 
                  : 'text-[#3e4944] hover:text-[#174B3F]'
              }`}
            >
              Contacto
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => { setIsMeilisearchOpen(true); recordUmamiEvent('open_search', '/search'); }}
              onMouseEnter={prefetchMeilisearch}
              onFocus={prefetchMeilisearch}
              className="p-2 rounded-full border border-[#174B3F]/20 text-[#174B3F] hover:bg-[#174B3F] hover:text-white transition-all cursor-pointer"
              title="Buscador Meilisearch"
              aria-label="Abrir buscador Meilisearch"
            >
              <Search className="w-4 h-4" />
            </button>

            <button 
              onClick={handleFlightBookingClick}
              className="bg-[#006951] text-white hover:bg-[#174B3F] px-5 py-2 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Plane className="w-3.5 h-3.5" /> Compra tus vuelos
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setIsMeilisearchOpen(true)}
              onMouseEnter={prefetchMeilisearch}
              onFocus={prefetchMeilisearch}
              className="p-2 rounded-lg text-[#174B3F]"
              aria-label="Abrir buscador Meilisearch"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#174B3F]"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <motion.div 
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#F5F0E5] border-b border-[#174B3F]/20 px-6 py-4 space-y-3 font-semibold text-[#174B3F]"
          >
            <button 
              onClick={() => { setActiveTab('inicio'); setMobileMenuOpen(false); }}
              aria-current={activeTab === 'inicio' ? 'page' : undefined}
              className="block w-full text-left py-1"
            >
              Inicio
            </button>
            <button 
              onClick={() => { setActiveTab('planes'); setMobileMenuOpen(false); }}
              aria-current={activeTab === 'planes' ? 'page' : undefined}
              className="block w-full text-left py-1"
            >
              Planes
            </button>
            <button 
              onClick={() => { setActiveTab('rutas'); setMobileMenuOpen(false); }}
              onMouseEnter={prefetchMap}
              onFocus={prefetchMap}
              aria-current={activeTab === 'rutas' ? 'page' : undefined}
              className="block w-full text-left py-1"
            >
              Rutas
            </button>
            <button 
              onClick={() => { setActiveTab('contacto'); setMobileMenuOpen(false); }}
              aria-current={activeTab === 'contacto' ? 'page' : undefined}
              className="block w-full text-left py-1"
            >
              Contacto
            </button>
            <div className="pt-2">
              <button 
                onClick={handleFlightBookingClick}
                className="w-full bg-[#006951] text-white py-2.5 rounded-full text-center text-xs font-bold"
              >
                Compra tus vuelos
              </button>
            </div>
          </motion.div>
        )}
      </header>

      {/* Main Container */}
      <main id="main-content" className="flex-grow">
        
        {activeTab === 'inicio' && (
          <>
            {/* 3. Hero Section (Framed with Framer Motion) */}
            <section className="relative h-[650px] sm:h-[750px] lg:h-[820px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src={IMAGES.hero} 
                  alt="Boyacá landscapes" 
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center scale-105 transform transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-[#174B3F]/45 backdrop-contrast-105"></div>
              </div>

              <div className="relative z-10 text-center px-4 sm:px-8 max-w-4xl mx-auto flex flex-col items-center gap-6 sm:gap-8">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-lg"
                >
                  Boyacá in The World:<br />
                  <span className="text-[#F5F0E5]">Conecta con el corazón de Colombia</span>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="font-sans text-base sm:text-xl text-[#F5F0E5]/90 max-w-2xl font-light leading-relaxed"
                >
                  {COMPANY_INFO.heroSubtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex flex-wrap items-center justify-center gap-4 mt-2"
                >
                  <a 
                    href="#experiencias"
                    onClick={() => recordUmamiEvent('click_hero_explore', '#experiencias')}
                    className="inline-flex items-center justify-center bg-[#006951] text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#174B3F] transition-all shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer"
                  >
                    Explorar Experiencias
                  </a>

                  <button
                    onClick={() => { setIsMeilisearchOpen(true); }}
                    onMouseEnter={prefetchMeilisearch}
                    onFocus={prefetchMeilisearch}
                    className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md text-white border border-white/30 px-6 py-4 rounded-full font-semibold text-sm hover:bg-white/20 transition-all cursor-pointer gap-2"
                  >
                    <Search className="w-4 h-4 text-[#E5B84B]" /> Buscar en Meilisearch
                  </button>
                </motion.div>
              </div>
            </section>

            {/* 4. Purpose Section */}
            <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#F5F0E5] pattern-bg border-b border-[#174B3F]/10">
              <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
                <Sparkles className="w-10 h-10 text-[#a03f31] animate-pulse" />
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#174B3F]">
                  {COMPANY_INFO.purposeTitle}
                </h2>
                <p className="font-sans text-lg sm:text-xl text-[#3e4944] leading-relaxed font-light">
                  {COMPANY_INFO.purposeDescription}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#006951]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Operador Turístico Certificado • RNT {COMPANY_INFO.rnt}</span>
                </div>
              </div>
            </section>

            {/* 5. Featured Experiences Section */}
            <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#f1f5f1]" id="experiencias">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#174B3F]">
                      Experiencias Destacadas
                    </h2>
                    <p className="font-sans text-base text-[#3e4944] mt-2 font-normal">
                      Sumérgete en la narrativa de nuestro territorio.
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('planes')}
                    className="text-[#a03f31] font-semibold text-sm border-b-2 border-[#a03f31] pb-1 hover:text-[#741f14] transition-colors self-start md:self-auto cursor-pointer"
                  >
                    Ver todas las experiencias
                  </button>
                </div>

                {/* 3 Main Featured Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {PLANS_DATA.slice(0, 3).map((plan) => (
                    <motion.article 
                      key={plan.id}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="bg-[#F5F0E5] editorial-border rounded-xl overflow-hidden shadow-sm flex flex-col group cursor-pointer"
                      onClick={() => openPlanDetail(plan)}
                    >
                      <div className="h-64 overflow-hidden relative p-1.5">
                        <img 
                          src={plan.image} 
                          alt={plan.title} 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 bg-[#E5B84B] text-[#181d1a] px-3.5 py-1 rounded-full font-semibold text-xs shadow-md">
                          {plan.category}
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-grow gap-3">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#174B3F] group-hover:text-[#006951] transition-colors">
                          {plan.title}
                        </h3>
                        <p className="font-sans text-sm text-[#3e4944] leading-relaxed line-clamp-3">
                          {plan.shortDescription}
                        </p>
                        
                        <div className="mt-auto pt-4 border-t border-[#174B3F]/10 flex items-center justify-between">
                          <span className="font-serif font-bold text-sm text-[#a03f31]">
                            {plan.priceEstimate}
                          </span>

                          <button 
                            onClick={() => openPlanDetail(plan)}
                            className="inline-flex items-center text-[#006951] font-semibold text-xs group-hover:text-[#174B3F] transition-colors gap-1.5"
                          >
                            Descubrir <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Interactive OpenStreetMap Section */}
            <section className="py-16 px-4 sm:px-8 bg-[#F5F0E5]">
              <div className="max-w-7xl mx-auto">
                <Suspense fallback={<MapSkeleton />}>
                  <InteractiveMap 
                    selectedCategory={activeCategoryFilter}
                  />
                </Suspense>
              </div>
            </section>

            {/* 7. Why Travel With Us Section */}
            <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#F5F0E5]">
              <div className="max-w-7xl mx-auto text-center mb-16">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#174B3F]">
                  ¿Por qué viajar con nosotros?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center gap-4 p-8 editorial-border rounded-xl bg-[#ebefeb]/50 hover:bg-[#ebefeb] transition-colors">
                  <div className="w-16 h-16 rounded-full bg-[#174B3F]/10 flex items-center justify-center text-[#006951] mb-2">
                    <Handshake className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#174B3F]">{DIFFERENTIATORS[0].title}</h3>
                  <p className="font-sans text-base text-[#3e4944] leading-relaxed">
                    {DIFFERENTIATORS[0].description}
                  </p>
                </div>

                <div className="flex flex-col items-center text-center gap-4 p-8 editorial-border rounded-xl bg-[#ebefeb]/50 hover:bg-[#ebefeb] transition-colors">
                  <div className="w-16 h-16 rounded-full bg-[#a03f31]/10 flex items-center justify-center text-[#a03f31] mb-2">
                    <Fingerprint className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#174B3F]">{DIFFERENTIATORS[1].title}</h3>
                  <p className="font-sans text-base text-[#3e4944] leading-relaxed">
                    {DIFFERENTIATORS[1].description}
                  </p>
                </div>

                <div className="flex flex-col items-center text-center gap-4 p-8 editorial-border rounded-xl bg-[#ebefeb]/50 hover:bg-[#ebefeb] transition-colors">
                  <div className="w-16 h-16 rounded-full bg-[#4FA7B6]/10 flex items-center justify-center text-[#4FA7B6] mb-2">
                    <Globe className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#174B3F]">{DIFFERENTIATORS[2].title}</h3>
                  <p className="font-sans text-base text-[#3e4944] leading-relaxed">
                    {DIFFERENTIATORS[2].description}
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PLANES TAB */}
        {activeTab === 'planes' && (
          <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="bg-[#E5B84B]/30 text-[#174B3F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                Catálogo de Experiencias
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#174B3F]">
                Planes Turísticos Regionales
              </h1>
              <p className="text-[#3e4944] text-base">
                Filtra por categoría temática o utiliza la búsqueda rápida de Meilisearch.
              </p>

              {/* Category Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {['Todos', 'Cultura', 'Esmeraldas', 'Naturaleza', 'Gastronomía', 'Aventura'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategoryFilter(cat)}
                    aria-pressed={activeCategoryFilter === cat}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      activeCategoryFilter === cat 
                        ? 'bg-[#174B3F] text-white shadow-md' 
                        : 'bg-white border border-[#174B3F]/20 text-[#3e4944] hover:bg-[#ebefeb]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [&>*]:content-visibility-auto [&>*]:contain-intrinsic-size-500px">
              {PLANS_DATA
                .filter(p => activeCategoryFilter === 'Todos' || p.category === activeCategoryFilter)
                .map((plan) => (
                  <div 
                    key={plan.id}
                    className="bg-[#F5F0E5] editorial-border rounded-xl overflow-hidden shadow-sm flex flex-col group cursor-pointer"
                    onClick={() => openPlanDetail(plan)}
                  >
                    <div className="h-56 overflow-hidden relative p-1.5">
                      <img src={plan.image} alt={plan.title} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-4 left-4 bg-[#E5B84B] text-[#181d1a] px-3 py-1 rounded-full font-bold text-xs shadow">
                        {plan.category}
                      </span>
                    </div>

                    <div className="p-6 flex flex-col flex-grow gap-3">
                      <span className="text-xs font-mono text-[#006951] font-bold">{plan.duration} • {plan.locationName}</span>
                      <h3 className="font-serif text-xl font-bold text-[#174B3F] group-hover:text-[#006951]">
                        {plan.title}
                      </h3>
                      <p className="text-xs text-[#3e4944] leading-relaxed line-clamp-3">
                        {plan.shortDescription}
                      </p>

                      <div className="mt-auto pt-4 border-t border-[#174B3F]/10 flex items-center justify-between">
                        <span className="font-serif font-bold text-sm text-[#a03f31]">
                          {plan.priceEstimate}
                        </span>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => openPlanDetail(plan)}
                            className="inline-flex items-center text-[#006951] font-semibold text-xs group-hover:text-[#174B3F] transition-colors gap-1"
                          >
                            Ver detalles <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPlanForBooking(plan);
                            }}
                            className="bg-[#006951] text-white px-3.5 py-1.5 rounded-full text-xs font-bold hover:bg-[#174B3F] transition-colors"
                          >
                            Reservar (PB)
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        )}

        {/* RUTAS TAB */}
        {activeTab === 'rutas' && (
          <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="bg-[#4FA7B6]/30 text-[#174B3F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                Geografía & Patrimonio
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#174B3F]">
                Rutas y Municipios Emblemáticos de Boyacá
              </h1>
              <p className="text-[#3e4944] text-base">
                Mapa georreferenciado con coordenadas OpenStreetMap y ficha informativa de cada destino.
              </p>
            </div>

            <Suspense fallback={<MapSkeleton />}>
              <InteractiveMap selectedCategory={activeCategoryFilter} />
            </Suspense>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 [&>*]:content-visibility-auto [&>*]:contain-intrinsic-size-500px">
              {ROUTE_LOCATIONS.map((route) => (
                <div key={route.id} className="bg-white p-5 rounded-xl editorial-border shadow-sm space-y-3">
                  <img src={route.image} alt={route.name} loading="lazy" decoding="async" className="w-full h-40 object-cover rounded-lg" />
                  <span className="bg-[#174B3F] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {route.municipality}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#174B3F]">{route.name}</h3>
                  <p className="text-xs text-[#3e4944] leading-relaxed">{route.description}</p>
                  
                  <div className="pt-2 border-t border-[#174B3F]/10 text-xs">
                    <strong className="text-[#006951] block mb-1">Atracciones Clave:</strong>
                    <div className="flex flex-wrap gap-1">
                      {route.keyAttractions.map((a, idx) => (
                        <span key={idx} className="bg-[#F5F0E5] text-[#174B3F] px-2 py-0.5 rounded text-[11px] font-medium border border-[#174B3F]/10">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACTO TAB */}
        {activeTab === 'contacto' && (
          <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="bg-[#E5B84B]/30 text-[#174B3F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                Atención Personalizada
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#174B3F]">
                Contacto & Asesoría Turística
              </h1>
              <p className="text-[#3e4944] text-base">
                Escríbenos directamente o contacta a nuestra asesora oficial de Boyacá in The World.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Official Information Card */}
              <div className="bg-[#174B3F] text-[#F5F0E5] p-8 rounded-2xl shadow-lg space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-[#E5B84B] font-serif font-bold text-2xl block mb-2">
                    {COMPANY_INFO.name}
                  </span>
                  <p className="text-xs text-white/80 leading-relaxed font-light mb-6">
                    Operador turístico comprometido con el turismo consciente, cultural y ambientalmente sostenible en el departamento de Boyacá.
                  </p>

                  <div className="space-y-4 text-xs font-sans">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#E5B84B]">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-gray-300 text-[10px] block uppercase">Teléfono / WhatsApp Directo</span>
                        <a href={`tel:${COMPANY_INFO.phone}`} className="font-bold text-sm text-white hover:underline">
                          {COMPANY_INFO.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#E5B84B]">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-gray-300 text-[10px] block uppercase">Atención Oficial</span>
                        <strong className="text-white text-sm">{COMPANY_INFO.contactPerson}</strong>
                        <span className="block text-gray-300">
                          <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                            {COMPANY_INFO.email}
                          </a>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#E5B84B]">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-gray-300 text-[10px] block uppercase">Registro Nacional de Turismo</span>
                        <strong className="text-emerald-300 text-sm">RNT {COMPANY_INFO.rnt}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 text-xs text-white/70">
                  <span>Apoyado por {COMPANY_INFO.chamberOfCommerce}</span>
                </div>
              </div>

              {/* Direct Form */}
              <div className="bg-white p-8 rounded-2xl editorial-border shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-xl text-[#174B3F]">Envíanos un Mensaje</h3>

                {contactSent && (
                  <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl p-4 text-sm flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <div>
                      <strong>¡Gracias por tu mensaje!</strong>
                      <p className="text-emerald-700 mt-0.5">Tu consulta ha sido enviada al equipo oficial de Boyacá in The World. Te contactaremos pronto.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#174B3F] mb-1" htmlFor="contact-name">Nombre Completo</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Tu nombre"
                      className="w-full border border-[#174B3F]/20 rounded-lg p-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#174B3F] mb-1" htmlFor="contact-email">Correo Electrónico</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="tu@correo.com"
                      className="w-full border border-[#174B3F]/20 rounded-lg p-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#174B3F] mb-1" htmlFor="contact-phone">Teléfono</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      pattern={PHONE_REGEX.source}
                      title="Ej. +57 300 000 0000"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="+57 300 000 0000"
                      className="w-full border border-[#174B3F]/20 rounded-lg p-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#174B3F] mb-1" htmlFor="contact-message">Mensaje o Inquietud</label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="¿En qué plan o fecha estás interesado/a?"
                      className="w-full border border-[#174B3F]/20 rounded-lg p-2.5 text-sm"
                    ></textarea>
                  </div>
                  <button type="submit" disabled={contactSubmitting} className="w-full bg-[#006951] text-white py-3 rounded-full font-bold text-sm hover:bg-[#174B3F] transition-colors shadow disabled:opacity-60 disabled:cursor-not-allowed">
                    {contactSubmitting ? 'Enviando…' : 'Enviar Mensaje'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* 8. Footer */}
      <footer className="bg-[#174B3F] text-[#F5F0E5] font-sans w-full mt-auto border-t border-[#E5B84B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex flex-col gap-3">
            <span className="font-serif text-2xl font-bold text-[#F5F0E5]">Boyacá in The World</span>
            <p className="text-xs text-[#F5F0E5]/80 leading-relaxed font-light">
              Boyacá in The World © 2026. RNT 50249. Todos los derechos reservados.
            </p>
            <p className="text-[11px] text-[#E5B84B]">
              Contacto oficial: {COMPANY_INFO.contactPerson} ({COMPANY_INFO.phone})
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#F5F0E5]/60 uppercase tracking-widest mb-2 font-mono">Enlaces Legales</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-[#F5F0E5]/80 hover:text-[#E5B84B] transition-colors">Términos y Condiciones</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-[#F5F0E5]/80 hover:text-[#E5B84B] transition-colors">Política de Privacidad</a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#F5F0E5]/60 uppercase tracking-widest mb-2 font-mono">Más Información</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-[#F5F0E5]/80 hover:text-[#E5B84B] transition-colors">Sostenibilidad</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-[#F5F0E5]/80 hover:text-[#E5B84B] transition-colors">PQRS</a>
            <button 
              onClick={() => setIsTechDrawerOpen(true)}
              className="text-left text-xs text-[#E5B84B] font-mono hover:underline pt-2"
            >
              ⚙️ Ver Panel Técnico (PocketBase, Meilisearch, Leaflet, Umami, Cloudflare)
            </button>
          </div>

        </div>
      </footer>

      {/* Modals (lazy, only loaded when opened) */}
      <Suspense fallback={<ModalFallback />}>
        {isMeilisearchOpen && (
          <MeilisearchModal
            isOpen={isMeilisearchOpen}
            onClose={() => setIsMeilisearchOpen(false)}
            onSelectPlan={(plan) => setSelectedPlanForDetail(plan)}
            onSelectRoute={() => setActiveTab('rutas')}
            onRecordSearchStats={(stats) => setMeilisearchStats(stats)}
          />
        )}

        {selectedPlanForDetail && (
          <PlanDetailModal
            plan={selectedPlanForDetail}
            isOpen={!!selectedPlanForDetail}
            onClose={() => setSelectedPlanForDetail(null)}
            onOpenBooking={(plan) => setSelectedPlanForBooking(plan)}
          />
        )}

        {selectedPlanForBooking && (
          <PocketBaseBookingModal
            plan={selectedPlanForBooking}
            isOpen={!!selectedPlanForBooking}
            onClose={() => setSelectedPlanForBooking(null)}
            onSaveBooking={handleSaveBooking}
            pocketbaseStatus={pocketbaseStatus}
          />
        )}

        {isTechDrawerOpen && (
          <TechDrawer
            isOpen={isTechDrawerOpen}
            onClose={() => setIsTechDrawerOpen(false)}
            pocketbaseStatus={pocketbaseStatus}
            bookings={bookings}
            meilisearchStats={meilisearchStats}
            umamiEvents={umamiEvents}
          />
        )}
      </Suspense>

    </div>
    </MotionConfig>
  );
}
