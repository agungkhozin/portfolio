import { BsLinkedin, BsGithub } from "react-icons/bs";

const socials = [
  {
    icon: <BsLinkedin className="w-6 h-6" />,
    link: "https://www.linkedin.com/in/mohammad-agung-khozin/",
  },
  {
    icon: <BsGithub className="w-6 h-6" />,
    link: "https://github.com/agungkhozin?tab=repositories",
  },
];

const SocialsIcons = () => {
  return (
    <div className="flex gap-4 items-center justify-center mb-5">
      {socials.map((item, index) => (
        <a
          href={item.link}
          key={index}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white opacity-60 hover:text-[#fca311] hover:opacity-100 hover:-translate-y-2 ease-in-out transition-all duration-300"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialsIcons;
