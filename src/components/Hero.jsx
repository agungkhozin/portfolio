import bgImage from "../assets/bgportfolio.jpg";

export default function Hero() {
  return (
    <section
      className="h-screen flex flex-col justify-center items-center text-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div> {/* overlay */}
      <div className="relative z-10">
        <h2 className="text-5xl font-bold mb-4">Hi, I'm Agung Khozin 👋</h2>
        <p className="text-lg text-gray-300 mb-6">
          Frontend Developer | React & Tailwind Enthusiast
        </p>
        <a
          href="#projects"
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
