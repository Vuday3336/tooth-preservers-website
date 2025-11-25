import About from "@/components/pages/About";
import BestDoctors from "@/components/pages/BestDoctors";

import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "Best Dentists in Gachibowli | toothpreservers",
  description: ": Experience top dental care with the best dentists in Gachibowli at Tooth Preservers. Comprehensive treatments for a healthy, confident smile await you!",
  keywords:"Best Dentists in Gachibowli, Top Dentists in Gachibowli, Famous Dentist near me",
  alternates: {
    canonical: `${CLIENT_URL}/our-doctors`,
  }
};

export default function Home() {
  return (
<>
<BestDoctors />
</>
  );
}
