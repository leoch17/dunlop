"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "../../_components/Header";
import Footer from "../../_components/Footer";

// Datos extendidos para la vista de detalle
const newsData = {
  1: {
    title: "DUNLOP EQUIPARÁ DE ORIGEN EL NUEVO VEHÍCULO LEXUS RC DE TOYOTA",
    image: "/images/news_latest/notidunlop3.webp",
    content: `Sumitomo Rubber Industries (SRI) Se complace en anunciar que hemos comenzado el suministro de nuestro neumáticos Dunlop de alto rendimiento "SPORT MAXX SP 050" y "SP SPORT 5100" como neumáticos de equipo original para el nuevo vehículo de la Toyota Motor Corporation, el "Lexus RC".

    Con el fin de proporcionar la comodidad suavidad y la experiencia de conducción agradable que exige el nuevo vehículo de Toyota, el Lexus RC, SRI ha desarrollado nuevos compuestos para la estructura interna de nuestro SP SPORT MAXX 050 y SP SPORT 5100 que ayudan a la combinación de una alta maniobrabilidad, conducción confortable y refinada, así como también contribuir con el medio ambiente con neumáticos de alto rendimiento. Todas estas cualidades forman parte de las condiciones de la fábrica de Lexus para que nuestros neumáticos sean equipo original.`,
  },
  2: {
    title: "ESTA ES LA CAMPAÑA DE GRANDTREK AT5 QUE ESTA GENERANDO FUROR",
    image: "/images/news_latest/notidunlop2.webp",
    content: `Dunlop lanza el nuevo Grandtrek AT5: Innovación para el mercado latinoamericano

Tras casi una década de desarrollo, Dunlop presenta el Grandtrek AT5, un neumático diseñado específicamente para las exigencias del mercado en Latinoamérica. Este producto destaca por su versatilidad, siendo apto para un rendimiento óptimo tanto en carretera (on-road) como en terrenos fuera de ella (off-road), cubriendo la fuerte demanda de vehículos CUV, SUV y 4x4.

Campaña Digital Adaptada
Debido al contexto global reciente, el lanzamiento se transformó en una estrategia 100% digital. Liderada por directivos de Sumitomo Rubber Latin America, esta campaña ha sido fundamental para generar conocimiento sobre el AT5, posicionándolo como un neumático "hecho básicamente para nuestros mercados" con una dinámica de trabajo innovadora.
`,
  },
  3: {
    title: "DUNLOP Y FALKEN SERÁN EQUIPO OFICIAL DEL NUEVO TOYOTA 'MIRAI'",
    image: "/images/news_latest/notidunlop.webp",
    content: `Sumitomo Rubber Industries anunció que sus marcas Dunlop y Falken han sido seleccionadas como equipo original para la segunda generación del vehículo eléctrico de pila de combustible de Toyota, el MIRAI 2020. Esta nueva versión del auto de hidrógeno destaca por ofrecer una conducción más refinada, cómoda y silenciosa, además de una autonomía ampliada de hasta 650 kilómetros.

Innovación técnica: Neumáticos SP SPORT MAXX A2 A/S
Los neumáticos equipados han sido diseñados específicamente para maximizar la eficiencia del vehículo mediante:

• Ahorro de combustible: Gracias a ranuras menos profundas en la banda de rodadura que reducen la generación de calor y la resistencia a la rodadura.
• Construcción ligera: Su diseño general más liviano contribuye directamente a mejorar el rendimiento energético del auto.
• Agarre superior: El uso de tecnología avanzada de compuestos garantiza una excelente resistencia al desgaste y una tracción de alto nivel.

Este modelo de Toyota utiliza la plataforma GA-L, que rediseña la posición de la batería y permite ubicar hasta un 30% más de espacio para el almacenamiento de hidrógeno, factores que, junto a la tecnología de los neumáticos, logran alcanzar el rango de los 650 km.`,
  },
};

const NewsDetail = () => {
  const { id } = useParams();
  const router = useRouter();
  const article = newsData[id];

  if (!article)
    return (
      <div className="text-white text-center py-20">Noticia no encontrada</div>
    );

  return (
    <>
      <Header />
      <main className="bg-[#1a1c20] min-h-screen py-10 px-4 md:py-20">
        <div className="max-w-5xl mx-auto bg-[#24272c] rounded-xl overflow-hidden shadow-2xl border border-white/10">
          {/* Imagen Principal */}
          <div className="w-full">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Cuerpo de la noticia */}
          <div className="p-6 md:p-12 text-center md:text-left">
            <h1 className="text-[#FFD700] text-xl md:text-3xl font-black uppercase italic mb-8 leading-tight">
              {article.title}
            </h1>

            <div className="text-white/90 text-sm md:text-base leading-relaxed space-y-6 whitespace-pre-line font-medium">
              {article.content}
            </div>

            {/* Botón Volver */}
            <div className="mt-12 flex justify-center md:justify-start">
              <button
                onClick={() => router.back()}
                className="bg-[#FFD700] hover:bg-white cursor-pointer text-black font-bold py-2 px-6 rounded-md flex items-center transition-colors uppercase text-sm"
              >
                <span className="mr-2">←</span> Volver
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NewsDetail;
