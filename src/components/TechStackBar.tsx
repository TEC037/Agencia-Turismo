import React from 'react';
import { Database, Search, Map, BarChart3, Cloud, Layers, Activity } from 'lucide-react';
import { PocketBaseCollectionStatus, MeilisearchStats, UmamiEvent } from '../types';

interface TechStackBarProps {
  pocketbaseStatus: PocketBaseCollectionStatus;
  meilisearchStats: MeilisearchStats;
  recentAnalytics: UmamiEvent[];
  onOpenTechDrawer: () => void;
  techDrawerOpen?: boolean;
}

export const TechStackBar: React.FC<TechStackBarProps> = ({
  pocketbaseStatus,
  meilisearchStats,
  recentAnalytics,
  onOpenTechDrawer,
  techDrawerOpen = false,
}) => {
  return (
    <div className="bg-[#174B3F] text-[#F5F0E5] py-2 px-4 text-xs font-mono border-b border-[#E5B84B]/30 flex flex-wrap items-center justify-between gap-3 shadow-inner">
      <div className="flex items-center gap-4 flex-wrap">
        <span className="flex items-center gap-1.5 text-[#E5B84B] font-semibold tracking-wider uppercase">
          <Layers className="w-3.5 h-3.5" />
          <span>Boyacá Tech Stack Architecture</span>
        </span>

        <div className="h-3 w-px bg-white/20 hidden md:block"></div>

        <button 
          onClick={onOpenTechDrawer}
          aria-haspopup="dialog"
          aria-expanded={techDrawerOpen}
          className="flex items-center gap-1.5 hover:text-[#E5B84B] transition-colors cursor-pointer"
          title="Ver Colecciones de PocketBase"
        >
          <Database className="w-3.5 h-3.5 text-emerald-400" />
          <span aria-live="polite">PocketBase: <strong className="text-white">{pocketbaseStatus.planesCount} planes</strong> / {pocketbaseStatus.reservasCount} reservas</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </button>

        <div className="h-3 w-px bg-white/20 hidden md:block"></div>

        <button 
          onClick={onOpenTechDrawer}
          aria-haspopup="dialog"
          aria-expanded={techDrawerOpen}
          className="flex items-center gap-1.5 hover:text-[#E5B84B] transition-colors cursor-pointer"
          title="Meilisearch Engine Status"
        >
          <Search className="w-3.5 h-3.5 text-amber-300" />
          <span>Meilisearch: <strong className="text-white">{meilisearchStats.processingTimeMs}ms</strong> search latency</span>
        </button>

        <div className="h-3 w-px bg-white/20 hidden lg:block"></div>

        <div className="hidden lg:flex items-center gap-1.5">
          <Map className="w-3.5 h-3.5 text-sky-300" />
          <span>Leaflet + OpenStreetMap</span>
        </div>

        <div className="h-3 w-px bg-white/20 hidden lg:block"></div>

        <button 
          onClick={onOpenTechDrawer}
          aria-haspopup="dialog"
          aria-expanded={techDrawerOpen}
          className="hidden xl:flex items-center gap-1.5 hover:text-[#E5B84B] transition-colors cursor-pointer"
        >
          <BarChart3 className="w-3.5 h-3.5 text-purple-300" />
          <span>Umami: {recentAnalytics.length} eventos en vivo</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden sm:inline-flex items-center gap-1 text-[#9af4d4] bg-white/10 px-2 py-0.5 rounded text-[11px]">
          <Cloud className="w-3 h-3" /> Cloudflare Edge Active
        </span>

        <button 
          onClick={onOpenTechDrawer}
          aria-haspopup="dialog"
          aria-expanded={techDrawerOpen}
          className="bg-[#E5B84B] text-[#174B3F] font-semibold px-2.5 py-0.5 rounded hover:bg-white transition-colors text-[11px] flex items-center gap-1"
        >
          <Activity className="w-3 h-3" /> Panel Integraciones
        </button>
      </div>
    </div>
  );
};
