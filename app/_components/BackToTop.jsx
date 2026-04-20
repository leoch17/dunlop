"use client";
import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";

const BackToTop = () => {
  const [height, setHeight] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const handleEvent = useCallback(() => {
    setHeight(window.innerHeight);
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleEvent);
    handleEvent();
    return () => {
      window.removeEventListener("scroll", handleEvent);
    };
  }, [handleEvent]);

  const showArrowTop = scrollY > height;

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={handleClick}
      className={`${showArrowTop ? "fixed" : "hidden"} cursor-pointer bottom-8 right-8 z-[999] 
        bg-[#FFD700] hover:bg-white 
        w-12 h-12 rounded-full 
        flex items-center justify-center 
        shadow-xl transition-all duration-300 group
        border-none outline-none`}
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        <Image
          src="/arrowhead-up.png"
          alt="top"
          width={24}
          height={24}
          className="object-contain"
          style={{ filter: "brightness(0)" }} // Esto asegura que la flecha sea negra si es un PNG
        />
      </div>
    </button>
  );
};

export default BackToTop;
