import LandingPage from "@/components/pages/LandingPage";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
    title: "Best Endodontist in Gachibowli | Famous Dentist in Gachibowli | Dr Vinay",
    description: "Searching for the best endodontist in Gachibowli? Dr. Vinay is a famous dentist specializing in root canals. Book a consultation today!",
    keywords:"Best Endodontist in Gachibowli, Famous Dentist in Gachibowli",
    alternates: {
      canonical: `${CLIENT_URL}/dr-vinay`,
    }
  };

export default function Home() {
  return (
<>
<LandingPage page={"dr-vinay"}  doctor={2}/>
</>
  );
}
