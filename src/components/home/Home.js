"use client";
import aboutBg from "../../assets/images/landing/bgdots.png";
import appointmentBg from "../../assets/images/home/backgrounds/appointmentbg.png";

import testimonialsBg from "../../assets/images/home/backgrounds/testimonials.png";
import bg from "../../assets/images/home/backgrounds/homebg.png";
import specialitybg from "../../assets/images/home/backgrounds/speciality.png";
import blog from "../../assets/images/home/backgrounds/blog.png";



import about from "../../assets/images/home/about.png";
import dentistryservices from "../../assets/images/home/dentistry-services.png";

import drvinay from "../../assets/images/home/drvinay.jpeg";
import drkalyani from "../../assets/images/home/drkalyani.png";
// import ourdoctorskalyani from "../../assets/images/doctors/drkalyani.png";

import ourdoctorskalyani from "../../assets/images/about/kalyani.png";
import ourdoctorsvinay from "../../assets/images/about/drvinay.jpeg";

import TestimonialSlide from "../TestimonialSlide";
import Heading from "../common/Heading";
import { useBlogData } from "../../controller/blogDataContext";
import { useServicesData } from "../../controller/servicesDataContext";
import HomeBannerSlider from "./HomeBannerSlider";
import Image from "next/image";
import HealthTalks from "../common/HealthTalks";
import BlogsSection from "../common/BlogsSection";
import BookingForm from "./BookingForm";
import DoctorProfileCard from "../DoctorProfilCard";
import ServiceSwiper from "./SwiperService";
import CelebrityVisit from "../CelebrityVisit";
import Link from "next/link";
import { useState } from "react";
import { handleFormSubmit, handleInpChange } from "../common/EnquireFormHandle";
import bgdots from "../../assets/images/landing/bgdots.png";



export const testimonials = [
  {
    "_id": "1",
    "name": "Rekha Chirumamilla",
    "text": "I have undergone treatment at tooth preservers and am incredibly satisfied with the results. There is a positive and noticeable change after and before I got braces. All the staff members are kind, approachable, and try to make the process as painless as possible. I would highly recommend tooth preservers.",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-05-14T19:07:18.116Z",
    "updatedAt": "2024-05-14T19:07:18.116Z",
    "__v": 0
  },
  {
    "_id": "2",
    "name": "Abhishek M",
    "text": "Had my tooth fixed beautifully by Dr. Vinay. Appreciate his patience and skill. I suggest this clinic to be the go to clinic for all dental issues. Very friendly and knowledgeable Doctors.",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-05-14T19:07:18.122Z",
    "updatedAt": "2024-05-14T19:07:18.122Z",
    "__v": 0
  },
  {
    "_id": "3",
    "name": "Raj Gupta",
    "text": "I recently had a root canal and crown procedure done by Dr.Vinay , and I'm so happy with the results. The entire process was smooth, and the dentist made sure I was comfortable throughout. The quality of work is excellent, and the crown looks and feels natural. I truly appreciate the care and professionalism shown by the entire team. Highly recommend for anyone in need of dental work!",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-05-14T19:07:18.124Z",
    "updatedAt": "2024-05-14T19:07:18.124Z",
    "__v": 0
  },
  {
    "_id": "4",
    "name": "alekya katle",
    "text": "Thank you Dr Vinay and Dr Kalyani for your clear explanation and treatment you have done to my father in law. He is happy with his RCT and maintaining his teeth in a good way as you explained. Trusted and mostly recommended to any who is in such of dental treatment. Thank you from my father in law too.",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-05-14T19:07:18.130Z",
    "updatedAt": "2024-05-14T19:07:18.130Z",
    "__v": 0
  },
  {
    "_id": "5",
    "name": "Suryadilip Sripati",
    "text": "My wife and I had been planning to visit a dentist for some time, and we’re so glad we waited, as it gave us the chance to meet Dr. Vinay and Dr. Kalyani. Both of them were not only exceptional at their work but also offered us valuable advice, which we trusted completely and followed without hesitation. Their professionalism and authenticity truly stood out.",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-05-14T19:07:18.132Z",
    "updatedAt": "2024-05-14T19:07:18.132Z",
    "__v": 0
  },
  {
    "_id": "6",
    "name": "Indu K",
    "text": "I went for perio laser treatment at Tooth Preservers last year, and I had a fantastic experience. Dr. Kalyani, Dr. Vinay and their team were incredibly friendly and welcoming, making me feel at ease from the moment I arrived.",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-06-24T15:20:57.502Z",
    "updatedAt": "2024-06-24T15:20:57.502Z",
    "__v": 0
  },
  {
    "_id": "7",
    "name": "perepa hyma",
    "text": "I have undergone RCT treatment , Dr.vinay has treated with carefulness and given all the instructions clearly what to be done and completed the treatment with immense care.",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-06-24T15:20:57.507Z",
    "updatedAt": "2024-06-24T15:20:57.507Z",
    "__v": 0
  },
  {
    "_id": "8",
    "name": "Akhil Pittal",
    "text": "I recently completed my orthodontic treatment and am thrilled with the results. The entire experience was outstanding, thanks to Kalyani mam and Vinay sir. They explained each step clearly, accommodated my schedule, and provided personalised care. And a very special thanks to my orthodontist “Pavan” sir for being cool and friendly. My teeth are perfectly aligned, and I feel much more confident. I highly recommend this practice for their expertise and exceptional service. Thank you for transforming my smile",
    "image": "",
    "rating": "5",
    "doctorid": "",
    "createdAt": "2024-06-24T15:20:57.509Z",
    "updatedAt": "2024-06-24T15:20:57.509Z",
    "__v": 0
  }
]

export const doctors = [
  {
    name: "Dr. V. Vinay",
    experience: "11 years of Experience",
    bio: "Dr.Vinay.V has graduated from the NTR University of health sciences (Vijayawada) and specialized in the field of Conservative Dentistry and Endodontics. He has 10 years of overall experience and his passion towards the subject made him to do extensive research in the undertaken subjects in post-graduation, he has multiple national and international publications to his name ",
    education:
      "MDS, Conservative Dentist And Endodontist (Root Canal Specialist)",
    expertise:
    <ul class="list-disc ml-4">
    <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </li>
    
    </ul>,
    imageSrc: drvinay,
    imagePosition: "left",
    url:"/dr-vinay",
    ourdoctorsimg:ourdoctorsvinay
  },
  {
    name: "Dr. S.Kalyani Prapurna",
    experience: "11 years of experience",
    bio:
      "Dr.S.kalyani prapurna is graduated from NTR University of health sciences(Vijayawada) and specialized in the field of Laser gum and cosmetic surgeries FROM RAJIV GANDHI INSTITUTE OF HEALTH SCIENCES (Bangalore), later pursued a fellowship in Implantology from ASIAN INSTITUTE OF ADVANCED DENTISTRY(MEDVARISITY HONGKONG). ",
    education:
      "MDS, MOI, Periodontist and Implantologist (laser and cosmetic gum surgeon) ",
    expertise:
    <ul class="list-disc ml-4">
    <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </li>
    
</ul>,
    imageSrc: drkalyani,
    imagePosition: "right",
    url:"/kalyani-prapurna",
    ourdoctorsimg:ourdoctorskalyani
  },
  // Add more doctors as needed

  
  
];
const Homepage = () => {
  const blogs = useBlogData()?.allblogs.filter((blog) => blog.type === 0);
  const firstVideo = useBlogData()
    ?.allblogs.filter((blog) => blog.type === 1)
    .slice(0, 1)[0];
  const services = useServicesData()?.slice(0, 10);




  return (
    <>
      <div>
        <div className="hidden">
          <h1>Multispeciality Dental Clinic in Gachibowli</h1>
          <h2>Best Dental Clinic in Gachibowli</h2>
        </div>
        {/* doctor  */}
        <div className="home-main-banner mx-auto md:mt-[6rem] lg:mt-[8.5rem]">
          {/* {window.innerWidth < 1024 ? <BannerOne /> :  */}
          <HomeBannerSlider />
          {/* // } */}
        </div>
        {/* call back  */}
        <div className="">
          <div className="max-w-7xl container mobile-gap-x hidden" data-aos="fade-up">
            <BookingForm/>
          </div>
        </div>
        {/* call back section ends  */}

        {/* about us  section starts  */}
        <section>
        <div
            style={{ backgroundImage: `url(${aboutBg.src})` }}
            className="bg-no-repeat bg-cover"
          >
        <div className="max-w-7xl mobile-gap-x container mx-auto px-4 py-12 md:py-24">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="lg:w-2/4 space-y-6 order-2 lg:order-1">
          <div className="relative">
            <Image
              src={about.src}
              alt="Dentist examining patient"
              width={500}
              height={300}
              className="rounded-lg"
            />
          </div>
        </div>
        <div className="lg:w-1/2 space-y-6 order-1 lg:order-2">
          <p className="text-highlight font-medium flex items-center">
          <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_6561)">
<g clip-path="url(#clip1_356_6561)">
<path d="M12 6.73442C7.01299 7.29546 6.57662 7.76299 6.01558 12.75C5.45455 7.76299 4.98701 7.29546 0 6.73442C4.98701 6.17338 5.45455 5.73701 6.01558 0.75C6.57662 5.73701 7.01299 6.17338 12 6.73442Z" fill="#1E84B5"/>
</g>
</g>
<defs>
<clipPath id="clip0_356_6561">
<rect width="12" height="12" fill="white" transform="translate(0 0.75)"/>
</clipPath>
<clipPath id="clip1_356_6561">
<rect width="12" height="12" fill="white" transform="translate(0 0.75)"/>
</clipPath>
</defs>
</svg>
<span className="pl-2">ABOUT US</span></p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            <span className="text-green-500">Your Journey </span>to a Healthier <br/> Smile Begins Here
          </h2>
          <p className="text-gray-600">
            The goal of our clinic is to provide friendly, caring dentistry and the highest level of general, cosmetic, and specialist dental treatments. With dental practices throughout the world.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-2">
            <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.6875 11.5C19.6875 16.8516 15.3125 21.1875 10 21.1875C4.64844 21.1875 0.3125 16.8516 0.3125 11.5C0.3125 6.1875 4.64844 1.8125 10 1.8125C15.3125 1.8125 19.6875 6.1875 19.6875 11.5ZM8.86719 16.6562L16.0547 9.46875C16.2891 9.23438 16.2891 8.80469 16.0547 8.57031L15.1562 7.71094C14.9219 7.4375 14.5312 7.4375 14.2969 7.71094L8.4375 13.5703L5.66406 10.8359C5.42969 10.5625 5.03906 10.5625 4.80469 10.8359L3.90625 11.6953C3.67188 11.9297 3.67188 12.3594 3.90625 12.5938L7.96875 16.6562C8.20312 16.8906 8.63281 16.8906 8.86719 16.6562Z" fill="#1E84B5"/>
</svg>
<ul className="list-disc font-medium text-content pl-4">
  <li>Experienced Team</li>
</ul>
            </div>
            <div className="flex items-start space-x-2">
            <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.6875 11.5C19.6875 16.8516 15.3125 21.1875 10 21.1875C4.64844 21.1875 0.3125 16.8516 0.3125 11.5C0.3125 6.1875 4.64844 1.8125 10 1.8125C15.3125 1.8125 19.6875 6.1875 19.6875 11.5ZM8.86719 16.6562L16.0547 9.46875C16.2891 9.23438 16.2891 8.80469 16.0547 8.57031L15.1562 7.71094C14.9219 7.4375 14.5312 7.4375 14.2969 7.71094L8.4375 13.5703L5.66406 10.8359C5.42969 10.5625 5.03906 10.5625 4.80469 10.8359L3.90625 11.6953C3.67188 11.9297 3.67188 12.3594 3.90625 12.5938L7.96875 16.6562C8.20312 16.8906 8.63281 16.8906 8.86719 16.6562Z" fill="#1E84B5"/>
</svg>
<ul className="list-disc font-medium text-content pl-4">
  <li>Comprehensive Services</li>
</ul>
            </div>
            <div className="flex items-start space-x-2">
            <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.6875 11.5C19.6875 16.8516 15.3125 21.1875 10 21.1875C4.64844 21.1875 0.3125 16.8516 0.3125 11.5C0.3125 6.1875 4.64844 1.8125 10 1.8125C15.3125 1.8125 19.6875 6.1875 19.6875 11.5ZM8.86719 16.6562L16.0547 9.46875C16.2891 9.23438 16.2891 8.80469 16.0547 8.57031L15.1562 7.71094C14.9219 7.4375 14.5312 7.4375 14.2969 7.71094L8.4375 13.5703L5.66406 10.8359C5.42969 10.5625 5.03906 10.5625 4.80469 10.8359L3.90625 11.6953C3.67188 11.9297 3.67188 12.3594 3.90625 12.5938L7.96875 16.6562C8.20312 16.8906 8.63281 16.8906 8.86719 16.6562Z" fill="#1E84B5"/>
</svg>
<ul className="list-disc font-medium text-content pl-4">
  <li>State-Of-The-Art Technology</li>
</ul>
            </div>
            <div className="flex items-start space-x-2">
            <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.6875 11.5C19.6875 16.8516 15.3125 21.1875 10 21.1875C4.64844 21.1875 0.3125 16.8516 0.3125 11.5C0.3125 6.1875 4.64844 1.8125 10 1.8125C15.3125 1.8125 19.6875 6.1875 19.6875 11.5ZM8.86719 16.6562L16.0547 9.46875C16.2891 9.23438 16.2891 8.80469 16.0547 8.57031L15.1562 7.71094C14.9219 7.4375 14.5312 7.4375 14.2969 7.71094L8.4375 13.5703L5.66406 10.8359C5.42969 10.5625 5.03906 10.5625 4.80469 10.8359L3.90625 11.6953C3.67188 11.9297 3.67188 12.3594 3.90625 12.5938L7.96875 16.6562C8.20312 16.8906 8.63281 16.8906 8.86719 16.6562Z" fill="#1E84B5"/>
</svg>
<ul className="list-disc font-medium text-content pl-4">
  <li>Emergency Dental Services</li>
</ul>
            </div>
          </div>
          <a href="/about" className="pt-3">
          <button className="mt-4 flex btn-highlight text-white px-3 py-2 rounded-full font-medium hover:text-content transition-colors">
            Read More About Us
            <span className="ml-2 bg-white p-2 rounded-full">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_6588)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M1.52182 1.52191V2.28393H4.38377H7.24572L4.00287 5.52694L0.76001 8.76993L1.30045 9.3104L1.84088 9.85076L5.08388 6.60794L8.32687 3.36509V6.22704V9.08899H9.08889H9.85089V4.92444V0.759888H5.68637H1.52182V1.52191Z" fill="#1E84B5"/>
</g>
<defs>
<clipPath id="clip0_356_6588">
<rect width="10" height="10" fill="white"/>
</clipPath>
</defs>
</svg>
            </span>
          </button>
          </a>
        </div>
      </div>
    </div>
    </div>
        </section>
        {/* about us section ends  */}

              {/* meet the doctors section  */}
      <div
        style={{
          background: `url(${bg.src})`,
          backgroundSize: "100% 100%",
        }}
        className='container mx-auto max-w-screen-3xl'
      >
        <div className="max-w-6xl container py-10">

        <Heading text={"Meet The Doctors"} center={true} bgsize="180px"/>
        
        <p className="text-base text-center md:leading-6 text-gray-600 max-w-xl m-auto aos-init aos-animate" data-aos="fade-up">Explore our team of skilled specialists, dedicated to providing exceptional care across a range of medical services.
        </p>

          <div className="space-y-6 mt-4">
            {doctors.map((doctor, index) => (
              <DoctorProfileCard
                key={index}
                name={doctor.name}
                experience={doctor.experience}
                bio={doctor.bio}
                education={doctor.education}
                expertise={doctor.expertise}
                imageSrc={doctor.imageSrc}
                imagePosition={doctor.imagePosition}
                url={doctor.url}
              />
            ))}
          </div>
        </div>
      </div>
      {/* services section  */}

   <ServicesSection/>

     
      <AppointmentSection/>

      {/* appointment section ends*/}


      {/* celebrity visits section starts */}

  <section  style={{ backgroundImage: `url(${aboutBg.src})`,backgroundSize:'100%',backgroundRepeat:"repeat" }}>
  <CelebrityVisit/>
  </section>
      {/* celebrity visits section ends */}

       



        {/* Health talks section starts */}
        <section className="bg-[#F6FFF7]" >
        <HealthTalks />

        </section>

        {/* speciality section starts */}
        <section>
          <div style={{ backgroundImage: `url(${specialitybg.src})` }}>
            <div className="max-w-7xl container mobile-gap-x">
              <DentalServices/>
            </div>

          </div>
        </section>
        {/* speciality section ends */}
        {/* testimonials section  */}
        <div id="homeTestimonials" className="pt-10 " style={{ backgroundImage: `url(${aboutBg.src})` }}>
          <div
            className="testimonial max-w-7xl container pt-10 mobile-gap-x bg-no-repeat bg-center"
            style={{ backgroundImage: `url(${testimonialsBg.src})` }}
          >
            <Heading text={"Testimonials"} center={true} bgsize="180px"/>
            <p className="text-base text-center md:leading-6 text-gray-600 max-w-xl m-auto aos-init aos-animate" data-aos="fade-up">Hear from our satisfied patients about their experiences and the exceptional care they received at our clinic.</p>
            <div className="flex flex-col justify-center relative pb-10">
              <TestimonialSlide testimonials={testimonials} />
            </div>
          </div>
        </div>
        {/* blogs section  */}
        <section className="bg-[#F6FFF7] pb-10 lg:bg-left-300 xl:bg-left-150 2xl:bg-left-0" style={{ backgroundImage: `url(${blog.src})` }}>
        <BlogsSection />
        </section>
        {/* blogs section  */}
      </div>
    </>
  );
};
export default Homepage;



export function DentalServices() {
  const services = [
    { name: "DENTAL BRACES", href: "ourtreatments/dental-braces" },
    { name: "INVISALIGN", href: "ourtreatments/invisalign" },
    { name: "PEDIATRIC DENTISTRY", href: "ourtreatments/pediatric-dentisty" },
    { name: "TOOTH EXTRACTION", href: "ourtreatments/tooth-extraction" },
    { name: "ORAL SURGERY", href: "ourtreatments/oral-surgery" },
    { name: "ROOT CANAL", href: "ourtreatments/root-canal-treatment" },
  ]

  return (
    <div className="relative overflow-hidden text-white">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 justify-center">
          <div className="max-w-xl">
            <h2 className="text-2xl">Speciality Dentistry Services</h2>
            <p className="mt-4 text-sm">
            Located conveniently in the center of Gachibowli in Hyderabad, Tooth Preservers Dental Clinic is the result of the pure passion and zeal of two specialist dentists who have worked tirelessly to achieve pure innovation and advancements while adhering to the highest degree of protocol.  A Place that is easy for people in every age group to access 
            </p>
            <p className="mt-4 text-sm">
            Let it be a routine check-up, cosmetic enhancements, or specialized treatments, our experienced team is dedicated to making your experience comfortable and enjoyable. 
</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <a
                  key={service.name}
                  href={service.href}
                  className="capitalize flex items-center justify-between rounded-full bg-[#FE225D] pl-4 py-1 pr-1 text-sm font-medium transition-colors hover:bg-[#FE225D]/50"
                >
                  {service.name}
                  <div className="bg-white rounded-full p-2">
                  <svg width="16" height="16" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.68575 1C1.51179 1 1.33376 1.06042 1.20026 1.17771C0.933248 1.41228 0.933248 1.79613 1.20026 2.0307L10.3393 10.0595L1.33376 17.9711C1.06675 18.2056 1.06675 18.5895 1.33376 18.8241C1.60077 19.0586 2.0377 19.0586 2.30471 18.8241L11.7997 10.486C12.0668 10.2515 12.0668 9.86761 11.7997 9.63303L2.17525 1.17771C2.0377 1.05687 1.86376 1 1.68575 1Z" fill="black" stroke="black"/>
</svg>
</div>
                </a>
              ))}
            </div>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <Image
              alt="Dental patient receiving treatment"
              className="rounded-lg object-cover"
              height={400}
              src={dentistryservices.src}
              width={600}
            />
          </div>
        </div>
      </div>
    </div>
  )
}


export const AppointmentSection = () => {
  const [bookedSlots, setBookedSlots] = useState();
  const [formData, setFormData] = useState({
    name: "",
    Doctor: "",
    email: "",
    phone_number: "",
    date: "",
    time: "",
    datetime: "",
    notes: "",
    gender: "",
    speciality: "",
    age: ""
  });
  const handleChange = (e) => {
    handleInpChange(e, formData, setFormData, setBookedSlots);
  };
  const handleSubmit = (e) => {
    handleFormSubmit(e, formData, true);
  };
  return (
    <section className="shadow-md">
      <div
        style={{ backgroundImage: `url(${appointmentBg.src})` }}
        className="bg-no-repeat bg-cover"
      >
        <div className="pt-8">
          <div  className="max-w-5xl mx-auto mobile-gap-x">
          {/* Title Section */}
          <div className="mb-4 text-start">
            <p className="font-medium text-red-600 mb-2">Request An Appointment</p>
          </div>

          {/* Form Section */}
          <form className="flex flex-col lg:flex-row lg:items-center gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row gap-3 flex-grow justify-between lg:justify-normal">
              <input
                name="name"
                type="text"
                placeholder="Name"
                required
                className="bg-transparent border border-black text-black rounded px-3 py-2"
                onChange={handleChange}
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                className="bg-transparent border border-black text-black rounded px-3 py-2"
                onChange={handleChange}
              />
              <input
                name="phone_number"
                type="tel"
                placeholder="Number"
                required
                className="bg-transparent border border-black text-black rounded px-3 py-2"
                onChange={handleChange}
              />
            </div>
            <button className="btn-highlight font-medium rounded px-6 py-2 text-sm lg:text-base">
              Get An Appointment
            </button>
          </form>
          </div>

          {/* Contact Section */}
          <div className="mt-6">
            <p className="font-semibold px-4 py-3 bg-highlight text-white text-lg md:text-xl text-center">
              For any inquiries, please call: +91 7207271198
            </p>
          </div>

          {/* Clinic Info Section */}
          <div className="max-w-5xl mobile-gap-x mx-auto py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-semibold text-base md:text-lg">
              Tooth Preservers Dental Clinic | Best Dental Clinic In Gachibowli
            </p>
            <a href="https://maps.app.goo.gl/1ZLge7smzfiGnNjk7" target="_blank">
            <button className="px-2 py-1 bg-[#A530A4] text-white rounded text-sm lg:text-base">GET DIRECTIONS</button></a>
          </div>
        </div>
      </div>
    </section>
  );
};


export const ServicesSection = () => {
  return (
    <section style={{ backgroundImage: `url(${bgdots.src})` }}>
    <div className="max-w-5xl mobile-gap-x container mx-auto px-4 py-4 md:py-10">
      <div>

    <Heading text={"Our Services"} center={true} bgsize="180px"/>
      
      <p className="text-base text-center md:leading-6 text-gray-600 max-w-xl m-auto aos-init aos-animate" data-aos="fade-up">Our clinic provides comprehensive dental care, from cleanings to advanced cosmetic and restorative treatments for a healthy, confident smile.</p>
      </div>
      <div className="mt-4 ourservices relative" >
        <ServiceSwiper/>
</div>

      </div>

    </section>
  );
};
