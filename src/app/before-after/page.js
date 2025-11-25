import BeforeAfter from "@/components/BeforeAfter";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "",
  description: "",
  alternates: {
    canonical: `${CLIENT_URL}/before-after`,
  }
};

export default function Home() {
  return (
<>
<BeforeAfter />
</>
  );
}
