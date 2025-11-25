import LandingPage from "@/components/pages/LandingPage";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "Best Cosmetic Dentist in Gachibowli | Best Dentist in Gachibowli | Dr Kalyani",
  description: "Looking for the best cosmetic dentist in Gachibowli? Dr. Kalyani is your expert for stunning smiles. Book a consultation today!",
  keywords:"Best Cosmetic Dentist in Gachibowli, Best Dentist in Gachibowli",
  alternates: {
    canonical: `${CLIENT_URL}/kalyani-prapurna`,
  }
};

export default function Home() {
  return (
<>
<LandingPage page={"kalyani-prapurna"} doctor={1} />
</>
  );
}
