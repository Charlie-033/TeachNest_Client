import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Hero = () => {
  const heroRef = useRef(null);

  // Observe only the hero section scroll (not the full page scroll)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"], // when hero enters and exits viewport
  });

  // Move the image up a little (parallax effect)
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <header ref={heroRef} className="relative h-[80vh] w-full overflow-hidden">
      <motion.img
        src="https://i.ibb.co/N2dpyz1n/E-Learning-banner-2.jpg"
        alt="TeachNest Hero"
        style={{ y }}
        className="absolute top-0 left-0 w-full h-[120%] object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow">
          Find the Best Courses
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-2xl text-white">
          All the top courses – from our school and the best our teachers.
        </p>
      </div>
    </header>
  );
};

export default Hero;
