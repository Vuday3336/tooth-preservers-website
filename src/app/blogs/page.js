import Blogs from "@/components/pages/Blogs";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "",
  description: "",
  alternates: {
    canonical: `${CLIENT_URL}/blogs`,
  }
};

export default function Home() {
  return (
<>
<Blogs />
</>
  );
}
