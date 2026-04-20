import React from "react";
import Header from "../_components/Header";
import Footer from "../_components/Footer";
import Link from "next/link";

const News = () => {
  const news = [
    {
      id: 1,
      image: "/images/news_latest/notidunlop3.webp",
      title: "DUNLOP EQUIPARÁ DE ORIGEN EL NUEVO VEHÍCULO LEXUS RC DE TOYOTA.",
    },
    {
      id: 2,
      image: "/images/news_latest/notidunlop2.webp",
      title:
        "ESTA ES LA CAMPAÑA DE GRANDTREK AT5 QUE ESTA GENERANDO FUROR EN LAS REDES DE DUNLOP.",
    },
    {
      id: 3,
      image: "/images/news_latest/notidunlop.webp",
      title: "DUNLOP Y FALKEN SERÁN EQUIPO OFICIAL DEL NUEVO TOYOTA 'MIRAI'.",
    },
  ];

  return (
    <>
      <Header />
      {/* Ajustado py-10 para mobile y py-20 para desktop */}
      <section className="bg-[#1a1c20] py-10 md:py-20 px-4">
        <div className="container mx-auto">
          {/* Título de la sección adaptado */}
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tighter">
              Noticias Recientes
            </h2>
            <div className="w-16 md:w-24 h-1 bg-[#FFD700] mx-auto mt-3"></div>
          </div>

          {/* Grid responsivo: 1 columna en móvil, 3 en desktop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {news.map((item) => (
              <div
                key={item.id}
                className="bg-[#24272c] rounded-xl overflow-hidden shadow-2xl hover:transform hover:scale-[1.02] transition-all duration-300 border border-white/5 flex flex-col"
              >
                {/* Contenedor de Imagen: h-56 en móvil para no ocupar toda la pantalla, h-64 en desktop */}
                <div className="relative h-56 md:h-64 w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Contenido de Texto */}
                <div className="p-5 md:p-6 flex flex-col flex-grow">
                  <h3 className="text-[#FFD700] font-bold text-base md:text-lg leading-tight uppercase italic mb-4">
                    {item.title}
                  </h3>

                  {/* Empuja el botón al final si los títulos tienen diferente longitud */}
                  <div className="mt-auto">
                    <Link href={`/notice/${item.id}`}>
                      <button className="text-white/60 cursor-pointer text-[10px] md:text-xs font-bold uppercase tracking-widest hover:text-[#FFD700] transition-colors flex items-center group">
                        Leer más{" "}
                        <span className="ml-2 group-hover:translate-x-1 transition-transform">
                          +
                        </span>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default News;
