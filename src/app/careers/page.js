import Careers from "@/components/pages/Careers";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "",
  description: "",
  alternates: {
    canonical: `${CLIENT_URL}/careers`,
  }
};

export default function Home() {
  return (
<>
<Careers />
</>
  );
}
