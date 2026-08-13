import React, { useRef } from 'react';
import { PlanItem } from '../types';
import { X, MapPin, CheckCircle2, Star, Clock, Tag, ArrowRight } from 'lucide-react';
import { useEscapeKey, useModalFocus, useBodyScrollLock } from '../hooks/useModalHooks';

interface PlanDetailModalProps {
  plan: PlanItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (plan: PlanItem) => void;
}

export const PlanDetailModal: React.FC<PlanDetailModalProps> = ({
  plan,
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEscapeKey(isOpen, onClose);
  useBodyScrollLock(isOpen);
  useModalFocus(isOpen, dialogRef);

  if (!isOpen || !plan) return null;

  return (
    <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="plan-detail-title" aria-describedby="plan-detail-subtitle" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#F5F0E5] border border-[#174B3F]/20 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden font-sans my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Image Hero */}
        <div className="relative h-64 sm:h-80 flex-shrink-0">
          <img src={plan.image} alt={plan.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#174B3F] via-[#174B3F]/30 to-transparent"></div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="bg-[#E5B84B] text-[#181d1a] font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              {plan.category}
            </span>
            <h2 id="plan-detail-title" className="font-serif text-2xl sm:text-3xl font-bold mt-2 text-white drop-shadow-md">
              {plan.title}
            </h2>
            <p id="plan-detail-subtitle" className="text-sm text-white/90 font-light mt-1 max-w-xl">
              {plan.subtitle}
            </p>
          </div>
        </div>

        {/* Quick Stats Bar */}
        <div className="bg-[#174B3F] text-[#F5F0E5] p-4 px-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-[#E5B84B]/20 text-xs font-mono">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#E5B84B]" />
            <div>
              <span className="text-gray-300 block text-[10px]">DURACIÓN:</span>
              <strong className="text-white text-xs">{plan.duration}</strong>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-amber-300" />
            <div>
              <span className="text-gray-300 block text-[10px]">INVERSIÓN:</span>
              <strong className="text-[#E5B84B] text-xs">{plan.priceEstimate}</strong>
            </div>
          </div>
          <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
            <MapPin className="w-4 h-4 text-sky-300" />
            <div>
              <span className="text-gray-300 block text-[10px]">ORIGEN:</span>
              <strong className="text-white text-xs truncate max-w-[150px] block">{plan.departure}</strong>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-grow">
          
          {/* Description */}
          <div>
            <h3 className="font-serif text-xl font-bold text-[#174B3F] mb-2">Narrativa del Recorrido</h3>
            <p className="text-sm text-[#3e4944] leading-relaxed">
              {plan.fullDescription}
            </p>
          </div>

          {/* Highlights */}
          <div className="bg-[#f6faf6] p-4 rounded-xl border border-[#174B3F]/15">
            <h4 className="font-serif font-bold text-[#174B3F] text-base mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-[#E5B84B] fill-[#E5B84B]" />
              Lo Destacado de esta Experiencia
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#181d1a]">
              {plan.highlights.map((h, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006951] flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div>
            <h3 className="font-serif text-xl font-bold text-[#174B3F] mb-4">Itinerario Detallado</h3>
            <div className="space-y-4">
              {plan.itinerary.map((step, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl editorial-border space-y-2">
                  <div className="flex items-center justify-between border-b border-[#174B3F]/10 pb-2">
                    <span className="bg-[#174B3F] text-white text-xs font-bold px-2.5 py-0.5 rounded-md font-mono">
                      {step.dayOrStep}
                    </span>
                    <h4 className="font-serif font-bold text-[#174B3F] text-sm sm:text-base">
                      {step.title}
                    </h4>
                  </div>
                  <ul className="space-y-1.5 pt-1">
                    {step.activities.map((act, aIdx) => (
                      <li key={aIdx} className="text-xs text-[#3e4944] flex items-start gap-2">
                        <span className="text-[#a03f31] font-bold">•</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="bg-[#ebefeb] p-4 rounded-xl border border-[#174B3F]/15">
            <h4 className="font-serif font-bold text-[#174B3F] text-base mb-2">Servicios Incluidos</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#3e4944]">
              {plan.inclusions.map((inc, iIdx) => (
                <li key={iIdx} className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-[#174B3F]/15 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-[#3e4944] block">Inversión estimada:</span>
            <span className="font-serif text-lg font-bold text-[#a03f31]">{plan.priceEstimate}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-[#174B3F]/20 text-xs font-semibold text-[#174B3F] hover:bg-[#ebefeb] transition-colors"
            >
              Cerrar
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenBooking(plan);
              }}
              className="bg-[#006951] hover:bg-[#174B3F] text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              Solicitar Reserva <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};


export default PlanDetailModal;
