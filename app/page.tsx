"use client"
import { useRouter } from 'next/navigation';
import { Wrench, ShoppingBag, MapPin, ChevronRight } from 'lucide-react';

const Home = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#0f172a] text-white">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-screen flex items-center justify-center text-center px-4 overflow-hidden">
        
        {/* Imagen de Fondo con Efecto Parallax simulado y Overlay degradado */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://wallpapers.com/images/hd/leogang-downhill-4k-mountain-bike-track-luel5gej0olnx6ik.jpg')", // Cambié a una imagen más "Dark/Moody" que combina mejor con naranja
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Gradiente oscuro: Transparente arriba -> Oscuro sólido abajo para unir con la siguiente sección */}
          <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-[#0f172a]"></div>
        </div>

        {/* Contenido Hero */}
        <div className="relative z-10 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 backdrop-blur-sm">
             <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
             <span className="text-orange-400 font-bold text-xs md:text-sm tracking-widest uppercase">
               Tienda de MTB, componentes y accesorios.
             </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight">
            Apatzingán <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-orange-600">Bikes</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Pasión, tecnología y adrenalina. El equipamiento y servicio técnico que tu rodada merece, en el corazon de Apatzingán.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center mt-10">
            <button 
              onClick={() => router.push('/Bicicletas')}
              className="group relative px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)] transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Ver Catálogo
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => router.push('/Servicios')}
              className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-gray-900 font-bold rounded-full transition-all duration-300 hover:scale-105"
            >
              Agendar Servicio
            </button>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN PANELES INTERACTIVOS --- */}
      {/* Fondo oscuro continuo para mantener la estética Dark */}
      <section className="py-24 px-6 bg-[#0f172a] relative overflow-hidden">
        
        {/* Elemento decorativo de fondo (mancha naranja sutil) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Por que elegirnos a  <span className="text-orange-500">nosotros</span>?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Creamos experiencias sobre ruedas. Calidad garantizada desde el primer pedalazo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Servicio Técnico */}
            <FeatureCard 
              icon={<Wrench className="w-8 h-8" />}
              title="Servicio Técnico Pro"
              description="Mantenimiento especializado, ajustes de precisión y reparación con herramientas de última generación."
              onClick={() => router.push("/Servicios")}
            />

            {/* Card 2: Accesorios */}
            <FeatureCard 
              icon={<ShoppingBag className="w-8 h-8" />}
              title="Bikes & Gear"
              description="Distribuidor oficial de las mejores marcas. Encuentra la bicicleta perfecta y los accesorios para potenciarte."
              onClick={() => router.push("/Accesorios")}
              highlighted={true} // Esta carta será un poco diferente
            />

            {/* Card 3: Ubicación */}
            <FeatureCard 
              icon={<MapPin className="w-8 h-8" />}
              title="Local en Apatzingán"
              description="Ubicados estratégicamente para brindarte atención rápida y personalizada cuando más lo necesitas."
              onClick={() => router.push("/Contacto")}
            />

          </div>
        </div>
      </section>
    </div>
  )
}

// --- SUBCOMPONENTE PARA LAS TARJETAS (Mejora la legibilidad y reutilización) ---
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  highlighted?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, onClick, highlighted = false }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        group relative p-8 rounded-3xl cursor-pointer transition-all duration-300 ease-out
        border flex flex-col items-center text-center h-full
        ${highlighted 
          ? 'bg-linear-to-br from-gray-800 to-gray-900 border-orange-500/50 hover:border-orange-400 shadow-[0_0_30px_rgba(234,88,12,0.15)]' 
          : 'bg-[#1e293b] border-gray-700 hover:border-gray-500 hover:bg-[#253045]'
        }
        hover:-translate-y-2 hover:shadow-2xl
        active:scale-[0.98] active:translate-y-0
      `}
    >
      {/* Icon Container con efecto Glow */}
      <div className={`
        w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500
        ${highlighted
          ? 'bg-orange-500 text-white rotate-3 group-hover:rotate-6'
          : 'bg-gray-700/50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white'
        }
      `}>
        {icon}
      </div>

      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-orange-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
        {description}
      </p>

      {/* Indicador visual de acción */}
      <div className="mt-auto pt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
        <span className="text-sm font-bold text-orange-500 flex items-center gap-1 uppercase tracking-wider">
          Explorar <ChevronRight size={16} />
        </span>
      </div>
    </div>
  );
};

export default Home;