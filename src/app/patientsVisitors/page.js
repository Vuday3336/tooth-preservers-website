import PatientsVisitors from "@/components/pages/PatientsVisitors";

import { CLIENT_URL } from "@/services/api";

export const metadata = {
  title: "",
  description: "",
  alternates: {
    canonical: `${CLIENT_URL}/patientsVisitors`,
  }
};
  

export default function Home() {
    return (
        <>
        <PatientsVisitors/>
        </>
    )
}