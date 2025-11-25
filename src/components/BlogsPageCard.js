import React, { useState } from "react";
import { useBlogData } from "../controller/blogDataContext";
import { IconChevronRight, IconPlayerPlayFilled } from "@tabler/icons-react";
import MonthFormat from "./MonthFormat";
import calender from "../assets/images/icons/calender.png"
import Link from "next/link";
import { ASSET_URL } from "@/services/api";
import FormatHtml from "./FormatHtml";
import DateFormat from "./DateFormat";

const BlogsPageCard = ({ blogData, slider }) => {
  const [isHovering, setIsHovering] = useState(false);
  const doctorData = useBlogData()?.doctors.filter(
    doctor => doctor._id == blogData.doctorid
  )[0];

  return (
    <Link href={blogData?.Image ? `/blog/${blogData?.slug_name}` : blogData?.video_link ? blogData?.video_link : ""}
      target={blogData?.Image ? "" : "_blank"}
      className={`mb-10 bg-white rounded-lg shadow-blog flex flex-col justify-between transform transition-transform duration-300 hover:scale-105 ${slider && "m-1"}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className={slider && "m-2"}>
        {blogData?.Image ? (
          <img
            src={ASSET_URL + blogData?.Image}
            alt="Medical Experts"
            className={`w-full rounded-lg h-36 object-cover`}
          />
        ) : (
          <iframe
            className="w-full p-3 pb-0 h-auto rounded-lg"
            src={blogData.video_link}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        )}

<div className={`mt-1 relative ${!slider ? "px-3" : ""}`}>
          <h1 className=" me-2 line-clamp-2 font-medium ">
            {blogData?.title}
          </h1>
          {isHovering && (
            <span className="absolute whitespace-normal px-2 py-1 bg-black text-white text-xs rounded-lg -mt-8 max-w-xs">
              {blogData?.title}
            </span>
          )}
        </div>
        
        {(slider && blogData?.description) &&
        <div className={`line-clamp-3 mt-3 text-sm ${!slider ? "mx-3" : ""} text-[#606060] text-sm`}>
          <FormatHtml htmlString={blogData?.description} />
        </div>}
      </div>
      <div className="flex px-3 pb-3 items-center mt-2 justify-between">
        <p className="font-medium text-nowrap flex items-center text-gray-500">
        <svg className="me-2" width="14" height="14" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.82205 0C4.97985 0 5.13119 0.0626873 5.24278 0.174271C5.35436 0.285856 5.41705 0.437196 5.41705 0.595V1.70765H11.8065V0.60265C11.8065 0.444846 11.8692 0.293506 11.9808 0.181921C12.0924 0.0703373 12.2437 0.00765 12.4015 0.00765C12.5593 0.00765 12.7106 0.0703373 12.8222 0.181921C12.9338 0.293506 12.9965 0.444846 12.9965 0.60265V1.70765H15.3C15.7507 1.70765 16.183 1.88664 16.5018 2.20527C16.8206 2.5239 16.9998 2.95608 17 3.4068V15.3008C16.9998 15.7516 16.8206 16.1838 16.5018 16.5024C16.183 16.821 15.7507 17 15.3 17H1.7C1.24928 17 0.817006 16.821 0.498219 16.5024C0.179431 16.1838 0.00022536 15.7516 0 15.3008L0 3.4068C0.00022536 2.95608 0.179431 2.5239 0.498219 2.20527C0.817006 1.88664 1.24928 1.70765 1.7 1.70765H4.22705V0.59415C4.22728 0.436494 4.29006 0.285371 4.40162 0.173971C4.51318 0.0625705 4.66439 -1.60874e-07 4.82205 0ZM1.19 6.5807V15.3008C1.19 15.3678 1.20319 15.4341 1.22882 15.496C1.25445 15.5579 1.29202 15.6141 1.33938 15.6615C1.38673 15.7088 1.44296 15.7464 1.50483 15.772C1.56671 15.7977 1.63303 15.8109 1.7 15.8109H15.3C15.367 15.8109 15.4333 15.7977 15.4952 15.772C15.557 15.7464 15.6133 15.7088 15.6606 15.6615C15.708 15.6141 15.7455 15.5579 15.7712 15.496C15.7968 15.4341 15.81 15.3678 15.81 15.3008V6.5926L1.19 6.5807ZM5.66695 12.4262V13.8422H4.25V12.4262H5.66695ZM9.20805 12.4262V13.8422H7.79195V12.4262H9.20805ZM12.75 12.4262V13.8422H11.3331V12.4262H12.75ZM5.66695 9.0457V10.4618H4.25V9.0457H5.66695ZM9.20805 9.0457V10.4618H7.79195V9.0457H9.20805ZM12.75 9.0457V10.4618H11.3331V9.0457H12.75ZM4.22705 2.8968H1.7C1.63303 2.8968 1.56671 2.90999 1.50483 2.93562C1.44296 2.96125 1.38673 2.99882 1.33938 3.04618C1.29202 3.09353 1.25445 3.14976 1.22882 3.21163C1.20319 3.27351 1.19 3.33983 1.19 3.4068V5.39155L15.81 5.40345V3.4068C15.81 3.33983 15.7968 3.27351 15.7712 3.21163C15.7455 3.14976 15.708 3.09353 15.6606 3.04618C15.6133 2.99882 15.557 2.96125 15.4952 2.93562C15.4333 2.90999 15.367 2.8968 15.3 2.8968H12.9965V3.68645C12.9965 3.84425 12.9338 3.99559 12.8222 4.10718C12.7106 4.21876 12.5593 4.28145 12.4015 4.28145C12.2437 4.28145 12.0924 4.21876 11.9808 4.10718C11.8692 3.99559 11.8065 3.84425 11.8065 3.68645V2.8968H5.41705V3.6788C5.41705 3.8366 5.35436 3.98794 5.24278 4.09953C5.13119 4.21111 4.97985 4.2738 4.82205 4.2738C4.66425 4.2738 4.51291 4.21111 4.40132 4.09953C4.28974 3.98794 4.22705 3.8366 4.22705 3.6788V2.8968Z" fill="#EA345C"/>
</svg>

          <DateFormat className="" date={blogData?.date_created} />
        </p>
        {blogData?.Image && (
          <>
         { slider == true ?  <div
            to={`blog${blogData?.id}`}
            className="text-nowrap flex items-center pl-2"
          >
            {/* <svg width="6" height="9" viewBox="0 0 6 9" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.34136e-07 0.450271L5.82645e-07 8.5505C0.000229938 8.63251 0.0203711 8.7129 0.0582558 8.78301C0.096141 8.85312 0.150335 8.91031 0.215005 8.9484C0.279676 8.9865 0.352373 9.00406 0.425273 8.99921C0.498171 8.99436 0.568512 8.96727 0.628722 8.92086L5.83801 4.87075C6.054 4.70289 6.054 4.29878 5.83801 4.13048L0.628722 0.0803602C0.568638 0.0334801 0.498262 0.00598848 0.425241 0.000872295C0.352221 -0.00424389 0.279348 0.0132111 0.214541 0.0513407C0.149734 0.0894703 0.0954699 0.146816 0.0576463 0.217148C0.0198226 0.28748 -0.00011398 0.368107 9.34136e-07 0.450271Z" fill="#EB5E21"/>
</svg> */}
 <span className="text-[#002935] text-xs hover:underline">Read More</span>
          </div> :
          <p className="font-medium text-nowrap flex items-center text-gray-500 pl-2">
<svg className="me-2" width="14" height="14" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M8.5 8.5C10.5872 8.5 12.2778 6.80944 12.2778 4.72222C12.2778 2.635 10.5872 0.944444 8.5 0.944444C6.41278 0.944444 4.72222 2.635 4.72222 4.72222C4.72222 6.80944 6.41278 8.5 8.5 8.5ZM13.2222 4.72222C13.2222 7.33125 11.109 9.44444 8.5 9.44444C5.89097 9.44444 3.77778 7.33125 3.77778 4.72222C3.77778 2.11319 5.89097 0 8.5 0C11.109 0 13.2222 2.11319 13.2222 4.72222ZM1.52197 13.3223C1.04833 13.7048 0.944444 13.9915 0.944444 14.1667V16.0556H16.0556V14.1667C16.0556 13.9919 15.9517 13.7044 15.4776 13.3223C15.0148 12.9488 14.3244 12.5927 13.4876 12.2849C11.815 11.6696 9.80003 11.3333 8.5 11.3333C7.19997 11.3333 5.185 11.6696 3.51239 12.2849C2.67561 12.5927 1.98522 12.9488 1.52197 13.3223ZM8.5 10.3889C5.66336 10.3889 0 11.8221 0 14.1667V17H17V14.1667C17 11.8221 11.3371 10.3889 8.5 10.3889Z" fill="#EA345C"/>
</svg>


          <span>Admin</span>
        </p>}
        </>
        )}
      </div>
    </Link>
  );
};

export default BlogsPageCard;
