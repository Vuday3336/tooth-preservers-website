import BestDentalHospital from "@/components/pages/BestDentalHospital";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "Best Dental Hospital in Hyderabad",
  description: "Best Dental Hospital in Hyderabad offering expert care, advanced treatments, painless procedures, and personalized service for a healthy, confident smile!",
  keywords:"Best Dental Hospital in Hyderabad, Best Dentists in Hyderabad",
  alternates: {
    canonical: `${CLIENT_URL}/best-dental-hospital-in-hyderabad`,
  }
};

export default function Home() {
  return (
<>
<BestDentalHospital page={"kalyani-prapurna"} doctor={1}/>
</>
  );
}
