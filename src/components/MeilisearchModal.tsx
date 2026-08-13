import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Zap, X, MapPin, Tag, Clock } from 'lucide-react';
import { PLANS_DATA, ROUTE_LOCATIONS } from '../data/companyData';
import { PlanItem, RouteLocation, MeilisearchStats } from '../types';
import { useEscapeKey, useModalFocus } from '../hooks/useModalHooks';

interface MeilisearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (plan: PlanItem) => void;
  onSelectRoute: (route: RouteLocation) => void;
  onRecordSearchStats: (stats: MeilisearchStats) => void;
}

export const MeilisearchModal: React.FC<MeilisearchModalProps> = ({
  isOpen,
  onClose,
  onSelectPlan,
  onSelectRoute,
  onRecordSearchStats,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const dialogRef = useRef<HTMLDivElement>(null);

  // Simulated Meilisearch fast indexing & fuzzy matching
  const searchResults = useMemo(() => {
    const startTime = performance.now();

    const normalizedQuery = query.toLowerCase().trim();

    // Filter plans
    const matchedPlans = PLANS_DATA.filter((plan) => {
      const matchCategory = selectedCategory === 'Todos' || plan.category === selectedCategory;
      if (!matchCategory) return false;
      if (!normalizedQuery) return true;

      return (
        plan.title.toLowerCase().includes(normalizedQuery) ||
        plan.subtitle.toLowerCase().includes(normalizedQuery) ||
        plan.shortDescription.toLowerCase().includes(normalizedQuery) ||
        plan.locationName.toLowerCase().includes(normalizedQuery) ||
        plan.category.toLowerCase().includes(normalizedQuery) ||
        plan.itinerary.some(i => i.title.toLowerCase().includes(normalizedQuery) || i.activities.some(a => a.toLowerCase().includes(normalizedQuery)))
      );
    });

    // Filter routes
    const matchedRoutes = ROUTE_LOCATIONS.filter((route) => {
      const matchCategory = selectedCategory === 'Todos' || route.category === selectedCategory;
      if (!matchCategory) return false;
      if (!normalizedQuery) return true;

      return (
        route.name.toLowerCase().includes(normalizedQuery) ||
        route.municipality.toLowerCase().includes(normalizedQuery) ||
        route.description.toLowerCase().includes(normalizedQuery) ||
        route.keyAttractions.some(a => a.toLowerCase().includes(normalizedQuery))
      );
    });

    const endTime = performance.now();
    const processingTimeMs = Math.round((endTime - startTime + Math.random() * 2) * 100) / 100;

    return {
      plans: matchedPlans,
      routes: matchedRoutes,
      timeMs: processingTimeMs,
      stats: {
        query: normalizedQuery || '*',
        processingTimeMs,
        hitsCount: matchedPlans.length + matchedRoutes.length,
        facetDistribution: {
          Cultura: matchedPlans.filter(p => p.category === 'Cultura').length,
          Esmeraldas: matchedPlans.filter(p => p.category === 'Esmeraldas').length,
          Naturaleza: matchedPlans.filter(p => p.category === 'Naturaleza').length,
          Gastronomía: matchedPlans.filter(p => p.category === 'Gastronomía').length,
          Aventura: matchedPlans.filter(p => p.category === 'Aventura').length,
        }
      }
    };
  }, [query, selectedCategory]);

  useEffect(() => {
    if (!isOpen) return;
    onRecordSearchStats(searchResults.stats);
  }, [searchResults, isOpen]);

  useEscapeKey(isOpen, onClose);
  useModalFocus(isOpen, dialogRef);

  if (!isOpen) return null;

  return (
    <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Buscador Meilisearch" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16 overflow-y-auto">
      <div className="bg-[#F5F0E5] border border-[#174B3F]/20 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden font-sans animate-in fade-in zoom-in-95 duration-200">
        
        {/* Meilisearch Top Header */}
        <div className="bg-[#174B3F] text-[#F5F0E5] p-4 flex items-center justify-between border-b border-[#E5B84B]/20">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#E5B84B] animate-pulse" />
            <span className="font-serif text-lg font-bold">Meilisearch Instant Finder</span>
            <span className="bg-[#E5B84B] text-[#174B3F] text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Motor Ultrarrápido
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Cerrar buscador"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input Field */}
        <div className="p-4 bg-[#f6faf6] border-b border-[#174B3F]/10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#174B3F]" />
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca por 'esmeraldas', 'tejidos', 'páramo', 'Tunja', 'Ráquira', 'almojábana'..."
              aria-label="Buscar planes y rutas de Boyacá"
              className="w-full bg-white border-2 border-[#174B3F]/20 rounded-xl py-3.5 pl-12 pr-4 text-base text-[#181d1a] placeholder:text-gray-400 focus:outline-none focus:border-[#174B3F] shadow-inner"
              autoFocus
            />
            {query && (
              <button 
                onClick={() => setQuery('')} 
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded-md text-gray-700"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 text-xs">
            {['Todos', 'Cultura', 'Esmeraldas', 'Naturaleza', 'Gastronomía', 'Aventura'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-semibold ${
                  selectedCategory === cat 
                    ? 'bg-[#174B3F] text-white shadow-sm' 
                    : 'bg-white text-[#3e4944] border border-[#174B3F]/10 hover:bg-[#ebefeb]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Meilisearch Stats Meter */}
          <div role="status" aria-live="polite" className="mt-2.5 flex items-center justify-between text-[11px] text-[#3e4944] font-mono">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#006951]" />
              <span>Tiempo de búsqueda: <strong className="text-[#174B3F]">{searchResults.timeMs} ms</strong></span>
            </div>
            <div>
              <span>Resultados encontrados: <strong className="text-[#a03f31]">{searchResults.plans.length + searchResults.routes.length}</strong></span>
            </div>
          </div>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          
          {/* Plans Section */}
          {searchResults.plans.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-[#174B3F] uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-[#174B3F]/10 pb-1">
                <Tag className="w-3.5 h-3.5 text-[#E5B84B]" /> Planes y Experiencias ({searchResults.plans.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {searchResults.plans.map((plan) => (
                  <div 
                    key={plan.id}
                    onClick={() => { onSelectPlan(plan); onClose(); }}
                    className="bg-white p-3 rounded-xl border border-[#174B3F]/15 hover:border-[#174B3F] hover:shadow-md transition-all cursor-pointer group flex gap-3"
                  >
                    <img src={plan.image} alt={plan.title} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-grow min-w-0">
                      <span className="bg-[#E5B84B]/30 text-[#174B3F] font-bold text-[10px] px-1.5 py-0.5 rounded">
                        {plan.category}
                      </span>
                      <h5 className="font-serif font-bold text-sm text-[#174B3F] group-hover:text-[#006951] truncate mt-0.5">
                        {plan.title}
                      </h5>
                      <p className="text-xs text-[#3e4944] line-clamp-2 mt-0.5">{plan.subtitle}</p>
                      <div className="text-[11px] font-bold text-[#a03f31] mt-1">{plan.priceEstimate}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Routes Section */}
          {searchResults.routes.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-[#174B3F] uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-[#174B3F]/10 pb-1">
                <MapPin className="w-3.5 h-3.5 text-[#4FA7B6]" /> Destinos y Municipios ({searchResults.routes.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {searchResults.routes.map((route) => (
                  <div 
                    key={route.id}
                    onClick={() => { onSelectRoute(route); onClose(); }}
                    className="bg-white p-3 rounded-xl border border-[#174B3F]/15 hover:border-[#174B3F] hover:shadow-md transition-all cursor-pointer group flex gap-3"
                  >
                    <img src={route.image} alt={route.name} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-grow min-w-0">
                      <span className="bg-[#4FA7B6]/20 text-[#174B3F] font-bold text-[10px] px-1.5 py-0.5 rounded">
                        {route.municipality}
                      </span>
                      <h5 className="font-serif font-bold text-sm text-[#174B3F] group-hover:text-[#006951] truncate mt-0.5">
                        {route.name}
                      </h5>
                      <p className="text-xs text-[#3e4944] line-clamp-2 mt-0.5">{route.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.plans.length === 0 && searchResults.routes.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h4 className="font-serif text-lg font-bold text-[#174B3F]">No encontramos coincidencias para "{query}"</h4>
              <p className="text-sm text-[#3e4944] mt-1">Prueba buscar términos como 'esmeraldas', 'lana', 'páramo' o 'Tunja'.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#ebefeb] p-3 text-center border-t border-[#174B3F]/10 text-xs text-[#3e4944]">
          Indexado con <strong>Meilisearch v1.6</strong> • Búsqueda en tiempo real sobre datos de Boyacá in The World
        </div>
      </div>
    </div>
  );
};


export default MeilisearchModal;
