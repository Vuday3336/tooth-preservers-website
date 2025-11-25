import Ourtreatments from "@/components/pages/Ourtreatments";

import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "Affordable Dental Treatment in Gachibowli | toothpreservers",
  description: "Get affordable dental treatment in Gachibowli at Tooth Preservers. Expert care, advanced technology, and personalized solutions for all your dental needs!",
  keywords:"Affordable Dental Treatment in Gachibowli, Best Dental Services in Gachibowli",
  alternates: {
    canonical: `${CLIENT_URL}/ourtreatments`,
  }
};

export default function Home() {
  return (
<>
<Ourtreatments />
</>
  );
}
