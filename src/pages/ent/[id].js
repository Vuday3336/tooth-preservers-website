import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import ExcellenceDetails from "@/components/pages/ExcellenceDetails";
import { getServiceDetails } from "@/services/api";

export const getServerSideProps = async ({ params }) => {

  let fetchedService = await getServiceDetails("ENT",params.id);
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
      <ExcellenceDetails type={1} serviceId={params.id} tags={data}/>
      <Footer />
    </>
  );
};

export default ServicePage;
