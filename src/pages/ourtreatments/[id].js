import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import ExcellenceDetails from "@/components/pages/ExcellenceDetails";
import { getourtreatments, getServiceDetails } from "@/services/api";

export const getServerSideProps = async ({ params }) => {

  let fetchedService = await getourtreatments(params.id);
     let  data = fetchedService.data || []

  
  return {
    props: {
      params,
      data
      },
  };
};

const ServicePage = ({ params,data }) => {
  return (
    <>
      <Header />
      <ExcellenceDetails serviceId={params.id} tags={data} />
      <Footer />
    </>
  );
};

export default ServicePage;

