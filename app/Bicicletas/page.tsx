'use client';

import React from 'react';
import { ProductCard } from '../Components/cards/ProductCard';

const BicicletasPage = () => {
  
  // Base de datos de bicicletas (Trek & Specialized)
  const bikes = [
    // --- TREK ---
    {
      id: 'trek-procaliber-9-6',
      name: 'Trek Procaliber 9.6',
      price: 69000,
      brand: 'Trek',
      category: 'XC / Rígida',
      imageUrl: '/Image/bicicletas/bicicleta1.webp',
    },
    {
      id: 'trek-fuel-ex-9-7',
      name: 'Trek Fuel EX 9.7',
      price: 99000,
      brand: 'Trek',
      category: 'Trail / All-Mountain',
      imageUrl: '/Image/bicicletas/bicicleta2.png',
    },
    {
      id: 'trek-top-fuel-8',
      name: 'Trek Top Fuel 8',
      price: 72500,
      brand: 'Trek',
      category: 'Downcountry',
      imageUrl: '/Image/bicicletas/bicicleta3.png',
    },
    {
      id: 'trek-supercaliber-sl-9-7',
      name: 'Trek Supercaliber SL',
      price: 105000,
      brand: 'Trek',
      category: 'XC Race / IsoStrut',
      imageUrl: '/Image/bicicletas/bicicleta4.webp',
    },
    // --- SPECIALIZED ---
    {
      id: 'spec-chisel-comp',
      name: 'Specialized Chisel Comp',
      price: 73000,
      brand: 'Specialized',
      category: 'XC / D\'Aluisio',
      imageUrl: '/Image/bicicletas/bicicleta5.webp',
    },
    {
      id: 'spec-epic-8',
      name: 'Specialized Epic 8 Comp',
      price: 102500,
      brand: 'Specialized',
      category: 'XC World Cup',
      imageUrl: '/Image/bicicletas/bicicleta6.jpg',
    },
    {
      id: 'spec-stumpjumper-15',
      name: 'Stumpjumper 15 Comp',
      price: 102000,
      brand: 'Specialized',
      category: 'Trail / GENIE',
      imageUrl: '/Image/bicicletas/bicicleta7.jpg',
    },
    {
      id: 'spec-status-160',
      name: 'Specialized Status 160',
      price: 67500,
      brand: 'Specialized',
      category: 'Enduro / Mullet',
      imageUrl: '/Image/bicicletas/bicicleta10.webp',
    },
  ];

  const handleAddToCart = (id: string) => {
    console.log(`Bicicleta ${id} agregada al interés de compra`);
    // Lógica para abrir modal de contacto o carrito
  };

  return (
    // CAMBIO: Fondo unificado #0f172a para seamless transition
    <div className="min-h-screen w-full bg-[#0f172a] px-4 py-24 text-white md:px-8 relative overflow-hidden font-sans">
      
      {/* Decoración de Fondo (Mancha de luz naranja sutil) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        
        {/* --- HERO SECTION --- */}
        <div className="mb-20 text-center space-y-6">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm">
             <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                Catálogo 2025
             </span>
          </div>

          <h1 className="mt-6 text-5xl font-black uppercase italic tracking-tighter md:text-7xl">
            Máquinas de <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-red-600">Velocidad</span>
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 leading-relaxed">
            Explora la selección definitiva de <strong className="text-white">Trek</strong> y <strong className="text-white">Specialized</strong>. 
            Desde la explosividad del XC hasta la adrenalina pura del Enduro.
          </p>
        </div>

        {/* --- GRID DE BICICLETAS --- */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center">
          {bikes.map((bike) => (
            <ProductCard
              key={bike.id}
              id={bike.id}
              name={bike.name}
              price={bike.price}
              category={bike.category}
              imageUrl={bike.imageUrl}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* --- SECTION DIVIDER / CALL TO ACTION --- */}
        <div className="mt-24 border-t border-gray-800 pt-12 text-center">
          <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-4">
            ¿No encuentras tu talla?
          </p>
          <button className="group relative inline-flex items-center justify-center text-lg font-bold text-white transition-colors hover:text-orange-400">
            <span className="border-b-2 border-orange-500 pb-1 transition-all group-hover:border-orange-400">
              Contactar a un Asesor Especializado
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BicicletasPage;