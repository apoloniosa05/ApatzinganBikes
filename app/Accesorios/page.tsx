'use client';

import React from 'react';
import { ProductCard } from '../Components/cards/ProductCard';

const AccesoriosPage = () => {
  
  // Base de datos de Accesorios y Equipamiento
  const accessories = [
    // --- SEGURIDAD Y VESTIMENTA ---
    {
      id: 'fox-speedframe-pro',
      name: 'Fox Speedframe Pro',
      price: 3800,
      category: 'Casco / MIPS',
      imageUrl: '/Image/accesorios/accesorio1.webp', 
    },
    {
      id: 'oakley-sutro',
      name: 'Oakley Sutro Prizm',
      price: 3600,
      category: 'Óptica / Prizm',
      imageUrl: '/Image/accesorios/accesorio2.webp',
    },
    {
      id: 'fox-enduro-sleeve',
      name: 'Rodilleras Fox Enduro',
      price: 1750,
      category: 'Protección Lite',
      imageUrl: '/Image/accesorios/accesorio3.webp',
    },
    // --- PUNTOS DE CONTACTO ---
    {
      id: 'cb-candy-7',
      name: 'Crankbrothers Candy 7',
      price: 3700,
      category: 'Pedales',
      imageUrl: '/Image/accesorios/accesorio4.jpg',
    },
    {
      id: 'esi-grips-chunky',
      name: 'Puños ESI Grips Chunky',
      price: 550,
      category: 'Puños Silicona',
      imageUrl: '/Image/accesorios/accesorio5.jpg', 
    },
    // --- TECNOLOGÍA ---
    {
      id: 'garmin-edge-540',
      name: 'Garmin Edge 540',
      price: 7900,
      category: 'GPS / Data',
      imageUrl: '/Image/accesorios/accesorio6.jpg',
    },
    {
      id: 'bontrager-flare-rt',
      name: 'Luz Bontrager Flare RT',
      price: 1300,
      category: 'Seguridad Vial',
      imageUrl: '/Image/accesorios/accesorio7.webp',
    },
    // --- MANTENIMIENTO Y CARGA ---
    {
      id: 'cb-m19-tool',
      name: 'Multiherramienta M19',
      price: 750,
      category: 'Herramientas',
      imageUrl: '/Image/accesorios/accesorio8.webp',
    },
    {
      id: 'evoc-hip-pack',
      name: 'Evoc Hip Pack Pro 3L',
      price: 3100,
      category: 'Hidratación',
      imageUrl: '/Image/accesorios/accesorio9.jpg',
    },
    {
      id: 'muc-off-plug',
      name: 'Muc-Off Stealth Plug',
      price: 1000,
      category: 'Tubeless Repair',
      imageUrl: '/Image/accesorios/accesorio10.jpg',
    },
  ];

  const handleAddToCart = (id: string) => {
    // Lógica futura para carrito
    console.log(`Accesorio ${id} añadido.`);
  };

  return (
    // CAMBIO: Fondo #0f172a, padding ajustado para navbar fija
    <div className="min-h-screen w-full bg-[#0f172a] px-4 py-24 text-white md:px-8 relative overflow-hidden font-sans">
      
      {/* Elemento decorativo de fondo (mancha sutil en la esquina opuesta) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        
        {/* --- HEADER VISUAL (BANNER) --- */}
        <div className="relative mb-20 overflow-hidden rounded-3xl bg-[#1e293b] border border-gray-800 px-6 py-16 text-center shadow-2xl md:px-20 group transition-all hover:border-gray-700">
          
          {/* Gradiente de fondo naranja sutil */}
          <div className="absolute top-0 right-0 h-full w-full bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-orange-600/20 via-[#1e293b] to-transparent opacity-60"></div>
          
          <div className="relative z-10">
            {/* Badge Estilizada */}
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm">
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
                Equipamiento & Upgrades
              </h2>
            </div>
            
            <h1 className="text-4xl font-black uppercase italic leading-none tracking-tighter text-white md:text-6xl">
              Detalles que <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-red-600">marcan la diferencia</span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-gray-400">
              Desde la seguridad del casco hasta la precisión de tus datos. 
              Selección curada para el ciclista que exige lo mejor.
            </p>
          </div>
        </div>

        {/* --- GRID DE ACCESORIOS --- */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 justify-items-center">
          {accessories.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              category={item.category}
              imageUrl={item.imageUrl}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default AccesoriosPage;