import React from "react";
import TireSlider from "./TireSlider"; // Importa el slider que acabamos de crear

const ParallaxSection = () => {
  // Datos de ejemplo para el slider
  const sliderImagesat5 = [
    "/images/products/at5/AT5-(DIAGONAL).webp", // Imagen 1 del slider (Neumático)
    "/images/products/at5/AT5-(FRONT).webp", // Imagen 2 del slider (Neumático)
    "/images/products/at5/AT5-(PERFIL).webp", // Imagen 3 del slider (Neumático)
  ];

  const sliderImagesat3g = [
    "/images/products/at5/AT3G-(DIAGONAL).webp", // Imagen 1 del slider (Neumático)
    "/images/products/at5/AT3G-(FRONT).webp", // Imagen 2 del slider (Neumático)
    "/images/products/at5/AT3G-(PERFIL).webp", // Imagen 3 del slider (Neumático)
  ];

  return (
    <main className="bg-black text-white w-full overflow-x-hidden">
      {/* =========================================================
          SECCIÓN 1 (CAPA DINÁMICA/SUPERIOR - Captura 1)
          Es relative y tiene z-20 para tapar a la Sección 2.
          Tiene sombra inferior para dar efecto de profundidad.
          ========================================================= */}
      <section className="relative z-20 bg-[#1a1c20] shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-b border-white/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          {/* Título de la Sección de Productos */}
          <div className="text-center mb-16">
            <h2 className="text-white text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
              Nuestros Productos
            </h2>
            <div className="w-24 md:w-32 h-1 bg-[#FFD700] mx-auto mt-4"></div>
          </div>

          {/* Diseño de la Captura 1: Slider + Imagen Estática */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-4 lg:gap-8 max-w-7xl mx-auto rounded-xl overflow-hidden border border-white/10 bg-[#24272c] shadow-xl">
            {/* 2 imágenes arriba (Slider) */}
            <div className="h-[350px] md:h-[500px]">
              <TireSlider images={sliderImagesat5} />
            </div>

            {/* 1 imagen abajo/lado (Estática - Reemplaza con tu imagen de neumático) */}
            <div className="h-[350px] md:h-[500px] flex items-center justify-center bg-gray-950 p-6 rounded-b-xl md:rounded-r-xl md:rounded-bl-none">
              <img
                src="/images/products/at5/FICHA-(AT5).webp"
                alt="Static Tire Product"
                className="max-h-[80%] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECCIÓN 2 (CAPA ESTÁTICA/FONDO - Captura 2 y 4)
          Es sticky y tiene z-10. Queda "atrapada" detrás de la
          Sección 1 y será "tapada" por la Sección 3.
          ========================================================= */}
      <section className="sticky top-0 h-screen z-10 w-full overflow-hidden">
        {/* Imagen del vehículo - Reemplaza con tu imagen */}
        <img
          src="/images/products/at5/fondo-at5.webp"
          alt="Vehicle Background"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-black/50" />
      </section>

      {/* =========================================================
          SECCIÓN 3 (CAPA DINÁMICA/SUPERIOR - Captura 3 y 5)
          Es relative y tiene z-20. Sube al hacer scroll y
          tapa a la Sección 2. Tiene sombra superior.
          ========================================================= */}
      <section className="relative z-20 bg-[#1a1c20] min-h-screen py-20 px-4 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-white/5">
        <div className="container mx-auto">
          {/* Aquí iría el contenido del siguiente neumático */}
          <div className="text-center text-[#FFD700] text-3xl font-bold uppercase italic mt-10">
            <TireSlider images={sliderImagesat3g} />
          </div>
        </div>
      </section>

      {/* =========================================================
          SECCIÓN 4 (CAPA ESTÁTICA/FONDO - Captura 2 y 4)
          Es sticky y tiene z-10. Queda "atrapada" detrás de la
          Sección 1 y será "tapada" por la Sección 3.
          ========================================================= */}
      <section className="sticky top-0 h-screen z-10 w-full overflow-hidden">
        {/* Imagen del vehículo - Reemplaza con tu imagen */}
        <img
          src="/images/products/at5/fondo-at3g.webp"
          alt="Vehicle Background"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-black/50" />
      </section>

      {/* =========================================================
          SECCIÓN 5 (CAPA DINÁMICA/SUPERIOR - Captura 3 y 5)
          Es relative y tiene z-20. Sube al hacer scroll y
          tapa a la Sección 2. Tiene sombra superior.
          ========================================================= */}
      <section className="relative z-20 bg-[#1a1c20] min-h-screen py-20 px-4 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-white/5">
        <div className="container mx-auto">
          {/* Aquí iría el contenido del siguiente neumático */}
          <div className="text-center text-[#FFD700] text-3xl font-bold uppercase italic mt-10">
            [ Contenido del Siguiente Neumático ]
          </div>
        </div>
      </section>

      {/* =========================================================
          SECCIÓN 6 (CAPA ESTÁTICA/FONDO - Captura 2 y 4)
          Es sticky y tiene z-10. Queda "atrapada" detrás de la
          Sección 1 y será "tapada" por la Sección 3.
          ========================================================= */}
      <section className="sticky top-0 h-screen z-10 w-full overflow-hidden">
        {/* Imagen del vehículo - Reemplaza con tu imagen */}
        <img
          src="/images/banner_falken.webp"
          alt="Vehicle Background"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-black/50" />
      </section>

      {/* =========================================================
          SECCIÓN 7 (CAPA DINÁMICA/SUPERIOR - Captura 3 y 5)
          Es relative y tiene z-20. Sube al hacer scroll y
          tapa a la Sección 2. Tiene sombra superior.
          ========================================================= */}
      <section className="relative z-20 bg-[#1a1c20] min-h-screen py-20 px-4 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-white/5">
        <div className="container mx-auto">
          {/* Aquí iría el contenido del siguiente neumático */}
          <div className="text-center text-[#FFD700] text-3xl font-bold uppercase italic mt-10">
            [ Contenido del Siguiente Neumático ]
          </div>
        </div>
      </section>

      {/* =========================================================
          SECCIÓN 8 (CAPA ESTÁTICA/FONDO - Captura 2 y 4)
          Es sticky y tiene z-10. Queda "atrapada" detrás de la
          Sección 1 y será "tapada" por la Sección 3.
          ========================================================= */}
      <section className="sticky top-0 h-screen z-10 w-full overflow-hidden">
        {/* Imagen del vehículo - Reemplaza con tu imagen */}
        <img
          src="/images/banner_falken.webp"
          alt="Vehicle Background"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-black/50" />
      </section>

      {/* Repetir estructura para 4, 5, 6, 7 y 8... */}
    </main>
  );
};

export default ParallaxSection;
