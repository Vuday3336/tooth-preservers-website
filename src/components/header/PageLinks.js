import Link from "next/link";

const PageLinks = ({ links, size, weight, space }) => {
  return (
    <div
      className={`flex lg:flex-row flex-col lg:space-x-${
        space ? space : "4"
      } lg:items-center md:text-${size} font-${weight}`}
    >
      {links.map((link) => (
        <a
          href={link.href}
          className="top-banner-links relative hover:text-nav-highlight hover:underline lg:ms-4 text-white"
          key={link.name}
        >
          {link.name}
        </a>
      ))}
    </div>
  );
};
export default PageLinks;
