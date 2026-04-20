import React from "react";

const Sponsors = () => {
  const sponsors = [
    { name: "Super GT", src: "/images/sponsors/super_gt.webp" },
    { name: "F4 Japanese", src: "/images/sponsors/f4-japanese-logo.webp" },
    {
      name: "All Japan Dirt Trial",
      src: "/images/sponsors/all-japan-logo.webp",
    },
    { name: "Gymkhana", src: "/images/sponsors/gymkhana-championship.webp" },
    { name: "GR Cup", src: "/images/sponsors/toyota-gazoo-cup-logo.webp" },
    { name: "All Japan Rally", src: "/images/sponsors/logo-japan-rally.webp" },
    { name: "One Make Tire", src: "/images/sponsors/LOGO-ONE-MAKE.webp" },
  ];

  return (
    <section className="w-full bg-[#4a4d52] py-10 md:py-14">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-white text-3xl md:text-4xl font-bold uppercase tracking-widest mb-10">
          Patrocinantes
        </h2>

        {/* justify-center: Centra los elementos de la última fila automáticamente.
            gap-4: Espacio reducido para móviles.
            md:gap-10: Espacio amplio para escritorio.
        */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-10 max-w-5xl mx-auto">
          {sponsors.map((sponsor, index) => (
            <div
              key={index}
              className="group flex items-center justify-center p-2 cursor-pointer 
                         w-[45%] sm:w-[30%] md:w-[20%]"
              /* w-[45%]: 2 logos por fila en móviles pequeños.
                            sm:w-[30%]: 3 logos por fila en móviles grandes/tablets.
                            md:w-[20%]: 4 o 5 logos por fila en escritorio.
                         */
            >
              <img
                src={sponsor.src}
                alt={sponsor.name}
                className="w-full max-w-[120px] md:max-w-[150px] h-auto object-contain 
                           filter grayscale brightness-125 opacity-70 
                           transition-all duration-500 ease-in-out 
                           group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
