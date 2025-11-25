"use client";

import SocialIcons from "../header/SocialIcons";
import PageLinks from "../header/PageLinks";

import FooterBg from "../../assets/images/footer/footer-bg.png";
import Footerborderlogo from "../../assets/images/footer/footer-logo-with-border.png";


import Topscroll from "../common/TopScroll";

import Link from "next/link";
import { usePathname } from "next/navigation";
import footerlogo from "../../assets/images/footer/footer-logo.png";
import Image from "next/image";

import phoneWhite from '../../assets/images/footer/phone-white.svg'
import findDoctor from '../../assets/images/footer/findDoctor.svg'
import locationIcon from '../../assets/images/footer/locationIcon2.svg'
import whatsappIcon from '../../assets/images/footer/whatsappIcon2.svg'


const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Doctors", href: "/our-doctors" },
  { name: "Our Treatment", href: "/ourtreatments" },
  { name: " Before – After ", href: "/before-after" },
  { name: "Health Talk", href: "/healthTalk" },
  { name: "Blogs", href: "/blogs" },
  { name: "Patient & Visitors", href: "/patientsVisitors" },
  { name: "Contact", href: "/privacyPolicy" },

];




const Footer = () => {
  const router = usePathname();
  const currentUrl = router;
  return (
    <div id="footer">
      <Topscroll />

  <footer className="bg-[#20536B] text-white" style={{ backgroundImage: `url(${FooterBg.src})` }}>
    
    <div className="max-w-5xl container mobile-gap-x py-5 md:py-10 lg:py-20 relative">
    <div className="absolute hidden md:block  md:left-[20%] md:top-[-37px] lg:left-[25%] z-1">
      <img src={Footerborderlogo.src} alt="footer logo" className="w-30 h-20 mx-auto" />
    </div>
<div className="flex flex-col md:flex-row">
      <div className="md:mr-4 mb-8 md:mb-0  md:w-1/2">
        <p className="text-white p-4 pb-6 border border-dashed rounded text-sm md:text-lg leading-7 relative">
        Our essential goal is to convey the best dental care to patients. This involves offering many dental treatments, including preventive, restorative, and cosmetic treatments, at an affordable price and ensuring that these treatments are performed by skilled and knowledgeable dental specialists.        <a  href="tel:+917207271198"><span className="font-semibold absolute left-[25%] bottom-[-16px] md:bottom-[-16px] md:left-[33%]   px-4 text-lg py-1 rounded-full bg-[#29B473]" >+91 72072 71198</span></a>
        </p>
      </div>

      <div className="md:w-1/2">
      <iframe className="rounded w-full" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.332709050449!2d78.36059267487018!3d17.443782701178637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f9a1bd78e9%3A0xf8cca68c2678ba4c!2sTooth%20Preservers%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1729345121248!5m2!1sen!2sin" height="230" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>
      </div>
      <div className="justify-center lg:flex items-center border py-3 my-6  border-x-0">
              <div className="text-[#4CFF00] text-base font-medium">Quick Links </div>
              <PageLinks
                links={quickLinks}
                size={typeof window !== 'undefined' && window.innerWidth <= 768 ? 'base' : 'base'}
                space="4"
              />
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
         
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
            <div className="mb-6">
          <Image
                  width={300}
                  height={100}
                  className=""
                  src={footerlogo.src}
                  alt="Tooth Preservers"
                />         
                 </div>
                 
              <h3 className="font-medium mb-2 text-[#4CFF00] text-center">Working Hours</h3>
              <div className="text-white flex flex-row justify-center border-b border-dashed pb-3">
              <div>
              <p className="font-semibold">Tuesday</p>
              <p>Wednesday</p>
              <p>Thursday</p>
              <p>Friday</p>
              <p>Saturday</p>
              <p>Sunday</p>
              <p>Monday</p>
              </div>
              <div className="pl-4 ">
              <p className="font-semibold">Closed</p>
              <p>9:30 am - 9 pm</p>
              <p>9:30 am - 9 pm</p>
              <p>9:30 am - 9 pm</p>
              <p>9:30 am - 9 pm</p>
              <p>9:30 am - 9 pm</p>
              <p>9:30 am - 9 pm</p>


              </div>
              
              </div>
              <div className="flex justify-center pt-4">
         <SocialIcons/>

              </div>
            </div>
            <div>
              <h3 className="font-medium mb-2 text-[#FF85DF] border-b w-1/2 border-[#FF85DF] mt-6">Useful Links</h3>
              <ul className="list-disc">
                <li><a href="/best-dental-hospital-in-hyderabad" className="hover:underline">Best Dental Clinics <br/> Hospitals in Hyderabad</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2 text-[#FF85DF] border-b w-1/2 border-[#FF85DF] mt-6">Contact Us</h3>
              <address className="not-italic">
                <p className="flex mb-2">
                <svg  className="mr-2" width="50" height="24" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.5455 7.85714C14.5455 6.15218 13.8558 4.51705 12.6283 3.31146C11.4008 2.10587 9.73596 1.42857 8 1.42857C6.26404 1.42857 4.59918 2.10587 3.37166 3.31146C2.14415 4.51705 1.45455 6.15218 1.45455 7.85714C1.45455 10.4943 3.60291 13.9314 8 18.0486C12.3971 13.9314 14.5455 10.4943 14.5455 7.85714ZM8 20C2.66618 15.2386 0 11.19 0 7.85714C0 5.7733 0.842855 3.7748 2.34315 2.3013C3.84344 0.827804 5.87827 0 8 0C10.1217 0 12.1566 0.827804 13.6569 2.3013C15.1571 3.7748 16 5.7733 16 7.85714C16 11.19 13.3338 15.2386 8 20Z" fill="white"/>
<path d="M8 10.4C8.63652 10.4 9.24697 10.1471 9.69706 9.69706C10.1471 9.24697 10.4 8.63652 10.4 8C10.4 7.36348 10.1471 6.75303 9.69706 6.30294C9.24697 5.85286 8.63652 5.6 8 5.6C7.36348 5.6 6.75303 5.85286 6.30294 6.30294C5.85286 6.75303 5.6 7.36348 5.6 8C5.6 8.63652 5.85286 9.24697 6.30294 9.69706C6.75303 10.1471 7.36348 10.4 8 10.4ZM8 12C6.93913 12 5.92172 11.5786 5.17157 10.8284C4.42143 10.0783 4 9.06087 4 8C4 6.93913 4.42143 5.92172 5.17157 5.17157C5.92172 4.42143 6.93913 4 8 4C9.06087 4 10.0783 4.42143 10.8284 5.17157C11.5786 5.92172 12 6.93913 12 8C12 9.06087 11.5786 10.0783 10.8284 10.8284C10.0783 11.5786 9.06087 12 8 12Z" fill="white"/>
</svg>
                  1-13/2, 2nd Floor, Gachibowli Rd, Above ICICI Bank, P Janardhan Reddy Nagar, Gachibowli, Hyderabad
                </p>
                <div className="flex items-center">
                <svg width="17" height="21" viewBox="0 0 17 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.80179 6.21571C1.50413 4.25165 2.89007 2.48446 5.00726 1.83603C5.38317 1.72097 5.78882 1.75367 6.14146 1.92744C6.49409 2.10122 6.76714 2.40299 6.90491 2.77118L7.58382 4.58368C7.69297 4.87524 7.71254 5.19275 7.64002 5.49551C7.5675 5.79826 7.40619 6.07245 7.17679 6.2829L5.15726 8.13525C5.05747 8.22661 4.98312 8.34232 4.94149 8.47106C4.89985 8.59979 4.89237 8.73713 4.91976 8.86962L4.93773 8.95087L4.98773 9.15478C5.03226 9.32665 5.09944 9.56884 5.19398 9.8579C5.38148 10.4321 5.6807 11.204 6.12601 11.9751C6.57132 12.7462 7.09007 13.3915 7.4932 13.8407C7.70333 14.0744 7.92277 14.2996 8.15101 14.5157L8.21351 14.5735C8.31452 14.663 8.43699 14.7248 8.56897 14.7528C8.70095 14.7809 8.83796 14.7743 8.96663 14.7337L11.5807 13.911C11.8777 13.8177 12.1958 13.8152 12.4943 13.9038C12.7927 13.9925 13.0578 14.1683 13.2557 14.4087L14.4924 15.9102C15.008 16.5352 14.9471 17.454 14.3541 18.0063C12.7338 19.5165 10.5057 19.8267 8.9557 18.5798C7.05626 17.047 5.45466 15.1782 4.2307 13.0665C2.99774 10.9555 2.17372 8.6319 1.80179 6.21571ZM6.55648 8.97196L8.23304 7.43446C8.69185 7.01355 9.01446 6.46518 9.15951 5.85967C9.30455 5.25417 9.26541 4.61914 9.0471 4.03603L8.36741 2.22353C8.09013 1.483 7.54086 0.876102 6.83158 0.526544C6.1223 0.176986 5.30641 0.111085 4.55023 0.342277C1.92132 1.14775 -0.189618 3.50478 0.257257 6.44931C0.658401 9.06017 1.54816 11.572 2.87991 13.8532C4.20007 16.1304 5.92745 18.1457 7.97601 19.7985C10.3002 21.6657 13.4049 21.029 15.4198 19.1501C15.9966 18.6129 16.3467 17.8759 16.3985 17.0894C16.4503 16.3029 16.2 15.5263 15.6987 14.9181L14.4619 13.4165C14.0662 12.9356 13.5358 12.5839 12.9387 12.4065C12.3417 12.2292 11.7053 12.2343 11.1112 12.4212L8.94163 13.104C8.8445 13.0041 8.74942 12.9023 8.65648 12.7985C8.21045 12.3054 7.81595 11.7679 7.47913 11.1946C7.15086 10.6162 6.88254 10.0057 6.67835 9.37275C6.63499 9.24026 6.59435 9.1069 6.55648 8.97275" fill="white"/>
</svg>

                <span className="w-100 py-1 px-2 border-b border-t border-dashed">
                  +91 72072 71198
                </span>
                </div>
                <p className="flex mt-2 items-center">
                <svg className="mr-2" width="16" height="14" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2 16C1.45 16 0.979333 15.8043 0.588 15.413C0.196667 15.0217 0.000666667 14.5507 0 14V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196666 1.45067 0.000666667 2 0H18C18.55 0 19.021 0.196 19.413 0.588C19.805 0.98 20.0007 1.45067 20 2V14C20 14.55 19.8043 15.021 19.413 15.413C19.0217 15.805 18.5507 16.0007 18 16H2ZM10 9L2 4V14H18V4L10 9ZM10 7L18 2H2L10 7ZM2 4V2V14V4Z" fill="white"/>
</svg>
                  toothpreservers@gmail.com
                </p>
              </address>
            </div>
          </div>
        </div>

    </div>
    <p className="lg:flex mobile-gap-x items-center justify-center font-medium text-sm pb-6 mb-14 md:mb-0">
    ©2024Tooth Preservers Dental Clinic All Rights Reserved | Designed & Managed <br/> <Link href={"https://klads.co.in/"} target="_blank" className="hover:text-highlight hover:underline text-[#F6FF00] pl-2"> KL ADS INDIA PVT LTD</Link> 
      </p>
  </footer>
        {/* Fixed Mobile Footer */}
        <div className="fixed z-10 bottom-0 left-0 right-0 bg-highlight p-2 shadow-lg flex justify-around text-white md:hidden">
      <a href='/bookappointment'>
        <button className="flex flex-col items-center" >
      <img alt="phone white" src={phoneWhite.src}  height={20} width={20}/>
          <span className="text-xs pt-2">Appointment</span>
        </button>
        </a>
        <a
          href="https://wa.me/+917207271198"
          target="_blank"
          rel="noopener noreferrer"
        >        <button className="flex flex-col items-center">
        <img alt="whatsapp icon" src={whatsappIcon.src}  height={20} width={20}/>
        <span className="text-xs pt-2">Enquiry Now</span>
        </button>
        </a>
        <a href='/our-doctors'>
        <button className="flex flex-col items-center">
        <img alt="Find a Doctor" src={findDoctor.src}  height={20} width={20}/>
          <span className="text-xs pt-2">Find a Doctor</span>
        </button>
        </a>
        <a href='https://maps.app.goo.gl/DEchhpVy5GAbHVCi8' target='_blank'>
        <button className="flex flex-col items-center">
        <img alt="Location" src={locationIcon.src}  height={20} width={20}/>
          <span className="text-xs pt-2">Location</span>
        </button>
        </a>
      </div>
    </div>
  );
};
export default Footer;
