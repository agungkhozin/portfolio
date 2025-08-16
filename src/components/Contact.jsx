export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-16 bg-gray-800"
    >
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
      <form className="max-w-md w-full space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded-lg bg-gray-700 text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-lg bg-gray-700 text-white"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full p-3 rounded-lg bg-gray-700 text-white"
        ></textarea>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
