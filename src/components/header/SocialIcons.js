import {
  IconBrandFacebookFilled,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTwitterFilled,
  IconBrandYoutube,
} from "@tabler/icons-react";

const icons = [
  {
    name: IconBrandFacebookFilled,
    href: "https://www.facebook.com/Toothpreservers",
  },
  {
    name: IconBrandInstagram,
    href: "https://www.instagram.com/tooth_preservers/",
  },
  { name: IconBrandTwitterFilled, href: "https://x.com/toothpreservers" },
  {
    name: IconBrandLinkedin,
    href: "https://www.linkedin.com/company/104147253/admin/dashboard/",
  },
  { name: IconBrandYoutube, href: "https://www.youtube.com/@ToothPreservers" },
];

const SocialIcons = ({ space,color="white" }) => {
  return (
    <div className={`flex space-x-1`}>
      {icons.map((icon, index) => (
        <a
          key={index}
          href={icon.href}
          target="_blank"
          className={`border border-${color}  rounded-full p-1 hover:bg-highlight`}
        >
          <icon.name size={16} className={`text-${color}`} />
        </a>
      ))}
    </div>
  );
};
export default SocialIcons;
