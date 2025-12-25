import Meril from "../assets/Meril.webp";
import MerilOffice from "../assets/MerilOffice.webp";
import MerilAcademy from "../assets/MerilAcademy.webp";
import { useEffect, useState } from "react";

const Slider = () => {
  const images = [Meril, MerilOffice, MerilAcademy];
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="relative flex items-center justify-center p-10">
      <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`slide-${index}`}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 rounded-xl ${
              current === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
