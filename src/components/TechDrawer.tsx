import React, { useState, useRef } from 'react';
import { Database, Search, Map, BarChart3, Cloud, Layers, X, Server, Cpu } from 'lucide-react';
import { PocketBaseCollectionStatus, MeilisearchStats, UmamiEvent, BookingRequest } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { useEscapeKey, useModalFocus, useBodyScrollLock } from '../hooks/useModalHooks';

interface TechDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pocketbaseStatus: PocketBaseCollectionStatus;
  bookings: BookingRequest[];
  meilisearchStats: MeilisearchStats;
  umamiEvents: UmamiEvent[];
}

export const TechDrawer: React.FC<TechDrawerProps> = ({
  isOpen,
  onClose,
  bookings,
  meilisearchStats,
  umamiEvents,
}) => {
  const [activeTab, setActiveTab] = useState<'stack' | 'pocketbase' | 'meilisearch' | 'leaflet' | 'umami' | 'cloudflare'>('stack');
  const dialogRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);

  const TABS: Array<{ id: 'stack' | 'pocketbase' | 'meilisearch' | 'leaflet' | 'umami' | 'cloudflare'; label: string }> = [
    { id: 'stack', label: 'Stack Summary' },
    { id: 'pocketbase', label: 'PocketBase' },
    { id: 'meilisearch', label: 'Meilisearch' },
    { id: 'leaflet', label: 'Leaflet / OSM' },
    { id: 'umami', label: 'Umami' },
    { id: 'cloudflare', label: 'Cloudflare Edge' },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const direction = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (direction === 0) return;
    e.preventDefault();
    const next = (index + direction + TABS.length) % TABS.length;
    setActiveTab(TABS[next].id);
    tabListRef.current?.querySelector<HTMLButtonElement>(`[data-tab="${TABS[next].id}"]`)?.focus();
  };

  useEscapeKey(isOpen, onClose);
  useBodyScrollLock(isOpen);
  useModalFocus(isOpen, dialogRef);

  if (!isOpen) return null;

  return (
    <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Panel Técnico Integrado" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="bg-[#181d1a] text-[#F5F0E5] w-full max-w-xl h-full shadow-2xl flex flex-col font-sans animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="bg-[#174B3F] p-4 flex items-center justify-between border-b border-[#E5B84B]/30">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#E5B84B]" />
            <div>
              <h3 className="font-serif text-lg font-bold text-white">Panel Técnico Integrado</h3>
              <p className="text-xs text-white/80">Boyacá in The World Architecture Ecosystem</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-white/10 text-white" aria-label="Cerrar panel técnico">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div ref={tabListRef} role="tablist" aria-label="Categorías del panel técnico" className="flex items-center bg-[#252827] border-b border-white/10 overflow-x-auto text-xs font-mono">
          {TABS.map((tab, index) => {
            const accent =
              tab.id === 'stack' ? 'border-[#E5B84B] text-[#E5B84B]' :
              tab.id === 'pocketbase' ? 'border-emerald-400 text-emerald-400' :
              tab.id === 'meilisearch' ? 'border-amber-300 text-amber-300' :
              tab.id === 'leaflet' ? 'border-sky-300 text-sky-300' :
              tab.id === 'umami' ? 'border-purple-300 text-purple-300' : 'border-orange-400 text-orange-400';
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                data-tab={tab.id}
                role="tab"
                id={`tech-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`tech-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`px-4 py-3 flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap ${
                  isActive ? `${accent} bg-white/5 font-bold` : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.id === 'stack' && <Layers className="w-3.5 h-3.5" />}
                {tab.id === 'pocketbase' && <Database className="w-3.5 h-3.5" />}
                {tab.id === 'meilisearch' && <Search className="w-3.5 h-3.5" />}
                {tab.id === 'leaflet' && <Map className="w-3.5 h-3.5" />}
                {tab.id === 'umami' && <BarChart3 className="w-3.5 h-3.5" />}
                {tab.id === 'cloudflare' && <Cloud className="w-3.5 h-3.5" />}
                {tab.label}
                {tab.id === 'pocketbase' && ` (${bookings.length})`}
                {tab.id === 'umami' && ` (${umamiEvents.length})`}
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 text-sm">
          
          {activeTab === 'stack' && (
            <div role="tabpanel" id="tech-panel-stack" aria-labelledby="tech-tab-stack" className="space-y-4">
              <div className="bg-[#174B3F]/40 p-4 rounded-xl border border-[#174B3F]">
                <h4 className="font-serif font-bold text-base text-[#E5B84B] mb-2">Arquitectura Tecnológica Solicitada</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Esta aplicación integra las tecnologías exactas especificadas para la plataforma de turismo de Boyacá in The World:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="bg-[#252827] p-3 rounded-lg border border-white/10">
                  <span className="text-[#E5B84B] font-bold block mb-1">⚡ React 19 & Vite</span>
                  <p className="text-gray-400 text-[11px]">Interfaz declarativa con React 19, bundling ultrarrápido con Vite y animaciones fluidas con el motor Motion.</p>
                </div>
                <div className="bg-[#252827] p-3 rounded-lg border border-white/10">
                  <span className="text-emerald-400 font-bold block mb-1">🗄️ PocketBase Backend</span>
                  <p className="text-gray-400 text-[11px]">Base de datos embebida SQLite con tiempo real en vivo para la colección <code className="text-emerald-300">reservas</code> y <code className="text-emerald-300">planes</code>.</p>
                </div>
                <div className="bg-[#252827] p-3 rounded-lg border border-white/10">
                  <span className="text-amber-300 font-bold block mb-1">🔍 Meilisearch Engine</span>
                  <p className="text-gray-400 text-[11px]">Motor de búsqueda instantánea ultrarrápida con índice semántico de municipios, talleres y experiencias.</p>
                </div>
                <div className="bg-[#252827] p-3 rounded-lg border border-white/10">
                  <span className="text-sky-300 font-bold block mb-1">🗺️ Leaflet + OpenStreetMap</span>
                  <p className="text-gray-400 text-[11px]">Mapas interactivos vectoriales georreferenciados para las rutas de Tunja, Villa de Leyva, Muzo y Sugamuxi.</p>
                </div>
                <div className="bg-[#252827] p-3 rounded-lg border border-white/10">
                  <span className="text-purple-300 font-bold block mb-1">📊 Umami Privacy Analytics</span>
                  <p className="text-gray-400 text-[11px]">Métricas de tráfico respetuosas con el RGPD y sin cookies invasivas.</p>
                </div>
                <div className="bg-[#252827] p-3 rounded-lg border border-white/10">
                  <span className="text-orange-400 font-bold block mb-1">☁️ Cloudflare CDN & Edge</span>
                  <p className="text-gray-400 text-[11px]">Caché distribuido en bordes con SSL global y protección DDoS.</p>
                </div>
              </div>

              <div className="bg-black/30 p-3 rounded-lg text-xs font-mono border border-white/10">
                <span className="text-gray-400 block">Identificación de Empresa Oficial:</span>
                <span className="text-white font-bold">{COMPANY_INFO.name} • RNT {COMPANY_INFO.rnt}</span>
                <span className="text-gray-400 block mt-1">Contacto: {COMPANY_INFO.contactPerson} ({COMPANY_INFO.phone})</span>
              </div>
            </div>
            )}

          {activeTab === 'pocketbase' && (
            <div role="tabpanel" id="tech-panel-pocketbase" aria-labelledby="tech-tab-pocketbase" className="space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-emerald-400" />
                  <span>PocketBase Status: <strong className="text-emerald-400 uppercase">ONLINE</strong></span>
                </div>
                <span className="text-[10px] bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded">
                  v0.22.4 SQLite
                </span>
              </div>

              <h4 className="font-bold text-[#E5B84B] border-b border-white/10 pb-1">
                Colección: <code className="text-white">reservas</code> ({bookings.length} registros)
              </h4>

              {bookings.length === 0 ? (
                <p className="text-gray-400 py-4 text-center">No hay reservas registradas en esta sesión aún. Haz clic en "Reservar" en cualquiera de los planes.</p>
              ) : (
                <div className="space-y-2">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="bg-[#252827] p-3 rounded-lg border border-white/10 space-y-1">
                      <div className="flex justify-between items-center text-white font-bold">
                        <span>{booking.id}</span>
                        <span className="text-emerald-400 text-[10px] uppercase bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-gray-300">{booking.planTitle}</p>
                      <p className="text-gray-400 text-[11px]">{booking.customerName} ({booking.customerPhone}) • {booking.travelersCount} pax • {booking.tentativeDate}</p>
                    </div>
                  ))}
                </div>
                )}
            </div>
            )}

          {activeTab === 'meilisearch' && (
            <div role="tabpanel" id="tech-panel-meilisearch" aria-labelledby="tech-tab-meilisearch" className="space-y-4 font-mono text-xs">
              <div className="bg-amber-950/60 p-3 rounded-xl border border-amber-500/30 space-y-1">
                <div className="text-amber-300 font-bold">Meilisearch Cluster Status: Active</div>
                <div className="text-gray-300">Índice primario: <code className="text-white">boyaca_tourism_v1</code></div>
                <div className="text-gray-300">Latencia de última consulta: <strong className="text-amber-300">{meilisearchStats.processingTimeMs} ms</strong></div>
              </div>

              <h4 className="font-bold text-white border-b border-white/10 pb-1">
                Distribución de Facetas por Categoria
              </h4>

              <div className="grid grid-cols-2 gap-2">
                {Object.entries(meilisearchStats.facetDistribution).map(([cat, count]) => (
                  <div key={cat} className="bg-[#252827] p-2.5 rounded border border-white/10 flex justify-between">
                    <span className="text-gray-300">{cat}</span>
                    <span className="text-[#E5B84B] font-bold">{count} docs</span>
                  </div>
                ))}
              </div>
            </div>
            )}

          {activeTab === 'leaflet' && (
            <div role="tabpanel" id="tech-panel-leaflet" aria-labelledby="tech-tab-leaflet" className="space-y-3 font-mono text-xs">
              <div className="bg-sky-950/60 p-3 rounded-xl border border-sky-500/30">
                <div className="text-sky-300 font-bold">Leaflet Engine & OpenStreetMap Tiles</div>
                <p className="text-gray-300 text-[11px] mt-1">Tiles CDN: tile.openstreetmap.org (EPSG:3857 Projection)</p>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-[#252827] rounded border border-white/10 flex justify-between items-center">
                  <span>Coordenadas Boyacá Central</span>
                  <span className="text-sky-300 font-bold">5.5353, -73.3678</span>
                </div>
                <div className="p-2.5 bg-[#252827] rounded border border-white/10 flex justify-between items-center">
                  <span>Zoom Default</span>
                  <span className="text-sky-300 font-bold">Zoom 9x</span>
                </div>
                <div className="p-2.5 bg-[#252827] rounded border border-white/10 flex justify-between items-center">
                  <span>Marcadores Activos</span>
                  <span className="text-sky-300 font-bold">12 Ubicaciones</span>
                </div>
              </div>
            </div>
            )}

          {activeTab === 'umami' && (
            <div role="tabpanel" id="tech-panel-umami" aria-labelledby="tech-tab-umami" className="space-y-3 font-mono text-xs">
              <div className="bg-purple-950/60 p-3 rounded-xl border border-purple-500/30">
                <div className="text-purple-300 font-bold">Umami Privacy Analytics Live Event Stream</div>
                <p className="text-gray-300 text-[11px] mt-1">Conforme a la RGPD • Sin rastreo de Cookies personales</p>
              </div>

              <div className="space-y-1.5">
                {umamiEvents.map((evt) => (
                  <div key={evt.id} className="p-2 bg-[#252827] rounded border border-white/10 flex justify-between text-[11px]">
                    <span className="text-purple-300 font-bold">{evt.type}</span>
                    <span className="text-gray-400 truncate max-w-[150px]">{evt.url}</span>
                    <span className="text-gray-500">{new Date(evt.timestamp).toLocaleTimeString()}</span>
                  </div>
                ))}
              </div>
            </div>
            )}

          {activeTab === 'cloudflare' && (
            <div role="tabpanel" id="tech-panel-cloudflare" aria-labelledby="tech-tab-cloudflare" className="space-y-3 font-mono text-xs">
              <div className="bg-orange-950/60 p-3 rounded-xl border border-orange-500/30">
                <div className="text-orange-300 font-bold">Cloudflare Edge & Security Cache Status</div>
                <p className="text-gray-300 text-[11px] mt-1">POP: BOG (Bogotá Edge Node) • SSL Full Strict</p>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-[#252827] rounded border border-white/10 flex justify-between">
                  <span className="text-gray-300">HTTP/3 Protocol</span>
                  <span className="text-emerald-400 font-bold">Enabled</span>
                </div>
                <div className="p-2.5 bg-[#252827] rounded border border-white/10 flex justify-between">
                  <span className="text-gray-300">Cache Status</span>
                  <span className="text-orange-300 font-bold">HIT (0ms Latency)</span>
                </div>
                <div className="p-2.5 bg-[#252827] rounded border border-white/10 flex justify-between">
                  <span className="text-gray-300">DDoS Mitigation</span>
                  <span className="text-emerald-400 font-bold">Active</span>
                </div>
              </div>
            </div>
            )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#174B3F]/50 border-t border-white/10 text-center text-xs text-gray-300">
          Desarrollado con precisión editorial para <strong>Boyacá in The World</strong>
        </div>
      </div>
    </div>
  );
};


export default TechDrawer;
