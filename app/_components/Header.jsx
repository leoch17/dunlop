"use client";

import { useState, useEffect, useRef } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const shops = [
  {
    name: "Amazonas",
    href: "/tiendas/amazonas",
    imageSrc: "/images/states/amazonas.png",
  },
  {
    name: "Anzoátegui",
    href: "/tiendas/anzoategui",
    imageSrc: "/images/states/anzoategui.png",
  },
  {
    name: "Apure",
    href: "/tiendas/apure",
    imageSrc: "/images/states/apure.png",
  },
  {
    name: "Aragua",
    href: "/tiendas/aragua",
    imageSrc: "/images/states/aragua.png",
  },
  {
    name: "Barinas",
    href: "/tiendas/barinas",
    imageSrc: "/images/states/barinas.png",
  },
  {
    name: "Bolívar",
    href: "/tiendas/bolivar",
    imageSrc: "/images/states/bolivar.png",
  },
  {
    name: "Carabobo",
    href: "/tiendas/carabobo",
    imageSrc: "/images/states/carabobo.png",
  },
  {
    name: "Cojedes",
    href: "/tiendas/cojedes",
    imageSrc: "/images/states/cojedes.png",
  },
  {
    name: "Delta Amacuro",
    href: "/tiendas/delta-amacuro",
    imageSrc: "/images/states/delta-amacuro.png",
  },
  {
    name: "Distrito Capital",
    href: "/tiendas/caracas",
    imageSrc: "/images/states/caracas.png",
  },
  {
    name: "Falcón",
    href: "/tiendas/falcon",
    imageSrc: "/images/states/falcon.png",
  },
  {
    name: "Guárico",
    href: "/tiendas/guarico",
    imageSrc: "/images/states/guarico.png",
  },
  { name: "Lara", href: "/tiendas/lara", imageSrc: "/images/states/lara.png" },
  {
    name: "Mérida",
    href: "/tiendas/merida",
    imageSrc: "/images/states/merida.png",
  },
  {
    name: "Miranda",
    href: "/tiendas/miranda",
    imageSrc: "/images/states/miranda.png",
  },
  {
    name: "Monagas",
    href: "/tiendas/monagas",
    imageSrc: "/images/states/monagas.png",
  },
  {
    name: "Nueva Esparta",
    href: "/tiendas/nueva-esparta",
    imageSrc: "/images/states/nueva-esparta.png",
  },
  {
    name: "Portuguesa",
    href: "/tiendas/portuguesa",
    imageSrc: "/images/states/portuguesa.png",
  },
  {
    name: "Sucre",
    href: "/tiendas/sucre",
    imageSrc: "/images/states/sucre.png",
  },
  {
    name: "Táchira",
    href: "/tiendas/tachira",
    imageSrc: "/images/states/tachira.png",
  },
  {
    name: "Trujillo",
    href: "/tiendas/trujillo",
    imageSrc: "/images/states/trujillo.png",
  },
  {
    name: "Vargas",
    href: "/tiendas/vargas",
    imageSrc: "/images/states/vargas.png",
  },
  {
    name: "Yaracuy",
    href: "/tiendas/yaracuy",
    imageSrc: "/images/states/yaracuy.png",
  },
  {
    name: "Zulia",
    href: "/shops/zulia/",
    imageSrc: "/images/states/zulia.png",
  },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false); // Nuevo estado para móvil
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShopOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { name: "Inicio", href: "/" },
    { name: "Noticias", href: "/notice" },
    { name: "Productos", href: "/products" },
  ];

  const socialLinks = [
    { Icon: FaInstagram, href: "https://instagram.com/" },
    { Icon: FaXTwitter, href: "https://twitter.com/" },
    { Icon: FaFacebookF, href: "https://facebook.com/" },
    { Icon: FaYoutube, href: "https://youtube.com/" },
  ];

  return (
    <header className="w-full bg-[#FFD700] shadow-md sticky top-0 z-[50]">
      <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5">
            <img
              src="/images/dunlop-header.png"
              alt="Dunlop Logo"
              className="h-7 md:h-9 w-auto object-contain"
            />
          </a>
        </div>

        {/* NAVEGACIÓN DESKTOP */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-black font-extrabold uppercase text-sm hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShopOpen(!shopOpen)}
              className="flex cursor-pointer items-center gap-1 text-black font-extrabold uppercase text-sm hover:text-white transition-colors"
            >
              Tiendas
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${shopOpen ? "rotate-180" : ""}`}
              />
            </button>

            {shopOpen && (
              <div className="absolute top-full left-0 mt-4 w-72 bg-white rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-gray-100 z-[60] overflow-hidden">
                <div className="max-h-[450px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
                  {shops.map((shop) => (
                    <a
                      key={shop.name}
                      href={shop.href}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-all border-b border-gray-50 last:border-0 group"
                    >
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                        <img
                          src={shop.imageSrc}
                          alt={shop.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/40?text=Logo";
                          }}
                        />
                      </div>
                      <span className="text-gray-800 font-bold text-sm uppercase tracking-wide">
                        {shop.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* REDES + HAMBURGUESA */}
        <div className="flex flex-1 justify-end items-center space-x-4">
          <div className="hidden md:flex items-center space-x-3">
            {socialLinks.map(({ Icon, href }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                className="bg-black text-[#FFD700] p-2 rounded-full hover:scale-110 transition-transform"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>

          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 p-2.5 text-black"
            >
              <Bars3Icon className="h-9 w-9" />
            </button>
          </div>
        </div>
      </nav>

      {/* MENÚ MÓVIL */}
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm" />
        <DialogPanel className="fixed inset-y-0 right-0 z-[10000] w-full overflow-y-auto bg-black px-6 py-6 sm:max-w-sm">
          <div className="flex items-center justify-between">
            <img
              className="h-8 w-auto"
              src="/images/logo.webp" // Agregada barra /
              alt="Dunlop Logo"
            />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#FFD700]"
            >
              <XMarkIcon className="h-9 w-9" />
            </button>
          </div>

          <div className="mt-10 space-y-2">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-2xl font-bold uppercase text-[#FFD700] py-4 text-center border-b border-zinc-800"
              >
                {item.name}
              </a>
            ))}

            {/* ACORDEÓN DE TIENDAS EN MÓVIL */}
            <div className="py-2">
              <button
                onClick={() => setMobileShopOpen(!mobileShopOpen)}
                className="flex w-full items-center justify-center gap-2 text-2xl font-bold uppercase text-[#FFD700] py-4 transition-all"
              >
                Tiendas
                <ChevronDownIcon
                  className={`h-6 w-6 transition-transform ${mobileShopOpen ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${mobileShopOpen ? "max-h-[400px] overflow-y-auto" : "max-h-0"}`}
              >
                <div className="grid grid-cols-1 gap-2 bg-zinc-900/50 rounded-xl p-4">
                  {shops.map((shop) => (
                    <a
                      key={shop.name}
                      href={shop.href}
                      className="flex items-center gap-4 py-3 border-b border-zinc-800 last:border-0"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <img
                        src={shop.imageSrc}
                        alt={shop.name}
                        className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/30"
                      />
                      <span className="text-[#FFD700] text-lg font-semibold uppercase tracking-tight">
                        {shop.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Header;
