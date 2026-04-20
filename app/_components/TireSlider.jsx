"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TireSlider = ({ images = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Lógica para el cambio automático (Autoplay)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(timer); // Limpia el temporizador al desmontar
  }, [images.length]);

  // Variantes de animación para Framer Motion
  const variants = {
    initial: { x: 300, opacity: 0 }, // Empieza fuera a la derecha y transparente
    animate: { x: 0, opacity: 1 }, // Se mueve al centro y se hace visible
    exit: { x: -300, opacity: 0 }, // Sale hacia la izquierda y se hace transparente
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gray-950 flex items-center justify-center p-6 rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
      {/* AnimatePresence permite animar elementos cuando se montan/desmontan */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex} // Clave única para que Framer detecte el cambio
          src={images[currentIndex]}
          alt={`Tire slide ${currentIndex + 1}`}
          className="max-h-[80%] w-auto object-contain"
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 100, damping: 20 }, // Animación de movimiento suave
            opacity: { duration: 0.5 }, // Animación de desvanecimiento
          }}
        />
      </AnimatePresence>

      {/* Indicadores opcionales (puntos abajo) */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              index === currentIndex ? "bg-[#FFD700]" : "bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TireSlider;
