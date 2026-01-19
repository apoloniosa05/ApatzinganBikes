'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Twitter } from 'lucide-react';

const ContactoPage = () => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría tu lógica de envío
    alert('Mensaje enviado correctamente. Nos pondremos en contacto pronto.');
  };

  return (
    <div className="min-h-screen w-full bg-[#0f172a] px-4 py-24 text-white md:px-8 relative overflow-hidden font-sans">
      
      {/* --- DECORACIÓN DE FONDO --- */}
      {/* Luz naranja en la esquina superior izquierda */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      {/* Luz azul muy sutil abajo derecha */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="mb-20 text-center space-y-6">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm">
             <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                Atención al Cliente
             </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-none">
            Hablemos de <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-red-600">Ciclismo</span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-gray-400 font-light">
            ¿Tienes dudas sobre un componente? ¿Quieres agendar una cita en el taller? 
            Estamos aquí para ayudarte a rodar mejor.
          </p>
        </div>

        {/* --- LAYOUT PRINCIPAL (GRID) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* COLUMNA IZQUIERDA: INFORMACIÓN DE CONTACTO (HOVERS GRANDES) */}
          <div className="space-y-6">
            
            {/* Card 1: Ubicación */}
            <ContactCard 
              icon={<MapPin className="w-8 h-8" />}
              title="Visítanos"
              content="Av. Constitución de 1814, Centro, Apatzingán, Mich."
              subContent="Estacionamiento disponible para bicicletas."
            />

            {/* Card 2: Contacto Directo */}
            <ContactCard 
              icon={<Phone className="w-8 h-8" />}
              title="Llámanos"
              content="(453) 123-4567"
              subContent="Soporte técnico y Ventas."
              actionLink="tel:+524531234567"
            />

            {/* Card 3: Email */}
            <ContactCard 
              icon={<Mail className="w-8 h-8" />}
              title="Escríbenos"
              content="info@apatzinganbikes.com"
              subContent="Respondemos en menos de 24 horas."
              actionLink="mailto:info@apatzinganbikes.com"
            />

            {/* Card 4: Horario */}
            <ContactCard 
              icon={<Clock className="w-8 h-8" />}
              title="Horario de Atención"
              content="Lun - Sáb: 9:00 AM - 8:00 PM"
              subContent="Domingos: Cerrado (Salimos a rodar)."
            />

            {/* Redes Sociales */}
            <div className="pt-8 flex gap-4">
              <SocialButton icon={<Facebook />} />
              <SocialButton icon={<Instagram />} />
              <SocialButton icon={<Twitter />} />
            </div>

          </div>

          {/* COLUMNA DERECHA: FORMULARIO */}
          <div className="relative rounded-3xl bg-[#1e293b] border border-gray-800 p-8 md:p-12 shadow-2xl">
            {/* Borde brillante sutil */}
            <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none"></div>
            
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
              Envíanos un Mensaje
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Nombre</label>
                  <input 
                    type="text" 
                    placeholder="Tu nombre"
                    className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Teléfono</label>
                  <input 
                    type="tel" 
                    placeholder="(453) ..."
                    className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Correo Electrónico</label>
                <input 
                  type="email" 
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Asunto</label>
                <select className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all appearance-none cursor-pointer">
                  <option>Información General</option>
                  <option>Cita de Servicio Técnico</option>
                  <option>Cotización de Bicicleta</option>
                  <option>Garantías</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Mensaje</label>
                <textarea 
                  rows={4}
                  placeholder="¿En qué podemos ayudarte hoy?"
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(234,88,12,0.39)] hover:shadow-[0_6px_20px_rgba(234,88,12,0.23)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Enviar Mensaje
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

            </form>
          </div>

        </div>
        
        {/* --- MAPA GRANDE AL PIE (OPCIONAL) --- */}
        <div className="mt-20 w-full h-80 rounded-3xl overflow-hidden border border-gray-800 grayscale hover:grayscale-0 transition-all duration-700">
           {/* Placeholder de Mapa: En producción usarías un <iframe> de Google Maps */}
           <div className="w-full h-full bg-[#1e293b] flex items-center justify-center relative">
              <MapPin className="text-orange-600 w-12 h-12 absolute z-10 animate-bounce" />
              <img 
                src="https://wallpapercat.com/w/full/9/6/7/1926049-2048x1310-desktop-hd-cycling-mountain-bike-background-image.jpg" 
                alt="Mapa Ubicación" 
                className="w-full h-full object-cover opacity-30"
              />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm backdrop-blur-md">
                 Ver en Google Maps
              </span>
           </div>
        </div>

      </div>
    </div>
  );
};

// --- COMPONENTES AUXILIARES PARA LIMPIEZA DEL CÓDIGO ---

// 1. Tarjeta de Contacto (El "Hover Grande")
const ContactCard = ({ icon, title, content, subContent, actionLink }: any) => {
  const Wrapper = actionLink ? 'a' : 'div';
  return (
    <Wrapper 
      href={actionLink}
      className={`
        group flex items-center gap-6 p-6 rounded-2xl border border-gray-800 bg-[#1e293b]/50 backdrop-blur-sm
        hover:bg-[#1e293b] hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(234,88,12,0.1)] hover:-translate-y-1
        transition-all duration-300 cursor-pointer w-full
      `}
    >
      <div className="shrink-0 w-16 h-16 rounded-full bg-[#0f172a] flex items-center justify-center text-gray-400 group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300 border border-gray-800 group-hover:border-orange-500/30">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 group-hover:text-orange-400 transition-colors mb-1">
          {title}
        </h3>
        <p className="text-xl md:text-2xl font-bold text-white leading-tight group-hover:text-white/90">
          {content}
        </p>
        {subContent && (
          <p className="text-sm text-gray-400 mt-1 font-light group-hover:text-gray-300">
            {subContent}
          </p>
        )}
      </div>
    </Wrapper>
  )
}

// 2. Botón Social
const SocialButton = ({ icon }: any) => (
  <a href="#" className="w-12 h-12 rounded-full bg-[#1e293b] border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all hover:-translate-y-1">
    {icon}
  </a>
)

export default ContactoPage;