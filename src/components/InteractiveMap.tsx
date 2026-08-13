import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ROUTE_LOCATIONS, PLANS_DATA } from '../data/companyData';
import { Compass, Navigation } from 'lucide-react';

interface InteractiveMapProps {
  selectedCategory?: string;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
  selectedCategory = 'Todos'
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Center on Boyacá (Tunja coordinates approximately 5.5353, -73.3678)
    const map = L.map(mapContainerRef.current, {
      center: [5.6000, -73.4000],
      zoom: 9,
      scrollWheelZoom: false
    });

    // OpenStreetMap Tile Layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Boyacá in The World',
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Custom Icon Generator
    const createCustomIcon = (category: string) => {
      let color = '#174B3F';
      if (category === 'Cultura') color = '#006951';
      if (category === 'Esmeraldas') color = '#238368';
      if (category === 'Naturaleza') color = '#4FA7B6';
      if (category === 'Gastronomía') color = '#E5B84B';
      if (category === 'Aventura') color = '#a03f31';

      return L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div style="
            background-color: ${color};
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 3px solid #F5F0E5;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
          ">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
      });
    };

    // Filter locations by category
    const filteredRoutes = selectedCategory === 'Todos' 
      ? ROUTE_LOCATIONS 
      : ROUTE_LOCATIONS.filter(r => r.category === selectedCategory);

    filteredRoutes.forEach((loc) => {
      const marker = L.marker(loc.coords, { icon: createCustomIcon(loc.category) }).addTo(map);
      
      const popupContent = document.createElement('div');
      popupContent.className = 'p-2 max-w-xs font-sans';
      popupContent.innerHTML = `
        <div class="rounded-t overflow-hidden mb-2 -mx-2 -mt-2">
          <img src="${loc.image}" alt="${loc.name}" loading="lazy" decoding="async" class="w-full h-28 object-cover" />
        </div>
        <span class="inline-block bg-[#174B3F] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider mb-1">
          ${loc.category} • ${loc.municipality}
        </span>
        <h4 class="font-serif text-base font-bold text-[#174B3F] mb-1">${loc.name}</h4>
        <p class="text-xs text-[#3e4944] mb-2 leading-relaxed">${loc.description}</p>
        <div class="text-[11px] text-[#174B3F] font-semibold">
          Atracciones: ${loc.keyAttractions.slice(0, 2).join(', ')}
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    // Add Plan markers as well
    PLANS_DATA.forEach((plan) => {
      if (selectedCategory !== 'Todos' && plan.category !== selectedCategory) return;

      const marker = L.marker(plan.locationCoords, { icon: createCustomIcon(plan.category) }).addTo(map);

      const popupContent = document.createElement('div');
      popupContent.className = 'p-2 max-w-xs font-sans';
      popupContent.innerHTML = `
        <div class="rounded-t overflow-hidden mb-2 -mx-2 -mt-2 relative">
          <img src="${plan.image}" alt="${plan.title}" loading="lazy" decoding="async" class="w-full h-28 object-cover" />
          <span class="absolute top-2 left-2 bg-[#E5B84B] text-[#181d1a] font-bold text-[10px] px-2 py-0.5 rounded-full">
            Plan Destacado
          </span>
        </div>
        <h4 class="font-serif text-base font-bold text-[#174B3F] mb-1">${plan.title}</h4>
        <p class="text-xs text-[#3e4944] mb-2">${plan.subtitle}</p>
        <div class="flex items-center justify-between text-xs pt-1 border-t border-emerald-900/10">
          <span class="font-bold text-[#a03f31]">${plan.priceEstimate}</span>
          <span class="text-[11px] text-emerald-800 font-medium">${plan.duration}</span>
        </div>
      `;

      marker.bindPopup(popupContent);
    });

  }, [selectedCategory]);

  return (
    <div className="bg-[#F5F0E5] editorial-border rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 text-[#174B3F]">
            <Compass className="w-5 h-5 text-[#E5B84B]" />
            <h3 className="font-serif text-2xl font-bold text-[#174B3F]">
              Mapa Interactivo de Rutas y Planes de Boyacá
            </h3>
          </div>
          <p className="text-sm text-[#3e4944] mt-1">
            Explora las coordenadas geográficas reales en OpenStreetMap integradas con Leaflet JS.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#ebefeb] p-1.5 rounded-lg border border-[#174B3F]/10">
          <Navigation className="w-4 h-4 text-[#174B3F] ml-1" />
          <span className="text-xs font-semibold text-[#174B3F]">Coordenadas de Boyacá: 5.5353° N, 73.3678° W</span>
        </div>
      </div>

      <div role="img" aria-label="Mapa interactivo de Boyacá con las ubicaciones turísticas destacadas: cultura, esmeraldas, naturaleza, gastronomía y aventura." className="relative w-full h-[450px] rounded-xl overflow-hidden border border-[#174B3F]/20 shadow-inner">
        <div ref={mapContainerRef} className="w-full h-full z-10" />

        {/* Legend Overlay */}
        <div className="absolute bottom-4 left-4 z-20 bg-[#F5F0E5]/95 backdrop-blur-sm p-3 rounded-lg border border-[#174B3F]/20 shadow-md text-xs font-sans max-w-xs">
          <div className="font-bold text-[#174B3F] mb-1.5 flex items-center justify-between">
            <span>Leyenda de Destinos</span>
            <span className="text-[10px] text-[#3e4944] font-normal">OpenStreetMap</span>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[#181d1a]">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#006951]"></span> Cultura</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#238368]"></span> Esmeraldas</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#4FA7B6]"></span> Naturaleza</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#E5B84B]"></span> Gastronomía</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#a03f31]"></span> Aventura</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
