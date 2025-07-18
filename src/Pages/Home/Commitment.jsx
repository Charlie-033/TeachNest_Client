import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Commitment = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={sectionRef} className="relative h-[60vh] w-full overflow-hidden">
      {/* Background Image with Motion Scroll */}
      <motion.img
        src="https://i.ibb.co/3mbhx1TY/Team.webp"
        alt="Commitment Background"
        style={{ y }}
        className="absolute top-0 left-0 w-full h-[120%] object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="max-w-4xl text-white space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight drop-shadow">
            Doing the right thing, <br /> at the right time.
          </h2>

          <div className="space-y-8 space-x-10 grid grid-cols-1 lg:grid-cols-3">
            <div>
              <h4 className="font-semibold text-2xl md:text-3xl lg:text-4xl mb-3">01. Experience</h4>
              <p className="text-xl">
                Our team brings years of hands-on experience in classrooms and industry,
                ensuring practical, actionable knowledge for every learner.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-primary text-2xl md:text-3xl lg:text-4xl mb-3">02. Education</h4>
              <p className="text-xl">
                Rooted in academic excellence, our educators blend theory with innovation to create engaging, relevant learning experiences.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-primary text-2xl md:text-3xl lg:text-4xl mb-3">03. Certificate</h4>
              <p className="text-xl">
                Receive globally recognized certificates that reflect your commitment and skill, opening doors in both academia and industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Commitment;

