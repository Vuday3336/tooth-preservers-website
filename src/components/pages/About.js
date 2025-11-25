"use client";
import { useEffect } from "react";
import banner from "../../assets/images/banners/about-us.png";
import abuotdental from "../../assets/images/about/about-dental.png";
import rightTechnique from "../../assets/images/about/right-technique.png";
import HowWeAre from "../../assets/images/about/how-we-are.png";
import kalyani from "../../assets/images/about/kalyani.png";
import vinay from "../../assets/images/about/drvinay.jpeg";
import aboutBg from "../../assets/images/landing/bgdots.png";

import Heading from "../common/Heading";
import "react-tabs-scrollable/dist/rts.css";
import {
  IconClockFilled,
  IconLocationFilled,
  IconMailFilled,
  IconPhoneFilled,
} from "@tabler/icons-react";
import Link from "next/link";
import CelebrityVisit from "../CelebrityVisit";
import CallUs from "../footer/CallUs";

const About = () => {
  return (
    <>
    <div className="hidden">
      <h1>Best Dental Clinic in Gachibowli</h1>
      <h2>Dental Hospital in Gachibowli</h2>
    </div>
      <section className="md:mt-24 xl:mt-24 xl:pt-10">
        <img src={banner.src} className="w-full " data-aos="zoom-in" />
      </section>
      <div className="flex flex-col max-md:flex-col-reverse" style={{ backgroundImage: `url(${aboutBg.src})` }}>

        <section className="max-w-7xl container mobile-space-x lg:px-40" style={{background: "linear-gradient(90deg, #0E3332 0%, #1F6211 100%);"}}>
        <div className="border-2 border-[#7d3b1f]"></div>

          <div className="flex flex-col md:flex-row justify-around mx-auto text-white space-y-6 md:space-y-0" >

            {/* New Patients Section */}
            <div className="flex-1 p-4 border-r-4 border-[#8B8B8B14]">
              <h3 className="text-xl font-medium" data-aos="zoom-in">
                <span className="text-[#EB5E21]">|</span> New Patients
              </h3>
              <p className="mt-2 text-sm" data-aos="zoom-in">Accept New Patients Here....</p>
              <div className="mt-4" data-aos="zoom-in">
                <Link className="mt-4 bg-[#EB5E21] text-white py-2 px-4 rounded-full" href="tel:+917207271198">
                  Call Us
                </Link>
              </div>
            </div>

            {/* Check Up Timings Section */}
            <div className="flex-1 p-4 border-r-4 border-[#8B8B8B14]">
              <h3 className="text-xl font-medium" data-aos="zoom-in">
                <span className="text-[#EB5E21]">|</span> Check Up Timings
              </h3>
              <div className="mt-2 text-sm" data-aos="zoom-in">
                <p className="flex items-center text-sm font-light" data-aos="zoom-in">
                  <IconClockFilled className="mr-2" /> Monday-Sunday (9:30 AM To 9:00 PM)
                </p>
                <p className="flex items-center text-sm font-light mt-1" data-aos="zoom-in">
                  <IconClockFilled className="mr-2" /> Tuesday (Closed)
                </p>
              </div>
            </div>
            {/* Contact Info Section */}
            <div className="flex-1 p-4">
              <h3 className="text-xl font-medium" data-aos="zoom-in">
                <span className="text-[#EB5E21]">|</span> Contact Info
              </h3>
              <div className="mt-2 text-sm" data-aos="zoom-in">
                <p className="flex items-start text-sm font-light" data-aos="zoom-in">
                  <IconLocationFilled className="mr-2" />
                  2nd Floor, Gachibowli Rd, above ICICI Bank, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032
                </p>
                <a href="mailto:sriswasthagastroclinic@gmail.com" className="flex items-center text-sm font-light mt-2 hover:text-highlight hover:font-medium" data-aos="zoom-in">
                  <IconMailFilled className="mr-2" /> toothpreservers@gmail.com
                </a>
                <a href="tel:072072 71198" className="flex items-center text-sm font-light mt-1 hover:text-highlight hover:font-medium" data-aos="zoom-in">
                  <IconPhoneFilled className="mr-2" /> <span>072072 71198</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How we are starts  */}
        <section>
          <div className="mt-10">
        <Heading text={"How We Are"} center={true} bgsize="180px"/>
        </div>

          <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10 mobile-gap-x max-lg:mt-5">
            
            <div className="lg:space-y-6 leading-8">
              <p className="leading-7 lg:text-lg lg:font-medium" data-aos="zoom-in">
              Located conveniently in the center of Gachibowli in Hyderabad, Tooth Preservers Dental Clinic is the result of the pure passion and zeal of two specialist dentists who have worked tirelessly to achieve pure innovation and advancements while adhering to the highest degree of protocol.  A Place that is easy for people in every age group to access 
</p>             
<p className="leading-7 lg:text-lg lg:font-medium" data-aos="zoom-in">
Let it be a routine check-up, cosmetic enhancements, or specialized treatments, our experienced team is dedicated to making your experience comfortable and enjoyable. 

</p>
 </div>
            <div data-aos="zoom-in">
              <img src={HowWeAre.src} className="py-10" />
            </div>
          </div>
        </section>
        {/* How we are ends  */}
      </div>
      {/* our vision starts  */}
      <section className="bg-[#F2FDFF]">
        <div className="md:flex gap-20 p-6 max-w-5xl text-center mx-auto">
          <div className="md:w-1/2 mb-4 lg:mb-0">
            <div data-aos="zoom-in">
            <svg className="mx-auto" width="60" height="60" viewBox="0 0 78 53" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M39 15.9C36.1791 15.9 33.4737 17.0168 31.479 19.0047C29.4842 20.9926 28.3636 23.6887 28.3636 26.5C28.3636 29.3113 29.4842 32.0074 31.479 33.9953C33.4737 35.9832 36.1791 37.1 39 37.1C41.8209 37.1 44.5263 35.9832 46.521 33.9953C48.5158 32.0074 49.6364 29.3113 49.6364 26.5C49.6364 23.6887 48.5158 20.9926 46.521 19.0047C44.5263 17.0168 41.8209 15.9 39 15.9ZM39 44.1667C34.2984 44.1667 29.7894 42.3054 26.4649 38.9922C23.1404 35.6791 21.2727 31.1855 21.2727 26.5C21.2727 21.8145 23.1404 17.3209 26.4649 14.0078C29.7894 10.6946 34.2984 8.83333 39 8.83333C43.7016 8.83333 48.2106 10.6946 51.5351 14.0078C54.8596 17.3209 56.7273 21.8145 56.7273 26.5C56.7273 31.1855 54.8596 35.6791 51.5351 38.9922C48.2106 42.3054 43.7016 44.1667 39 44.1667ZM39 0C21.2727 0 6.13364 10.9887 0 26.5C6.13364 42.0113 21.2727 53 39 53C56.7273 53 71.8664 42.0113 78 26.5C71.8664 10.9887 56.7273 0 39 0Z" fill="#13A400"/>
</svg>

            </div>
            <h3 className="text-theme text-2xl font-medium" data-aos="zoom-in">
              Our Vision
            </h3>
            <p className="py-3 " data-aos="zoom-in">
            We aim to instruct and bring issues about oral health and hygiene practices to light. We conduct oral health campaigns, give instructive materials, and offer guidance to patients on maintaining appropriate dental care routines at home.          
                 </p>
                 <p className="py-2 " data-aos="zoom-in">
                 We prioritize patient satisfaction by providing a comfortable and welcoming climate. This includes amicable staff, minimal waiting times, clear correspondence, and personalized attention to every patient. We often emphasize ongoing professional development for our staff. This includes staying up to date with the latest advancements in dental technology, techniques, and treatments. 
                 </p>

          </div>
          <div className="md:w-1/2">
            <div data-aos="zoom-in">
            <svg className="mx-auto mb-3" width="50" height="50" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M45.002 1.4913C44.9182 1.15356 44.7462 0.844143 44.5036 0.594699C44.2609 0.345256 43.9564 0.164743 43.6211 0.0716289C43.2858 -0.0214851 42.9318 -0.0238579 42.5953 0.0647532C42.2588 0.153364 41.9519 0.329778 41.7059 0.575947L33.8488 8.43309C33.6091 8.67322 33.4358 8.97131 33.3456 9.29833C33.2554 9.62535 33.2515 9.97015 33.3341 10.2992L34.7484 15.972C34.7298 15.9901 34.7115 16.0084 34.6934 16.027L25.3002 25.4202C24.7797 25.9788 24.4964 26.7175 24.5099 27.4809C24.5233 28.2442 24.8326 28.9725 25.3724 29.5123C25.9122 30.0522 26.6405 30.3614 27.4039 30.3748C28.1672 30.3883 28.9059 30.105 29.4645 29.5845L38.8656 20.1952C38.8841 20.1758 38.9025 20.1562 38.9206 20.1363L44.5895 21.5545C44.9185 21.6372 45.2633 21.6332 45.5903 21.543C45.9173 21.4528 46.2154 21.2795 46.4555 21.0399L54.3127 13.1827C54.5599 12.9369 54.7372 12.6297 54.8264 12.2926C54.9156 11.9556 54.9135 11.6009 54.8203 11.265C54.7271 10.929 54.5462 10.6239 54.2962 10.381C54.0461 10.1381 53.7358 9.96612 53.3973 9.88273L46.6834 8.20916L45.002 1.4913ZM28.6277 2.98416C28.6817 3.76347 28.424 4.53232 27.9112 5.12167C27.3985 5.71102 26.6727 6.07264 25.8934 6.12702C21.7888 6.41147 17.8522 7.86829 14.5512 10.3244C11.2503 12.7804 8.72383 16.1325 7.27203 19.9823C5.82023 23.8321 5.50415 28.0177 6.36132 32.0418C7.2185 36.066 9.21291 39.7595 12.1076 42.6834C15.0022 45.6074 18.6754 47.6389 22.6908 48.5365C26.7061 49.4342 30.8947 49.1602 34.7589 47.7473C38.6231 46.3343 42.0004 43.8417 44.4896 40.5656C46.9788 37.2896 48.4751 33.3678 48.8009 29.2663C48.8629 28.4869 49.232 27.7641 49.8269 27.2569C50.4218 26.7496 51.1939 26.4995 51.9732 26.5615C52.7526 26.6235 53.4754 26.9925 53.9826 27.5875C54.4899 28.1824 54.74 28.9544 54.6781 29.7338C54.2623 34.9597 52.3552 39.9563 49.1832 44.1302C46.0112 48.304 41.7078 51.4796 36.7841 53.2797C31.8605 55.0797 26.5236 55.4285 21.4076 54.2847C16.2915 53.1408 11.6113 50.5524 7.92308 46.8269C4.23482 43.1014 1.69353 38.3955 0.601112 33.2682C-0.491302 28.1409 -0.0889137 22.8078 1.76047 17.9025C3.60985 12.9972 6.8285 8.72584 11.034 5.59595C15.2395 2.46606 20.2551 0.609192 25.4848 0.245947C26.2641 0.191974 27.033 0.449685 27.6223 0.962422C28.2117 1.47516 28.5733 2.20488 28.6277 2.98416ZM25.9877 15.9445C26.1289 16.3049 26.1977 16.6895 26.1902 17.0765C26.1826 17.4634 26.099 17.8451 25.9439 18.1997C25.7889 18.5543 25.5655 18.8749 25.2865 19.1431C25.0075 19.4114 24.6785 19.622 24.3181 19.7631C23.0296 20.2685 21.8875 21.087 20.9948 22.1446C20.1022 23.2022 19.4871 24.4656 19.2053 25.8206C18.9235 27.1755 18.9838 28.5794 19.3807 29.9052C19.7777 31.2311 20.4987 32.4371 21.4788 33.4143C22.4588 34.3915 23.6669 35.109 24.9939 35.5021C26.3209 35.8952 27.7249 35.9514 29.0791 35.6656C30.4332 35.3798 31.6948 34.7611 32.7498 33.8654C33.8048 32.9696 34.62 31.8251 35.1216 30.5352C35.2619 30.1746 35.4719 29.8452 35.7396 29.5657C36.0072 29.2862 36.3273 29.0622 36.6815 28.9064C37.0357 28.7507 37.4172 28.6662 37.804 28.6578C38.1909 28.6495 38.5756 28.7174 38.9363 28.8577C39.2969 28.9981 39.6263 29.208 39.9058 29.4757C40.1853 29.7433 40.4093 30.0634 40.5651 30.4176C40.7208 30.7719 40.8053 31.1533 40.8137 31.5402C40.822 31.927 40.7541 32.3118 40.6138 32.6724C39.757 34.8751 38.3647 36.8295 36.5628 38.3589C34.761 39.8884 32.6063 40.9446 30.2937 41.4322C27.9811 41.9198 25.5834 41.8234 23.3175 41.1516C21.0515 40.4798 18.9887 39.2539 17.3155 37.5846C15.6423 35.9153 14.4116 33.8554 13.7345 31.591C13.0573 29.3266 12.9553 26.9292 13.4374 24.6154C13.9196 22.3017 14.9708 20.1446 16.496 18.3391C18.0212 16.5337 19.9724 15.1369 22.173 14.2749C22.9004 13.991 23.7106 14.0074 24.4258 14.3204C25.1411 14.6335 25.7028 15.2176 25.9877 15.9445Z" fill="#13A400"/>
</svg>

            </div>
            <h3 className="text-theme text-2xl font-medium" data-aos="zoom-in">
              Our Mission
            </h3>
            <p className="py-3" data-aos="zoom-in">
            We have a mission to reward the community. We partake in school oral health programs, organize free dental camps for underprivileged individuals, or collaborate with local organizations to give dental care to those in need. We endeavour to maintain high ethical standards, respecting patient confidentiality, providing transparent treatment plans and pricing, and adhering to professional guidelines and regulations.
            </p>
                      </div>
        </div>
      </section>
      <section>
        <img src={abuotdental.src} />
      </section>
      {/* our doctors section start  */}
      <section className=" bg-[#EFF8FF] py-10 lg:py-20">
        <Heading text={"Our Doctors"} center={true} bgsize="180px"/>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 items-baseline gap-10 md:gap-20">
          <div className="col-span-1 flex flex-col items-center" data-aos="zoom-in">
            <a href="/kalyani-prapurna">
            <div className="w-[300px] pt-10 mb-3">
            <img src={kalyani.src} className="w-100 h-100" />
            </div>
            <div>
              <h2 className="text-[#EB5E21] text-2xl font-semibold" data-aos="zoom-in">
              Dr. S.Kalyani Prapurna
              </h2>
              <p className="text-[#39657D]" data-aos="zoom-in">	MDS MOI Periodontist and Implantologist
              </p>
              <p className="text-[#39657D]" data-aos="zoom-in">(Laser And Cosmetic Gum Surgeon)</p>

            </div>
            </a>
          </div>
          <div className="col-span-1 flex flex-col items-center" data-aos="zoom-in">
          <a href="/dr-vinay">
          <div className="w-[300px] lg:pt-10 mb-3">
            <img src={vinay.src} className="w-100 h-100" />
            </div>
            <div>
              <h2 className="text-[#EB5E21] text-2xl font-semibold" data-aos="zoom-in">
              Dr. V. Vinay
              </h2>
              <p className="text-[#39657D]" data-aos="zoom-in">
              MDS Conservative Dentist And
              </p>
              <p className="text-[#39657D]" data-aos="zoom-in">
             Endodontist (Root Canal Specialist)
              </p>
            </div>
          </a>
          </div>
        </div>
      </section>
      {/* right technique starts  */}
      <div className="grid lg:grid-cols-2 py-12 max-w-5xl mx-auto p-4 lg:gap-12 items-center relative" style={{ backgroundImage: `url(${aboutBg.src})` }}>
        <div className="md:flex items-center justify-center " data-aos="zoom-in">
          
          <img src={rightTechnique.src} className="" />
          <div className="text-2xl md:text-3xl lg:text-4xl font-medium md:absolute top-4 whitespace-nowrap md:left-[50%] lg:left-[72%] max-sm:mt-4" data-aos="zoom-in">
            <h1>Train with the Right</h1>
            <h1>Technique</h1>
            <h1 className="text-red-500" data-aos="zoom-in">
              For Best
            </h1>
          </div>
        </div>
        <div className="md:mt-10 lg:mt-20" data-aos="zoom-in">
          <p className="mb-2" data-aos="zoom-in">
          Our motto is built on five pillars: Precision, Perfection, Prevention, Preservation, and Personalized Care. We are committed to delivering exceptional dental treatments that prioritize your oral health and overall well-being.
          </p>
          <p className="mb-2" data-aos="zoom-in">
          At Tooth Preservers, precision means meticulous attention to every detail in procedure. We strive for perfection in our treatments, ensuring the best end results. Prevention is the heart of our philosophy; With our extremely knowledgeable and experienced doctors we believe in suggesting our patients all the dental issues they are prone to well in advance. We also focus on the preservation of your natural teeth, using the latest techniques and equipment  to keep your smile beautiful and functional.
          </p>
          <p className="mb-2" data-aos="zoom-in">
          Finally, our personalized care approach ensures that each patient receives tailored treatment that meets their unique needs. Experience the difference with us and let us help you achieve the smile you’ve always wanted!
          </p>
          
        </div>
      </div>
      {/* right technique ends  */}
      
      <section style={{ backgroundImage: `url(${aboutBg.src})` }}>
        <CelebrityVisit/>
      </section>

      <section style={{ backgroundImage: `url(${aboutBg.src})` }}>
        <CallUs/>
      </section>
    </>
  );
};

export default About;
