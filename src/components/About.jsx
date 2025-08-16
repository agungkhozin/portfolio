import bgImage from "../assets/bgportfolio.jpg";
import SocialsIcons from "./Socials";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center px-6">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="max-w-2xl text-gray-300 text-center leading-relaxed mb-6">
          I am a passionate Frontend Developer specializing in React and
          Tailwind CSS. I love creating beautiful, responsive, and user-friendly
          web interfaces. My goal is to build websites that are both functional
          and visually appealing.
        </p>

        <div className="flex justify-center gap-4 mt-5">
          <SocialsIcons />
        </div>
      </div>
    </section>
  );
}
