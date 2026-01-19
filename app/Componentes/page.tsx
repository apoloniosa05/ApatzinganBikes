'use client';

import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react'; 

// NOTA: Si prefieres mantener tu archivo separado, copia el código de "ProductCard" 
// que está al final de este archivo y pégalo en '../Components/cards/ProductCard'.
// Por ahora, lo he incluido aquí para que la visualización sea inmediata y perfecta.

const ComponentesPage = () => {
  // 1. Base de datos de productos (Misma data, solo diseño actualizado)
  const products = [
    {
      id: 'sram-gx-axs-kit',
      name: 'Kit SRAM GX Eagle AXS',
      price: 15500,
      category: 'Transmisión AXS',
      imageUrl: '/Image/componentes/componente1.jpg', 
    },
    {
      id: 'rs-lyrik-ult',
      name: 'RockShox Lyrik Ultimate 160mm',
      price: 23000,
      category: 'Suspensión Enduro',
      imageUrl: '/Image/componentes/componente2.jpg',
    },
    {
      id: 'sram-code-rsc',
      name: 'Frenos SRAM Code RSC (Par)',
      price: 9800,
      category: 'Frenos 4 Pistones',
      imageUrl: '/Image/componentes/componente3.webp',
    },
    {
      id: 'rs-reverb-axs',
      name: 'RockShox Reverb AXS',
      price: 16250,
      category: 'Tija Inalámbrica',
      imageUrl: '/Image/componentes/componente4.webp',
    },
    {
      id: 'sram-gx-cassette',
      name: 'Cassette SRAM GX Eagle 10-52T',
      price: 6300,
      category: 'Transmisión',
      imageUrl: '/Image/componentes/componente5.jpg',
    },
    {
      id: 'sram-xx1-chain',
      name: 'Cadena SRAM XX1 Eagle Rainbow',
      price: 2250,
      category: 'Cadena Premium',
      imageUrl: '/Image/componentes/componente6.jpg',
    },
    {
      id: 'sram-pod-controller',
      name: 'Mando SRAM AXS Pod',
      price: 3700,
      category: 'Controles',
      imageUrl: '/Image/componentes/componente7.jpg',
    },
    {
      id: 'sram-hs2-rotor',
      name: 'Disco SRAM HS2 200mm',
      price: 1450,
      category: 'Frenos',
      imageUrl: '/Image/componentes/componente8.webp',
    },
    {
      id: 'rs-sid-sl',
      name: 'RockShox SID SL Ultimate',
      price: 22650,
      category: 'Suspensión XC',
      imageUrl: '/Image/componentes/componente9.jpg',
    },
    {
      id: 'sram-gx-crank',
      name: 'Bielas SRAM GX Eagle DUB',
      price: 3600,
      category: 'Transmisión',
      imageUrl: '/Image/componentes/componente10.webp',
    },
  ];

  // 2. Lógica de interacción
  const handleAddToCart = (id: string) => {
    alert(`Producto agregado: ${id}`);
  };

  return (
    // CAMBIO: Fondo #0f172a para coincidir con Home y Navbar
    <div className="min-h-screen w-full bg-[#0f172a] px-4 py-24 md:px-8 relative overflow-hidden font-sans">
      
      {/* Efecto de fondo (Glow Naranja) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Encabezado de la Sección */}
        <header className="mb-16 text-center space-y-4">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm mb-2">
             <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Componentes Premium
             </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight italic">
            SRAM & RockShox <span className="block md:inline text-transparent bg-clip-text bg-bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))]-to-r from-orange-400 to-red-500">Ecosystem</span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-gray-400 text-lg font-light">
            Eleva tu nivel. La tecnología inalámbrica AXS y la ingeniería de precisión que definen el ciclismo moderno.
          </p>
        </header>

        {/* Grid de Productos */}
        <div className="grid grid-cols-1 gap-8 justify-items-center sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              imageUrl={product.imageUrl}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTE PRODUCT CARD (Estilizado para Dark Mode + Orange) ---
// Puedes mover esto a su propio archivo luego.

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  onAddToCart: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, category, imageUrl, onAddToCart }) => {
  return (
    <div className="group relative w-full max-w-sm flex flex-col rounded-2xl bg-[#1e293b] border border-gray-800 transition-all duration-300 hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] hover:-translate-y-2 overflow-hidden">
      
      {/* Etiqueta de Categoría Flotante */}
      <div className="absolute top-3 left-3 z-20">
        <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md rounded-full border border-white/10">
          {category}
        </span>
      </div>

      {/* Contenedor de Imagen */}
      <div className="relative w-full h-64 bg-linear-to-b from-gray-800 to-[#1e293b] p-6 flex items-center justify-center overflow-hidden">
        {/* Círculo decorativo detrás de la bici */}
        <div className="absolute w-40 h-40 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all duration-500"></div>
        
        <img 
          src={imageUrl} 
          alt={name}
          className="relative w-full h-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
        />
      </div>

      {/* Información del Producto */}
      <div className="flex flex-col grow p-5">
        <h3 className="text-lg font-bold text-white leading-tight mb-2 line-clamp-2 group-hover:text-orange-400 transition-colors">
          {name}
        </h3>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-700">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-semibold">Precio</span>
            <span className="text-xl font-bold text-white">
              ${price.toLocaleString('es-MX')}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(id)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-600 text-white hover:bg-orange-500 active:scale-90 transition-all shadow-lg shadow-orange-600/20 group-hover:shadow-orange-600/40"
            aria-label="Agregar al carrito"
          >
            <Plus size={20} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComponentesPage;