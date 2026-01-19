import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#111827] text-gray-900 dark:text-white border-t border-gray-200 dark:border-gray-800 font-sans">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Main Footer Content: 3 Column Layout (Info - Logo - Info) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
          
          {/* Left Column: Navigation Links */}
          <div className="flex-1 w-full md:w-auto text-center md:text-left order-2 md:order-1">
            <h3 className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-4">
              Secciones
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
              {['Inicio', 'Bicicletas', 'Componentes', 'Servicios', 'Accesorios', 'Contacto'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-orange-500 transition-colors flex items-center justify-center md:justify-start gap-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Column: Prominent Logo MODIFICADO */}
          <div className="order-1 md:order-2 flex flex-col items-center">
             <div className="relative z-10">
                {/* CAMBIOS REALIZADOS:
                  1. Eliminados los contenedores con bordes y background.
                  2. object-contain: Para que se vea el logo entero.
                  3. drop-shadow-2xl: Sombra limpia a la silueta.
                  4. transition-all duration-300: Suavidad general.
                  5. hover:scale-110: Efecto al pasar el mouse.
                  6. active:scale-90 active:rotate-2: Efecto dinámico de "presión" al hacer click.
                */}
                <img 
                  src="/Image/logo_HD.png" 
                  alt="Apatzingán Bikes Logo" 
                  className="
                    w-32 h-32 md:w-48 md:h-48 
                    object-contain 
                    drop-shadow-2xl 
                    cursor-pointer
                    transition-all duration-300 ease-in-out
                    hover:scale-110 hover:drop-shadow-[0_10px_10px_rgba(249,115,22,0.4)]
                    active:scale-90 active:rotate-3 active:duration-100
                  "
                />
             </div>
             <div className="mt-4 text-center">
                <span className="self-center whitespace-nowrap text-2xl font-bold dark:text-white tracking-tight">
                  Apatzingán <span className="text-orange-500">Bikes</span>
                </span>
             </div>
          </div>

          {/* Right Column: Contact & Socials */}
          <div className="flex-1 w-full md:w-auto text-center md:text-right order-3">
            <h3 className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-4">
              Contacto y Redes
            </h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6 font-medium flex flex-col items-center md:items-end">
               <p className="flex items-center gap-2">
                 <span className="md:hidden"><MapPin size={14}/></span>
                 Av. Constitución de 1814, Centro
                 <span className="hidden md:block"><MapPin size={14} className="text-orange-500"/></span>
               </p>
               <p className="flex items-center gap-2">
                 <span className="md:hidden"><Phone size={14}/></span>
                 (453) 123-4567
                 <span className="hidden md:block"><Phone size={14} className="text-orange-500"/></span>
               </p>
               <p className="flex items-center gap-2">
                 <span className="md:hidden"><Mail size={14}/></span>
                 info@apatzinganbikes.com
                 <span className="hidden md:block"><Mail size={14} className="text-orange-500"/></span>
               </p>
            </div>
            
            <div className="flex justify-center md:justify-end space-x-4">
               <SocialLink href="https://facebook.com" icon={<Facebook size={18} />} label="Facebook" />
               <SocialLink href="https://instagram.com" icon={<Instagram size={18} />} label="Instagram" />
               <SocialLink href="https://twitter.com" icon={<Twitter size={18} />} label="Twitter" />
            </div>
          </div>
        </div>

        <hr className="my-8 border-gray-200 dark:border-gray-800" />

        {/* Bottom Section: Copyright & Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="mb-4 sm:mb-0 text-center sm:text-left">
            © {currentYear} Apatzingán Bikes. Todos los derechos reservados.
          </span>
          <div className="flex space-x-6">
             <a href="#" className="hover:text-orange-500 transition-colors">Política de Privacidad</a>
             <a href="#" className="hover:text-orange-500 transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper component for social links
const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <a
    href={href}
    className="text-gray-400 hover:text-white hover:bg-orange-600 transition-all p-2 rounded-full bg-gray-100 dark:bg-gray-800"
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
  >
    {icon}
  </a>
);

export default Footer;