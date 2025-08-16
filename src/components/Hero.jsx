export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">
      <h2 className="text-5xl font-bold mb-4">Hi, I'm Khozin 👋</h2>
      <p className="text-lg text-gray-300 mb-6">
        Frontend Developer | React & Tailwind Enthusiast
      </p>
      <a
        href="#projects"
        className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg"
      >
        View My Work
      </a>
    </section>
  );
}
