import About from "@/components/pages/About";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "Best Dental Clinic in Gachibowli | toothpreservers",
  description: "Searching for best dental clinic in Gachibowli? Tooth Preservers is the right place for all your dental problems. Visit the clinic today...",
  keywords:"Best Dental Clinic in Gachibowli, Best Dental Clinic near me, Dental Hospital in Gachibowli",
  alternates: {
    canonical: `${CLIENT_URL}/about`,
  }
};


export default function Home() {
  return (
<>
<About />
</>
  );
}
