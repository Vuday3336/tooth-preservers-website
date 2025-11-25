import HealthTalk from "@/components/pages/HealthTalk";
import HealthTalkNew from "@/components/pages/HealthTalkNew";
import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "",
  description: "",
  alternates: {
    canonical: `${CLIENT_URL}/healthTalk`,
  }
};


export default function Home() {
  return (
    <>
      {/* <HealthTalk /> */}
      <HealthTalkNew />

    </>
  );
}
