// import banner from "../../assets/images/banners/our-doctors-banner.png";
'use client';
import banner from "../../assets/images/banners/our-doctors.png";
import BreadCrumb from "../common/BreadCrumb";
import OurDoctorsCard from "@/components/OurDoctorsCard";
import { AppointmentSection, doctors } from "../home/Home";
import Heading from "../common/Heading";
import aboutBg from "../../assets/images/landing/bgdots.png";
import ourdoctorsvinay from "../../assets/images/about/drvinay.jpeg";
import ourdoctorsmanohar from "../../assets/images/about/drmanohar.jpg";
import ourdoctorsanant from "../../assets/images/about/dranant.png";
import ourdoctorsmeghana from "../../assets/images/about/drmeghana.JPG";
import ourdoctorsavinash from "../../assets/images/about/dravinash-mahanti-1.jpeg";







const BestDoctors = () => {

  const breadCrumb = [
    { href: "/our-doctors", title: "Our Doctors" },
  ];

  return (
    <div style={{ backgroundImage: `url(${aboutBg.src})` }}>
      <div className="">
      <section className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
        <img src={banner.src} className="w-full " data-aos="zoom-in" />
      </section>
      <div className="hidden">
        <h1>Best Dentists in Gachibowli</h1>
        <h2>Top Dentists in Gachibowli</h2>
      </div>
      <div>
        <BreadCrumb linkData={breadCrumb}/>
      </div>
      <div className="max-w-5xl container">
        <div className="mt-6">
        <Heading text={"Our Doctors"} center={true} bgsize="180px"/>
        </div>
      <div className="space-y-6 my-5">
            {/* {doctors.map((doctor, index) => (
              <OurDoctorsCard
                key={index}
                name={doctor.name}
                experience={doctor.experience}
                bio={doctor.bio}
                education={doctor.education}
                expertise={doctor.expertise}
                imageSrc={doctor.ourdoctorsimg}
                imagePosition="left"
                url={doctor.url}
              />
            ))} */}
            <Doctorcards />
          </div>

          <div className="mt-6">
        <Heading text={"Meet Our Team"} center={true} bgsize="180px"/>
        </div>

        <div className="space-y-6 my-5">

        <Component/>

          </div>
          </div>

          <div className="pb-20">
            <AppointmentSection/>
          </div>
      </div>
    </div>
  );
};
export default BestDoctors;

 function Doctorcards() {
  return (
    <div className="container mx-auto px-4 py-8 ">
    <div className=" flex flex-col md:flex-row items-center justify-center gap-10 flex-wrap">
              {doctors.map((doctor, index) => (
                <div key={index}>
        <div  className=" rounded-lg overflow-hidden shadow-blog lg:w-[300px]">
          <div className="m-3">
          <img
            src={doctor.ourdoctorsimg.src}
            alt={`${doctor.name}'s profile`}
            className="w-full h-full rounded"
          />
          </div>
          <div className="p-4">
            <h3 className="text-xl font-medium mb-2 text-center text-orange-500">{doctor.name}</h3>
            <div className="space-y-1 text-center text-sm text-[#39657D]">
              {/* {doctor.qualifications.map((qualification, idx) => (
                <p key={idx}>{qualification}</p>
              ))} */}
                <p>{doctor.education}</p>

            </div>
          </div>

        </div>
                    <div className="flex justify-center items-center gap-4 py-4">
                    <a href={doctor.url}>
                    <button className="bg-[#A530A4] text-white text-sm font-medium py-2 px-4 rounded-full transition duration-300">
                      VIEW PROFILE
                    </button>
                    </a>
                   <a href="/bookappointment">
                    <button className="btn-highlight text-white text-sm font-medium py-2 px-4 rounded-full transition duration-300">
                      APPOINTMENT
                    </button>
                    </a>
                  </div>
                  </div>
      ))}
    </div>
  </div>

  );
}



function Component() {

  const ourteam = [
    {
      name: "Dr Anant Nag",
      bio:
        "Dr Anant is a consultant maxillofacial and hair transplant surgeon. He practices a wide array of procedures ranging from minor oral surgery, facial trauma, facial cosmetic surgeries and hair transplant ,orthognathic(jaw alignment) surgery dental & maxillofacial implants to oral cancer. ",
      education:
        "MDS ORAL AND MAXILLOFACIAL SURGERY",
      ourdoctorsimg:ourdoctorsanant
    },
    {
      name: "Dr S Lakshmi Manohar",
      bio:
        "Dr Manohar has 8 years of experience in dentistry and done his masters in Orthodontics. His areas of interests are Invisible Orthodontics and Mini implants. He is Invisalign certified orthodontist and also planned around 1500 plus Aligner Cases for various aligner companies. He received Advanced Training in Mini implants ,MBT Technique and Self Ligating Brackets.He is well versed in aligners and Aligner certified including the internation brands like Invisalign. ",
      education:
        "MDS DENTOFACIAL ORTHODONTICS AND ORTHOPEDICS",
      ourdoctorsimg:ourdoctorsmanohar
    }, 
    {
      name: "Dr.Avinash Mahanti",
      bio:
        ". .  . ",
      education:
        "MDS (Prosthodontist And Implantologist )",
      ourdoctorsimg:ourdoctorsavinash
    }, 
    {
      name: "Dr. Sri Meghana",
      bio:
        "Accomplished Sr. Resident Pedodontist from SRM university T.N. Dr.Meghana is specialized in pediatric dentistry and endodontic therapy, showcases a strong commitment to continual improvement and excellence in patient care. Renowned for exceptional communication skills and a self-motivated approach, consistently delivering high-quality dental solutions and fostering positive patient outcomes. Her patience and child friendly nature makes her unique. She is all well trained and practices performing cases under General Anaesthesia and conscious sedation. ",
      education:
        "MDS PEDIATRIC DENTIST",
      ourdoctorsimg:ourdoctorsmeghana
    }, 
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 flex-wrap">
        {ourteam.map((doctor, index) => (
          <div key={index} className="group">
            <div className="relative h-[370px] w-[300px] [perspective:1000px]">
              <div className="absolute h-full w-full rounded-lg transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div className="absolute h-full w-full rounded-lg [backface-visibility:hidden]">
                  <div className="h-full rounded-lg shadow-blog bg-white">
                    <div className="m-3 pt-3 mb-0 h-64">
                      <img
                        src={doctor.ourdoctorsimg.src}
                        alt={`${doctor.name}'s profile`}
                        className="w-full h-full object-contain rounded"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-xl font-medium mb-2 text-center text-orange-500">
                        {doctor.name}
                      </h3>
                      <div className="space-y-1 text-center text-sm text-[#39657D]">
                        <p>{doctor.education}</p>
                      </div>
                    </div>

                  </div>
                </div>
                
                {/* Back */}
                <div className="absolute h-full w-full rounded-lg [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="h-full rounded-lg bg-white p-6">
                
                    <p className="text-sm mb-4 text-center">
                      {doctor.bio}
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
          
        ))}
      </div>
    </div>
  )
}