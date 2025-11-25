import React from "react";
import Image from "next/image";
import Link from "next/link";
const ourDoctorsCard = ({
  imagePosition = "left",
  name,
  experience,
  bio,
  education,
  expertise,
  imageSrc,
  url
}) => {
  const isImageLeft = imagePosition === "left";

  return (
    <div className="mobile-gap-x container mx-auto max-w-screen-3xl">
      <div
      style={{background: "linear-gradient(270deg, #FCFCFC 0%, #D8F3E6 100%)"
      }}
        className={`lg:mx-24 lg:pl-10 xl:mx-0 xl:pl-0 relative md:grid grid-cols-12 bg-white max-sm:py-5 md:pt-8 px-5 rounded-lg gap-10 items-center`}
      >
        <div
          className={`${
            imagePosition === "left" ? "" : "order-last"
          } col-span-3 mb-3 md:mb-0 lg:absolute lg:left-[-15%] xl:left-[-15%]`}
          data-aos="zoom-in"
        >
          <Image src={imageSrc} alt={name} width={300} height={200}/>
        </div>
        <div className="col-span-12 lg:ml-40">
          <table className="border-spacing-y-2 border-seperate border-spacing-[7px] md:text-sm text-sm">
            <tbody className="divide-y space-y-2 border-spacing-2">
              <tr>
                <td colSpan="2" data-aos="fade-up">
                  <h2 className="md:text-2xl text-xl font-semibold text-[#444444]">
                    {name}
                  </h2>
                </td>
              </tr>
              <tr>
                <td className="py-2 font-semibold" data-aos="fade-up">Experience:</td>
                <td data-aos="fade-up">{experience}</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold" data-aos="fade-up">Bio:</td>
                <td className="line-clamp-4 md:line-clamp-none my-4" data-aos="fade-up">{bio}</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold" data-aos="fade-up">Education:</td>
                <td className="py-4" data-aos="fade-up">{education}</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold" data-aos="fade-up">Expertise Services:</td>
                <td className="line-clamp-4 md:line-clamp-none  my-4" data-aos="fade-up">{expertise}</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold" data-aos="fade-up">Timings </td>
                <td className=" my-4 flex flex-col md:flex-row" data-aos="fade-up">
                  <div className="pr-4 mb-4 md:mb-0 mr-4 border-black md:border-r border-dashed">
                    <p>
                    Monday - Saturday
                    </p>
                    <p>
                    10:00 AM - 9:00 PM
                    </p>
                  </div>
                  <div>
                  <p>
                    Monday - Saturday
                    </p>
                    <p>
                    10:00 AM - 9:00 PM
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="sm:flex sm:space-x-4 max-sm:space-y-4 my-6 max-md:pb-4">
            <Link href="/bookappointment" className="btn-highlight text-white md:px-4 px-2 md:py-2 py-1 rounded-lg shadow-md hover:bg-text-content flex items-center max-sm:text-sm">
              Make An Appointment{" "}
              <span className="ml-1 inline-block">
              <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_7253)">
<g clip-path="url(#clip1_356_7253)">
<path d="M14.8004 6.46267L10.0276 10.9627C9.89901 11.0798 9.72677 11.1446 9.54801 11.1431C9.36921 11.1416 9.19821 11.0741 9.07179 10.9549C8.9454 10.8356 8.8737 10.6744 8.87211 10.5059C8.87057 10.3373 8.93931 10.1749 9.06351 10.0537L12.6724 6.65102H0.681823C0.500996 6.65102 0.327569 6.58331 0.199702 6.46275C0.071835 6.34219 0 6.17869 0 6.00817C0 5.83768 0.071835 5.67418 0.199702 5.55362C0.327569 5.43306 0.500996 5.36531 0.681823 5.36531H12.6724L9.06351 1.96268C8.99837 1.90338 8.94643 1.83244 8.91069 1.75401C8.87499 1.67558 8.85617 1.59122 8.85536 1.50586C8.85459 1.42051 8.87181 1.33586 8.9061 1.25685C8.94039 1.17785 8.99104 1.10607 9.05503 1.04571C9.11906 0.985352 9.19517 0.937617 9.279 0.905293C9.36279 0.87297 9.45257 0.856705 9.54309 0.857446C9.63364 0.858188 9.72309 0.875923 9.80627 0.909614C9.88946 0.943306 9.96471 0.992279 10.0276 1.05368L14.8004 5.55367C14.9282 5.67422 15 5.83772 15 6.00817C15 6.17865 14.9282 6.34211 14.8004 6.46267Z" fill="white"/>
</g>
</g>
<defs>
<clipPath id="clip0_356_7253">
<rect width="15" height="11" fill="white" transform="translate(0 0.5)"/>
</clipPath>
<clipPath id="clip1_356_7253">
<rect width="15" height="10.2857" fill="white" transform="translate(0 0.857422)"/>
</clipPath>
</defs>
</svg>

              </span>
            </Link>
            <Link href={url} className="bg-[#A530A4] text-white md:px-4 px-2 md:py-2 py-1 rounded-lg shadow-md hover:text-content flex items-center max-sm:text-sm">
              
              View More{" "}
              <span className="ml-1 inline-block">
              <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_7253)">
<g clip-path="url(#clip1_356_7253)">
<path d="M14.8004 6.46267L10.0276 10.9627C9.89901 11.0798 9.72677 11.1446 9.54801 11.1431C9.36921 11.1416 9.19821 11.0741 9.07179 10.9549C8.9454 10.8356 8.8737 10.6744 8.87211 10.5059C8.87057 10.3373 8.93931 10.1749 9.06351 10.0537L12.6724 6.65102H0.681823C0.500996 6.65102 0.327569 6.58331 0.199702 6.46275C0.071835 6.34219 0 6.17869 0 6.00817C0 5.83768 0.071835 5.67418 0.199702 5.55362C0.327569 5.43306 0.500996 5.36531 0.681823 5.36531H12.6724L9.06351 1.96268C8.99837 1.90338 8.94643 1.83244 8.91069 1.75401C8.87499 1.67558 8.85617 1.59122 8.85536 1.50586C8.85459 1.42051 8.87181 1.33586 8.9061 1.25685C8.94039 1.17785 8.99104 1.10607 9.05503 1.04571C9.11906 0.985352 9.19517 0.937617 9.279 0.905293C9.36279 0.87297 9.45257 0.856705 9.54309 0.857446C9.63364 0.858188 9.72309 0.875923 9.80627 0.909614C9.88946 0.943306 9.96471 0.992279 10.0276 1.05368L14.8004 5.55367C14.9282 5.67422 15 5.83772 15 6.00817C15 6.17865 14.9282 6.34211 14.8004 6.46267Z" fill="white"/>
</g>
</g>
<defs>
<clipPath id="clip0_356_7253">
<rect width="15" height="11" fill="white" transform="translate(0 0.5)"/>
</clipPath>
<clipPath id="clip1_356_7253">
<rect width="15" height="10.2857" fill="white" transform="translate(0 0.857422)"/>
</clipPath>
</defs>
</svg>

              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ourDoctorsCard;
