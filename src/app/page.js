import Homepage from "@/components/home/Home";

import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "Multispeciality Dental Clinic in Gachibowli | toothpreservers",
  description: "Tooth Preservers is one of the best multispeciality dental clinic in Gachibowli with state-of-the-art dental services to patients of all ages.",
  keywords:"Multispeciality Dental Clinic in Gachibowli, Best Dental Clinic in Gachibowli, Best Dental Hospital near me, Best Dentists in Gachibowli Hyderabad",
  alternates: {
    canonical: `${CLIENT_URL}/`,
  }
};

export default function Home() {
  return (
<>
<Homepage />
</>
  );
}
