import{R as m,P as x,j as s}from"./index-D7X8PoeG.js";import{t as p,a as l,u as f,N as u}from"./icons-vendor-DOBDP8jO.js";import{r as h}from"./leaflet-vendor-DCIffZry.js";import"./react-vendor-BeVWpgiv.js";import"./motion-vendor-BCao8RL1.js";var b=h();const o=p(b),y=({selectedCategory:n="Todos"})=>{const i=l.useRef(null),d=l.useRef(null);return l.useEffect(()=>{if(!i.current)return;const a=o.map(i.current,{center:[5.6,-73.4],zoom:9,scrollWheelZoom:!1});return o.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Boyacá in The World',maxZoom:18}).addTo(a),d.current=a,()=>{a.remove(),d.current=null}},[]),l.useEffect(()=>{const a=d.current;if(!a)return;a.eachLayer(e=>{e instanceof o.Marker&&a.removeLayer(e)});const c=e=>{let t="#174B3F";return e==="Cultura"&&(t="#006951"),e==="Esmeraldas"&&(t="#238368"),e==="Naturaleza"&&(t="#4FA7B6"),e==="Gastronomía"&&(t="#E5B84B"),e==="Aventura"&&(t="#a03f31"),o.divIcon({className:"custom-map-marker",html:`
          <div style="
            background-color: ${t};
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
        `,iconSize:[32,32],iconAnchor:[16,32],popupAnchor:[0,-32]})};(n==="Todos"?m:m.filter(e=>e.category===n)).forEach(e=>{const t=o.marker(e.coords,{icon:c(e.category)}).addTo(a),r=document.createElement("div");r.className="p-2 max-w-xs font-sans",r.innerHTML=`
        <div class="rounded-t overflow-hidden mb-2 -mx-2 -mt-2">
          <img src="${e.image}" alt="${e.name}" loading="lazy" decoding="async" class="w-full h-28 object-cover" />
        </div>
        <span class="inline-block bg-[#174B3F] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider mb-1">
          ${e.category} • ${e.municipality}
        </span>
        <h4 class="font-serif text-base font-bold text-[#174B3F] mb-1">${e.name}</h4>
        <p class="text-xs text-[#3e4944] mb-2 leading-relaxed">${e.description}</p>
        <div class="text-[11px] text-[#174B3F] font-semibold">
          Atracciones: ${e.keyAttractions.slice(0,2).join(", ")}
        </div>
      `,t.bindPopup(r)}),x.forEach(e=>{if(n!=="Todos"&&e.category!==n)return;const t=o.marker(e.locationCoords,{icon:c(e.category)}).addTo(a),r=document.createElement("div");r.className="p-2 max-w-xs font-sans",r.innerHTML=`
        <div class="rounded-t overflow-hidden mb-2 -mx-2 -mt-2 relative">
          <img src="${e.image}" alt="${e.title}" loading="lazy" decoding="async" class="w-full h-28 object-cover" />
          <span class="absolute top-2 left-2 bg-[#E5B84B] text-[#181d1a] font-bold text-[10px] px-2 py-0.5 rounded-full">
            Plan Destacado
          </span>
        </div>
        <h4 class="font-serif text-base font-bold text-[#174B3F] mb-1">${e.title}</h4>
        <p class="text-xs text-[#3e4944] mb-2">${e.subtitle}</p>
        <div class="flex items-center justify-between text-xs pt-1 border-t border-emerald-900/10">
          <span class="font-bold text-[#a03f31]">${e.priceEstimate}</span>
          <span class="text-[11px] text-emerald-800 font-medium">${e.duration}</span>
        </div>
      `,t.bindPopup(r)})},[n]),s.jsxs("div",{className:"bg-[#F5F0E5] editorial-border rounded-xl p-4 sm:p-6 shadow-sm",children:[s.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-2 text-[#174B3F]",children:[s.jsx(f,{className:"w-5 h-5 text-[#E5B84B]"}),s.jsx("h3",{className:"font-serif text-2xl font-bold text-[#174B3F]",children:"Mapa Interactivo de Rutas y Planes de Boyacá"})]}),s.jsx("p",{className:"text-sm text-[#3e4944] mt-1",children:"Explora las coordenadas geográficas reales en OpenStreetMap integradas con Leaflet JS."})]}),s.jsxs("div",{className:"flex items-center gap-2 bg-[#ebefeb] p-1.5 rounded-lg border border-[#174B3F]/10",children:[s.jsx(u,{className:"w-4 h-4 text-[#174B3F] ml-1"}),s.jsx("span",{className:"text-xs font-semibold text-[#174B3F]",children:"Coordenadas de Boyacá: 5.5353° N, 73.3678° W"})]})]}),s.jsxs("div",{role:"img","aria-label":"Mapa interactivo de Boyacá con las ubicaciones turísticas destacadas: cultura, esmeraldas, naturaleza, gastronomía y aventura.",className:"relative w-full h-[450px] rounded-xl overflow-hidden border border-[#174B3F]/20 shadow-inner",children:[s.jsx("div",{ref:i,className:"w-full h-full z-10"}),s.jsxs("div",{className:"absolute bottom-4 left-4 z-20 bg-[#F5F0E5]/95 backdrop-blur-sm p-3 rounded-lg border border-[#174B3F]/20 shadow-md text-xs font-sans max-w-xs",children:[s.jsxs("div",{className:"font-bold text-[#174B3F] mb-1.5 flex items-center justify-between",children:[s.jsx("span",{children:"Leyenda de Destinos"}),s.jsx("span",{className:"text-[10px] text-[#3e4944] font-normal",children:"OpenStreetMap"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-x-3 gap-y-1 text-[#181d1a]",children:[s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#006951]"})," Cultura"]}),s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#238368]"})," Esmeraldas"]}),s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#4FA7B6]"})," Naturaleza"]}),s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#E5B84B]"})," Gastronomía"]}),s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#a03f31]"})," Aventura"]})]})]})]})]})};export{y as default};
