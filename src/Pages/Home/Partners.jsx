import { motion } from "framer-motion";

const partners = [
  {
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    desc: "Cloud-based AI education.",
  },
  {
    name: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    desc: "Azure learning integration.",
  },
  {
    name: "Amazon AWS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    desc: "TeachNest hosting support.",
  },
  {
    name: "GitHub",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg",
    desc: "Student portfolio versioning.",
  },
  {
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    desc: "AI & cloud classroom tools.",
  },
];

const Partners = () => {
  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Partners</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 justify-items-center px-4">
        {partners.map((partner, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
            viewport={{ once: false, amount: 0.4 }}
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-16 object-contain mb-2 grayscale hover:grayscale-0 transition duration-300"
            />
            <h3 className="font-semibold text-lg">{partner.name}</h3>
            <p className="text-sm text-gray-600">{partner.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Partners;
