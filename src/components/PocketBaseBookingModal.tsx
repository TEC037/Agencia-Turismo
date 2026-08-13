import React, { useState, useEffect, useRef } from 'react';
import { Database, CheckCircle2, X, Send, Calendar, Users, MapPin, Phone, Mail, User, MessageCircle } from 'lucide-react';
import { PlanItem, BookingRequest, PocketBaseCollectionStatus } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { useEscapeKey, useModalFocus, useBodyScrollLock } from '../hooks/useModalHooks';
import { generateBookingId, isValidPhone, PHONE_REGEX } from '../utils/validation';

interface PocketBaseBookingModalProps {
  plan: PlanItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveBooking: (booking: BookingRequest) => void;
  pocketbaseStatus: PocketBaseCollectionStatus;
}

export const PocketBaseBookingModal: React.FC<PocketBaseBookingModalProps> = ({
  plan,
  isOpen,
  onClose,
  onSaveBooking,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelers: 2,
    date: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
    departureCity: 'Bogotá D.C.',
    specialRequests: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRequest | null>(null);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    };
  }, []);

  // Clear stale confirmation screen whenever the modal is closed (backdrop, Escape, X)
  useEffect(() => {
    if (!isOpen) setConfirmedBooking(null);
  }, [isOpen]);

  useEscapeKey(isOpen, onClose);
  useBodyScrollLock(isOpen);
  useModalFocus(isOpen, dialogRef);

  if (!isOpen || !plan) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(formData.phone)) return;
    setSubmitting(true);

    submitTimerRef.current = setTimeout(() => {
      const newBooking: BookingRequest = {
        id: generateBookingId(),
        planId: plan.id,
        planTitle: plan.title,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        travelersCount: formData.travelers,
        tentativeDate: formData.date,
        departureCity: formData.departureCity,
        specialRequests: formData.specialRequests,
        status: 'pendiente',
        createdAt: new Date().toISOString()
      };

      onSaveBooking(newBooking);
      setConfirmedBooking(newBooking);
      setSubmitting(false);
    }, 600);
  };

  const handleResetAndClose = () => {
    setConfirmedBooking(null);
    onClose();
  };

  return (
    <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Reserva mediante PocketBase" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#F5F0E5] border border-[#174B3F]/20 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden font-sans my-8">
        
        {/* Header */}
        <div className="bg-[#174B3F] text-[#F5F0E5] p-4 flex items-center justify-between border-b border-[#E5B84B]/20">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <span className="font-serif text-lg font-bold">Reserva mediante PocketBase DB</span>
            <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Colección: reservas
            </span>
          </div>
          <button 
            onClick={handleResetAndClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          /* Confirmation View */
          <div role="status" aria-live="polite" className="p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-[#174B3F]">
              ¡Solicitud de Reserva Registrada!
            </h3>

            <p className="text-sm text-[#3e4944] max-w-md mx-auto">
              Tu solicitud ha sido guardada exitosamente en la base de datos de <strong>PocketBase</strong> y enviada al equipo comercial encabezado por <strong>{COMPANY_INFO.contactPerson}</strong>.
            </p>

            <div className="bg-white p-4 rounded-xl border border-[#174B3F]/20 text-left font-mono text-xs space-y-1.5 shadow-sm">
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="text-gray-500">ID de PocketBase:</span>
                <span className="font-bold text-[#174B3F]">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="text-gray-500">Plan:</span>
                <span className="font-bold text-[#181d1a] truncate max-w-[200px]">{confirmedBooking.planTitle}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="text-gray-500">Titular:</span>
                <span className="font-semibold">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="text-gray-500">Viajeros:</span>
                <span>{confirmedBooking.travelersCount} personas</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="text-gray-500">Fecha tentativa:</span>
                <span>{confirmedBooking.tentativeDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Estado de colección:</span>
                <span className="text-emerald-600 font-bold uppercase">Pendiente de Confirmación</span>
              </div>
            </div>

            <div className="p-3 bg-[#E5B84B]/20 rounded-xl text-xs text-[#174B3F] text-left">
              📞 Un asesor de Boyacá in The World se comunicará directamente a tu teléfono <strong>{confirmedBooking.customerPhone}</strong> o correo <strong>{confirmedBooking.customerEmail}</strong> para confirmar disponibilidad y tarifario final.
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={(() => {
                  const digits = COMPANY_INFO.phone.replace(/[^\d]/g, '');
                  const text = encodeURIComponent(
                    `Hola ${COMPANY_INFO.contactPerson}, soy ${confirmedBooking.customerName}. Acabo de solicitar la reserva del plan "${confirmedBooking.planTitle}" (${confirmedBooking.id}) para ${confirmedBooking.travelersCount} personas el ${confirmedBooking.tentativeDate}. ¿Podrían confirmarme disponibilidad?`
                  );
                  return `https://wa.me/${digits}?text=${text}`;
                })()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:opacity-90 transition-opacity shadow-md"
              >
                <MessageCircle className="w-4 h-4" /> Confirmar por WhatsApp
              </a>
              <button
                onClick={handleResetAndClose}
                className="bg-[#174B3F] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#006951] transition-colors shadow-md"
              >
                Volver a Explorar
              </button>
            </div>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            
            {/* Selected Plan Banner */}
            <div className="bg-white p-3.5 rounded-xl border border-[#174B3F]/20 flex items-center gap-3 shadow-sm">
              <img src={plan.image} alt={plan.title} loading="lazy" decoding="async" className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
              <div>
                <span className="bg-[#E5B84B] text-[#181d1a] text-[10px] font-bold px-2 py-0.5 rounded">
                  {plan.category}
                </span>
                <h4 className="font-serif font-bold text-base text-[#174B3F] mt-0.5">{plan.title}</h4>
                <p className="text-xs text-[#a03f31] font-semibold">{plan.priceEstimate} • {plan.duration}</p>
              </div>
            </div>

            {/* Input Fields */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                  Nombre Completo *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej. María Fernanda Rodríguez"
                    className="w-full bg-white border border-[#174B3F]/20 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#174B3F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                    Correo Electrónico *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="maria@ejemplo.com"
                      className="w-full bg-white border border-[#174B3F]/20 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#174B3F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                    Teléfono / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      required
                      inputMode="tel"
                      pattern={PHONE_REGEX.source}
                      title="Ej. +57 300 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+57 300 123 4567"
                      className="w-full bg-white border border-[#174B3F]/20 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#174B3F]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                    N° Viajeros
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={formData.travelers}
                      onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) || 1 })}
                      className="w-full bg-white border border-[#174B3F]/20 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#174B3F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                    Fecha Tentativa
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white border border-[#174B3F]/20 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#174B3F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                    Origen
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={formData.departureCity}
                      onChange={(e) => setFormData({ ...formData, departureCity: e.target.value })}
                      placeholder="Ej. Bogotá / Tunja"
                      className="w-full bg-white border border-[#174B3F]/20 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-[#174B3F]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#174B3F] mb-1 uppercase tracking-wider">
                  Observaciones o Requerimientos Especiales
                </label>
                <textarea
                  rows={2}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Ej. Viajo con adultos mayores, dieta vegetariana, preferencia de habitaciones..."
                  className="w-full bg-white border border-[#174B3F]/20 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#174B3F]"
                ></textarea>
              </div>
            </div>

            <div className="bg-[#ebefeb] p-3 rounded-lg border border-[#174B3F]/10 flex items-center justify-between text-xs text-[#3e4944]">
              <span>RNT 50249 • Boyacá in The World</span>
              <span className="text-emerald-700 font-bold">PocketBase SDK Auto-Sync</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#006951] hover:bg-[#174B3F] text-white py-3 rounded-full font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>Guardando en PocketBase...</>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Enviar Solicitud a PocketBase
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};


export default PocketBaseBookingModal;
