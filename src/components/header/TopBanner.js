import SocialIcons from "./SocialIcons";
import PageLinks from "./PageLinks";
import { IconPhone } from "@tabler/icons-react";
import { Button } from "@headlessui/react";

const topLinks = [
  { name: "Blogs", href: "/blogs" },
  { name: "Careers", href: "/careers" },
  { name: "Privacy Policy", href: "/privacyPolicy" },
];
const TopBanner = () => {
  return (
    <div className="top-banner bg-theme-gradient">
      <div className="font-medium justify-end text-white space-x-3 py-2 items-center hidden lg:flex max-w-7xl mx-auto">
      <div className="flex items-center pe-4">
  <IconPhone size={20} className="text-white" />
  <a
    href="tel:+917207271198"
    className="ps-1 text-white hover:text-nav-highlight hover:underline transition-colors"
  >
    +91 72072 71198
  </a>
</div>


        <div className="text-sm flex pe-2 items-center ">
          Follow Us:
          <div className="ps-2">
            <SocialIcons space={"1"} />
          </div>
        </div>
        <PageLinks links={topLinks} weight={"medium"} />
        <div className="ps-4">
          <a href="/bookappointment">
  <button className="bg-[#3267FF] hover:bg-[#1E84B5] py-1 px-4 rounded-md transition-colors mr-2">
    Make an Appointment
  </button>
  </a>
</div>

      </div>
    </div>
  );
};
export default TopBanner;
