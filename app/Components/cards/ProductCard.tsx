'use client';

import Image from 'next/image';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category?: string;
  onAddToCart?: (id: string) => void;
}

export const ProductCard = ({ 
  id, 
  name, 
  price, 
  imageUrl, 
  category = "Cycling", 
  onAddToCart 
}: ProductCardProps) => {

  // Formateador de moneda para lucir profesional
  const formattedPrice = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl bg-neutral-900 shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20">
      
      {/* --- Capa de Imagen --- */}
      <div className="relative h-80 w-full overflow-hidden">
        {/* Badge de Categoría */}
        <span className="absolute left-4 top-4 z-20 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition-colors group-hover:bg-cyan-500 group-hover:text-black">
          {category}
        </span>

        {/* Imagen con efecto Zoom al hover */}
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Gradiente oscuro para legibilidad del texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
      </div>

      {/* --- Contenido --- */}
      <div className="absolute bottom-0 w-full p-6 transition-all duration-300">
        
        {/* Título y Precio */}
        <div className="translate-y-4 transform transition-transform duration-300 group-hover:translate-y-0">
          <h3 className="mb-1 text-2xl font-black uppercase italic leading-tight text-white antialiased">
            {name}
          </h3>
          <p className="text-xl font-medium text-cyan-400">
            {formattedPrice}
          </p>
        </div>

        {/* Botón de Compra (Aparece/Se expande al hover) */}
        <div className="mt-4 grid grid-rows-[0fr] opacity-0 transition-all duration-500 group-hover:grid-rows-[1fr] group-hover:opacity-100">
          <div className="overflow-hidden">
            <button
              onClick={() => onAddToCart && onAddToCart(id)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-cyan-400"
            >
              <span>Agregar al Carrito</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={2} 
                stroke="currentColor" 
                className="h-4 w-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};