import { Link } from "react-router";

const InspireTeachers = () => {
  return (
    <section className="bg-base-100 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Left Side - Banner Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="/images/teach-banner.jpg" // Replace with your actual banner image path
            alt="Inspire Teaching"
            className="rounded-2xl shadow-xl w-full object-cover"
          />
        </div>

        {/* Right Side - Inspiration Text */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
            Share Your Knowledge. <br /> Inspire Future Learners.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            At TeachNest, we believe teaching is more than just a profession—it's a mission. 
            Empower students, build a legacy, and join a vibrant community of passionate educators. 
            Start shaping the future from today.
          </p>

          <Link to="/teach-on-teachnest">
            <button className="btn btn-primary text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition">
              Start Teaching Today
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default InspireTeachers;
