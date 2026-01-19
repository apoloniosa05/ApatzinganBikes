'use client';

import React from 'react';
import { ProductCard } from '../Components/cards/ProductCard';
import { Wrench, Clock, ShieldCheck } from 'lucide-react'; // Importamos iconos para darle un toque más PRO

const ServiciosPage = () => {
  
  // Base de datos de Servicios
  const servicios = [
    {
      id: 'srv-full-tune-up',
      name: 'Overhaul Premium "The Spa"',
      price: 1800, 
      category: 'Mantenimiento General',
      imageUrl: '/Image/servicios/servicio1.webp', 
    },
    {
      id: 'srv-suspension',
      name: 'Servicio Suspensiones (Fork & Shock)',
      price: 1450, 
      category: 'Servicio Autorizado',
      imageUrl: '/Image/servicios/servicio2.jpg',
    },
    {
      id: 'srv-axs-setup',
      name: 'Instalación & Configuración AXS',
      price: 850,
      category: 'Diagnóstico Digital',
      imageUrl: '/Image/servicios/servicio3.jpg',
    },
    {
      id: 'srv-tubeless',
      name: 'Conversión Tubeless & Ruedas',
      price: 450, 
      category: 'Llantas / Sellador',
      imageUrl: '/Image/servicios/servicio4.jpg',
    },
  ];

  const handleBooking = (id: string) => {
    // Aquí podrías redirigir a WhatsApp o a un calendario tipo Calendly
    console.log(`Cita solicitada para el servicio: ${id}`);
  };

  return (
    // CAMBIO: Fondo #0f172a y padding ajustado
    <div className="min-h-screen w-full bg-[#0f172a] px-4 py-24 text-white md:px-8 relative overflow-hidden font-sans">
      
      {/* Decoración de Fondo (Mancha de grasa/mecánica sutil) */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[80px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        
        {/* --- HEADER: SERVICE CENTER --- */}
        <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* Columna Izquierda: Títulos */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-orange-500/10 border border-orange-500/20">
              <Wrench size={14} className="text-orange-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                Tech Center & Workshop
              </span>
            </div>
            
            <h1 className="text-5xl font-black uppercase italic tracking-tighter text-white lg:text-7xl leading-none">
              Mecánica de <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-red-600">
                Precisión
              </span>
            </h1>
            
            <p className="mt-6 max-w-lg text-lg text-gray-400 font-light leading-relaxed">
              Tus componentes SRAM AXS y suspensiones RockShox merecen manos expertas. 
              Utilizamos herramientas de parque oficial, torquímetros digitales y lubricantes cerámicos.
            </p>
          </div>
          
          {/* Columna Derecha: Stats / Info */}
          <div className="flex flex-col justify-center gap-8 border-l-2 border-gray-800 pl-8 lg:pl-16">
            <div className="group">
              <div className="flex items-center gap-3 mb-1">
                <ShieldCheck className="text-gray-600 group-hover:text-orange-500 transition-colors" size={24}/>
                <h3 className="text-xl font-bold text-white">Certificados</h3>
              </div>
              <p className="text-sm text-gray-500 pl-9">SRAM Tech & Fox Factory Certified</p>
            </div>
            
            <div className="group">
              <div className="flex items-center gap-3 mb-1">
                <Clock className="text-gray-600 group-hover:text-orange-500 transition-colors" size={24}/>
                <h3 className="text-xl font-bold text-white">Turnaround</h3>
              </div>
              <p className="text-sm text-gray-500 pl-9">Entregas exprés en 24 - 48hrs</p>
            </div>
          </div>
        </div>

        {/* --- GRID DE SERVICIOS --- */}
        {/* Usamos grid para mantener consistencia con las otras páginas */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center">
          {servicios.map((servicio) => (
            <ProductCard
              key={servicio.id}
              id={servicio.id}
              name={servicio.name}
              price={servicio.price}
              category={servicio.category}
              imageUrl={servicio.imageUrl}
              onAddToCart={handleBooking} // Reutilizamos la prop para "Agendar"
            />
          ))}
        </div>

        {/* --- FOOTER DEL TALLER (CTA) --- */}
        <div className="mt-24 rounded-3xl bg-[#1e293b] border border-gray-800 p-10 text-center relative overflow-hidden group">
          {/* Efecto hover en el fondo del CTA */}
          <div className="absolute inset-0 bg-linear-to-r from-orange-600/0 via-orange-600/5 to-orange-600/0 translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold uppercase text-white tracking-tight">¿Tienes una emergencia mecánica?</h3>
            <p className="mt-3 text-gray-400">Ofrecemos servicio express los fines de semana para que no pierdas tu rodada.</p>
            
            <button className="mt-8 rounded-full bg-orange-600 px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-orange-500 hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:-translate-y-1">
              Contactar Taller Ahora
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServiciosPage;