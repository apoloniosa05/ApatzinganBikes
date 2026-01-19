"use client"; // Necesario para hooks de interacción y navegación

import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Fragment } from 'react'
import { usePathname } from 'next/navigation' // Hook para saber en qué página estamos
import Link from 'next/link' // Usar Link de Next.js es mejor que <a> para la velocidad

const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Componentes', href: '/Componentes' },
  { name: 'Bicicletas', href: '/Bicicletas' },
  { name: 'Servicios', href: '/Servicios' },
  { name: 'Accesorios', href: '/Accesorios' },
  { name: 'Contacto', href: '/Contacto' },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function NavBar() {
  const pathname = usePathname(); // Obtenemos la ruta actual (ej: /Bicicletas)

  return (
    <Disclosure as="nav" className="fixed top-0 z-50 w-full bg-slate-900/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          
          {/* Botón Menú Móvil */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500 transition-colors">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Abrir menú principal</span>
              {/* Usamos las clases canónicas corregidas */}
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>

          {/* Logo y Navegación Desktop */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <Link href="/">
                <img
                  alt="Apatzingán Bikes"
                  src="/Image/logo.png"
                  className="h-10 w-auto transition-transform duration-300 hover:scale-110 cursor-pointer drop-shadow-lg"
                />
              </Link>
            </div>
            
            {/* Links de Escritorio */}
            <div className="hidden sm:ml-8 sm:block">
              <div className="flex space-x-1">
                {navigation.map((item) => {
                  // Verificamos si es la página actual
                  const isCurrent = pathname === item.href;
                  
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={classNames(
                        isCurrent 
                          ? 'bg-linear-to-r from-orange-600 to-orange-500 text-white shadow-lg shadow-orange-500/25 ring-1 ring-orange-400/50' 
                          : 'text-gray-300 hover:bg-white/10 hover:text-white hover:shadow-md',
                        'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-out transform hover:-translate-y-0.5'
                      )}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sección Derecha: Notificaciones y Perfil */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <button
              type="button"
              className="relative rounded-full bg-transparent p-1 text-gray-400 hover:text-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
            >
              <span className="absolute -inset-1.5" />
              <span className="sr-only">Ver notificaciones</span>
              <BellIcon aria-hidden="true" className="size-6" />
              {/* Pequeño punto de notificación */}
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-orange-500 ring-2 ring-gray-900 animate-pulse" />
            </button>

            {/* Dropdown de Perfil */}
            <Menu as="div" className="relative ml-3">
              <div>
                <MenuButton className="relative flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-800 shadow-lg shadow-black/50">
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">Abrir menú de usuario</span>
                  <img
                    alt="Usuario"
                    src="/Image/polo.png"
                    className="size-9 rounded-full object-cover border-2 border-transparent hover:border-orange-500 transition-colors"
                  />
                </MenuButton>
              </div>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="transform opacity-0 scale-95 translate-y-2"
                enterTo="transform opacity-100 scale-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="transform opacity-100 scale-100 translate-y-0"
                leaveTo="transform opacity-0 scale-95 translate-y-2"
              >
                <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-xl bg-slate-800 py-1 shadow-2xl ring-1 ring-black/5 focus:outline-none border border-slate-700/50 backdrop-blur-sm">
                  <div className="px-1 py-1">
                    {['Tu Perfil', 'Configuración', 'Cerrar Sesión'].map((item) => (
                      <MenuItem key={item}>
                        {({ active }) => (
                          <a
                            href="#"
                            className={classNames(
                              active ? 'bg-orange-500/10 text-orange-400' : 'text-gray-200',
                              'block rounded-lg px-4 py-2 text-sm transition-colors duration-150'
                            )}
                          >
                            {item}
                          </a>
                        )}
                      </MenuItem>
                    ))}
                  </div>
                </MenuItems>
              </Transition>
            </Menu>
          </div>
        </div>
      </div>

      {/* Menú Móvil (Panel Desplegable) */}
      <DisclosurePanel className="sm:hidden bg-slate-900/95 backdrop-blur-xl border-b border-white/5 shadow-2xl">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => {
             const isCurrent = pathname === item.href;
             return (
              <DisclosureButton
                key={item.name}
                as={Link} // Usamos Link aquí también
                href={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={classNames(
                  isCurrent 
                    ? 'bg-orange-600/20 text-orange-400 border-l-4 border-orange-500' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent',
                  'block px-3 py-3 text-base font-medium transition-all duration-200'
                )}
              >
                {item.name}
              </DisclosureButton>
             )
          })}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}