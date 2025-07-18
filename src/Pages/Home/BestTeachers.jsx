import { motion } from "framer-motion";

const bestTeachers = [
  {
    id: 1,
    name: "Emily Carter",
    subject: "Data Scientist",
    bio: "Emily Carter is a skilled Data Scientist with expertise in machine learning, data analytics, and AI-driven solutions. With a background in mathematics and computer science, he enjoys turning complex datasets into actionable insights.",
    image: "https://i.ibb.co/F4tqFqWF/Portrait1.jpg",
  },
  {
    id: 2,
    name: "James Anderson",
    subject: "Web Development",
    bio: "James Anderson is a full-stack web developer with 7+ years of experience in building scalable and responsive web applications. She specializes in the MERN stack and loves mentoring new developers to bring creative ideas to life on the web.",
    image: "https://i.ibb.co/Q35nQd2V/Portrait2.jpg",
  },
  {
    id: 3,
    name: "Olivia Bennett",
    subject: "Digital Marketing",
    bio: "Olivia Bennett is a seasoned Digital Marketing Specialist with over 6 years of experience in SEO, content strategy, and social media advertising. She’s passionate about helping brands grow their online presence and connect meaningfully with their audiences.",
    image: "https://i.ibb.co/RJgy07T/Portrait3.jpg",
  },
  {
    id: 4,
    name: "William Thompson",
    subject: "Physics & Robotics",
    bio: "William Thompson is a robotics engineer and educator with hands-on experience in designing autonomous systems and teaching Arduino, Raspberry Pi, and AI-driven robotics. He’s passionate about inspiring the next generation of innovators in tech.",
    image: "https://i.ibb.co/7xLvffKJ/Portrait4.jpg",
  },
];

const BestTeachers = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-6">
          Meet Our Best Teachers
        </h2>

        <div className="grid gap-10 sm:grid-cols-1 lg:grid-cols-2 bg-gray-50 py-6 px-6 md:px-8">
          {bestTeachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              className="flex flex-col sm:flex-row items-start border border-gray-200 bg-white sm:rounded-xl overflow-hidden cursor-pointer"
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Image */}
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-full sm:w-52 h-60 object-cover"
              />

              {/* Info */}
              <div className="flex flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {teacher.name}
                  </h3>
                  <p className="text-md text-gray-600 font-medium mt-1 mb-3 capitalize">
                    {teacher.subject}
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {teacher.bio}
                  </p>
                </div>

                <div className="mt-6">
                  <button className="btn btn-outline btn-primary btn-sm sm:btn-md">
                    View Profile
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestTeachers;
