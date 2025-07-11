import { motion, useScroll, useTransform } from "framer-motion";

const Hero = () => {
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 600], [0, -120]);

  return (
    <header className="relative h-[75vh] w-full overflow-hidden">
      <motion.img
        src="https://i.ibb.co/N2dpyz1n/E-Learning-banner-2.jpg"
        alt="TeachNest banner"
        style={{ y }}
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-black/30" />
      {/* Text */}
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
