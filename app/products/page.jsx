"use client";
import React from "react";
import Header from "../_components/Header";
import Footer from "../_components/Footer";
import TireSlider from "../_components/TireSlider";
import BackToTop from "../_components/BackToTop";

// 1. Organizamos los datos para no repetir código
const productsData = [
  {
    id: 1,
    title: "AT5",
    sliderImages: [
      "/images/products/at5/AT5-(DIAGONAL).webp",
      "/images/products/at5/AT5-(FRONT).webp",
      "/images/products/at5/AT5-(PERFIL).webp",
    ],
    staticImage: "/images/products/at5/FICHA-(AT5).webp",
    vehicleBg: "/images/products/at5/fondo-at5.webp",
  },
  {
    id: 2,
    title: "AT3G",
    sliderImages: [
      "/images/products/at3g/AT3G-(DIAGONAL).webp",
      "/images/products/at3g/AT3G-(FRONT).webp",
      "/images/products/at3g/AT3G-(PERFIL).webp",
    ],
    staticImage: "/images/products/at3g/FICHA-(AT3G).webp",
    vehicleBg: "/images/products/at3g/fondo-at3g.webp", // Cambia por otra imagen de auto si tienes
  },
  {
    id: 3,
    title: "SPFM800",
    sliderImages: [
      "/images/products/spfm800/SPFM800-(DIAGONAL).webp",
      "/images/products/spfm800/SPFM800-(FRONT).webp",
      "/images/products/spfm800/SPFM800-(PERFIL).webp",
    ],
    staticImage: "/images/products/spfm800/FICHA-(SPFM800).webp",
    vehicleBg: "/images/products/spfm800/fondo-spfm800.webp", // Cambia por otra imagen de auto si tienes
  },
  {
    id: 4,
    title: "SPTR1L",
    sliderImages: [
      "/images/products/sptr1l/SPTR1L-(DIAGONAL).webp",
      "/images/products/sptr1l/SPTR1L-(FRONT).webp",
      "/images/products/sptr1l/SPTR1L-(PERFIL).webp",
    ],
    staticImage: "/images/products/sptr1l/FICHA-(SPTR1L).webp",
    vehicleBg: "/images/products/sptr1l/fondo-sptr1l.webp", // Cambia por otra imagen de auto si tienes
  },
  // Puedes agregar más aquí...
];

const Product = () => {
  return (
    <main className="bg-black text-white w-full overflow-x-hidden">
      <BackToTop />
      <Header />
      {productsData.map((item, index) => (
        <React.Fragment key={item.id}>
          {/* SECCIÓN DINÁMICA (Neumáticos) - Esta es la que TAPA */}
          <section className="relative z-20 bg-[#1a1c20] shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-b border-white/5">
            <div className="container mx-auto px-4 py-16 md:py-24">
              {/* Título (Solo se muestra en el primero o según necesites) */}
              <div className="text-center mb-16">
                <h2 className="text-white text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
                  {item.title}
                </h2>
                <div className="w-24 md:w-32 h-1 bg-[#FFD700] mx-auto mt-4"></div>
              </div>

              {/* Contenedor Grid (Slider + Estática) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-7xl mx-auto rounded-xl overflow-hidden border border-white/10 bg-[#24272c]">
                <div className="h-[350px] md:h-[500px]">
                  <TireSlider images={item.sliderImages} />
                </div>
                <div className="h-[350px] md:h-[500px] flex items-center justify-center bg-gray-950 p-6">
                  <img
                    src={item.staticImage}
                    className="max-h-[80%] w-auto object-contain"
                    alt="Producto"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECCIÓN ESTÁTICA (Vehículo) - Esta es la que se queda ATRÁS */}
          <section className="sticky top-0 h-screen z-10 w-full overflow-hidden">
            <img
              src={item.vehicleBg}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              alt="Background"
            />
            <div className="absolute inset-0 bg-black/50" />
          </section>
        </React.Fragment>
      ))}
      <Footer />
    </main>
  );
};

export default Product;
