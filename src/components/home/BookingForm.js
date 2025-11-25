import React, { useEffect, useRef, useState } from "react";
import { handleDateClick } from "../pages/AppointmentFormDetail";
import { handleFormSubmit, handleInpChange } from "../common/EnquireFormHandle";

const BookingForm = ({ handleInteractionStart = () => {}, handleInteractionEnd = () => {},fromBanner=false }) => {  
  const [bookedSlots, setBookedSlots] = useState();
  const [formData, setFormData] = useState({
    name: "",
    Doctor: "",
    email: "",
    phone_number: "",
    date: "",
    time: "01:00",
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
        <>
        <form onSubmit={handleSubmit}>
    <div className={`${fromBanner ? 'absolute 3xl:bottom-14 3xl:left-[350px]  xl:bottom-10 lg:bottom-[10px] lg:left-[180px] xl:left-[300px]' : ''} book-now-box bg-white lg:shadow-lg rounded-sm lg:p-4 3xl:p-8 mt-6 flex flex-col md:flex-row lg:justify-between md:items-end  mx-auto"`}>
      <div className="flex flex-col pb-4 lg:pb-0">
        <div className="flex items-center pb-2">
          <svg
            width="20"
            height="19"
            viewBox="0 0 20 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.7344 0.0261898L9.34913 0.275482L0.306641 6.16783V18.8817H19.1622V6.16783L18.8222 5.9412L10.1197 0.275482L9.7344 0.0261898ZM9.7344 1.74857L17.1225 6.5531L9.7344 11.335L2.3463 6.5531L9.7344 1.74857ZM1.75707 7.89021L9.7344 13.0574L17.7117 7.89021V17.4313H1.75707V7.89021Z"
              fill="#3267FF"
            />
          </svg>
          <p className="font-medium pl-2 text-sm">Email Address</p>
        </div>
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 lg:p-1 xl:p-2  3xl:px-8 rounded-md  mr-4"
          onFocus={handleInteractionStart}
          onBlur={handleInteractionEnd}
          name="email"
          onChange={handleChange}
          required
        />
      </div>
      <div className="flex flex-col pb-4  lg:pb-0">
        <div className="flex items-center pb-2">
          <svg
            width="25"
            height="25"
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_356_6666)">
              <path
                d="M6.1637 3.41146C5.84642 3.15461 5.49137 3.02619 5.09854 3.02619C4.70572 3.02619 4.35067 3.15461 4.03339 3.41146L3.98806 3.43412L3.9654 3.45679L1.69911 5.79106L1.72177 5.81372C1.37427 6.13101 1.14765 6.51627 1.04188 6.96953C0.936125 7.42279 0.958788 7.85338 1.10987 8.26132V8.28398C1.51781 9.46245 2.15614 10.7882 3.02489 12.2613C3.89363 13.7344 5.00789 15.1508 6.36766 16.5106C8.60373 18.7467 11.3459 20.4993 14.5943 21.7684H14.617C15.5386 22.0857 16.3771 21.9195 17.1325 21.2698L19.4215 18.9809C19.7237 18.6787 19.8747 18.3048 19.8747 17.8591C19.8747 17.4133 19.7237 17.0394 19.4215 16.7372L16.4753 13.7911L16.4526 13.7457C16.1505 13.4436 15.7728 13.2925 15.3195 13.2925C14.8662 13.2925 14.4885 13.4436 14.1864 13.7457L12.7359 15.1962C11.6179 14.6523 10.6283 13.9724 9.7671 13.1565C8.93612 12.3709 8.26379 11.3888 7.7501 10.2103L9.20052 8.7599C9.5027 8.45773 9.65378 8.08757 9.65378 7.64942C9.65378 7.21127 9.49514 6.84111 9.17786 6.53894L9.20052 6.51627L9.13254 6.44829L6.20902 3.43412L6.1637 3.41146ZM4.9399 4.5446C5.00034 4.49928 5.05322 4.47661 5.09854 4.47661C5.14387 4.47661 5.19675 4.49928 5.25718 4.5446L8.22602 7.58143C8.27135 7.62676 8.25624 7.67964 8.18069 7.74007L6.36766 9.5531L6.02772 9.87038L6.18636 10.3236C6.24679 10.4898 6.34122 10.7127 6.46965 10.9922C6.59807 11.2717 6.88513 11.7552 7.33084 12.4426C7.77654 13.1301 8.25624 13.7231 8.76993 14.2217L8.92857 14.3576C9.42715 14.8109 9.98239 15.2377 10.5943 15.6381C11.2062 16.0385 11.6934 16.3218 12.056 16.4879L12.6 16.7372L13.0532 16.9412L15.2062 14.7882C15.2666 14.7278 15.3044 14.6976 15.3195 14.6976C15.3346 14.6976 15.3724 14.7278 15.4328 14.7882L18.4017 17.7571C18.4621 17.8175 18.4923 17.8515 18.4923 17.8591C18.4923 17.8666 18.4621 17.9006 18.4017 17.961L16.1807 20.182C15.8634 20.454 15.4933 20.5219 15.0702 20.386C12.0032 19.1773 9.44226 17.5455 7.38749 15.4908C6.11837 14.2217 5.07588 12.8883 4.26002 11.4908C3.44415 10.0932 2.84736 8.85811 2.46965 7.7854C2.33367 7.40768 2.40921 7.0904 2.69628 6.83356L2.7416 6.78823L4.9399 4.5446Z"
                fill="#3267FF"
              />
            </g>
            <defs>
              <clipPath id="clip0_356_6666">
                <rect
                  width="24"
                  height="24"
                  fill="white"
                  transform="matrix(1 0 0 -1 0.580078 24.42)"
                />
              </clipPath>
            </defs>
          </svg>
          <p className="font-medium pl-2 text-sm">Phone Number</p>
        </div>
        <input
          type="tel"
          placeholder="Telephone"
          className="border p-2 lg:p-1 xl:p-2  3xl:px-8 rounded-md  mr-4"
          onFocus={handleInteractionStart}
          onBlur={handleInteractionEnd}
          name="phone_number"
          onChange={handleChange}
          required
        />
      </div>
      <div className="flex flex-col pb-4  lg:pb-0">
        <div className="flex items-center pb-2">
          <svg
            width="17"
            height="18"
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.54758 0.75145V1.47666H0.646729V17.4313H16.6014V1.47666H13.7006V0.75145H12.2501V1.47666H4.998V0.75145H3.54758ZM2.09715 2.92709H3.54758V3.6523H4.998V2.92709H12.2501V3.6523H13.7006V2.92709H15.151V4.37751H2.09715V2.92709ZM2.09715 5.82794H15.151V15.9809H2.09715V5.82794ZM6.44843 7.27836V8.72879H7.89885V7.27836H6.44843ZM9.34928 7.27836V8.72879H10.7997V7.27836H9.34928ZM12.2501 7.27836V8.72879H13.7006V7.27836H12.2501ZM3.54758 10.1792V11.6296H4.998V10.1792H3.54758ZM6.44843 10.1792V11.6296H7.89885V10.1792H6.44843ZM9.34928 10.1792V11.6296H10.7997V10.1792H9.34928ZM12.2501 10.1792V11.6296H13.7006V10.1792H12.2501ZM3.54758 13.0801V14.5305H4.998V13.0801H3.54758ZM6.44843 13.0801V14.5305H7.89885V13.0801H6.44843ZM9.34928 13.0801V14.5305H10.7997V13.0801H9.34928Z"
              fill="#3267FF"
            />
          </svg>
          <p className="font-medium pl-2 text-sm">Date</p>
        </div>
        <input
          type="date"
          className="border p-2 lg:p-1 xl:p-2 3xl:px-8 rounded-md  mr-4"
          onFocus={handleInteractionStart}
          onBlur={handleInteractionEnd}
          min={new Date().toISOString().split("T")[0]}
          onClick={handleDateClick}
          name="date"
          onChange={handleChange}
          required

        />
      </div>
      <div className={`${fromBanner? "" : "pb-4 mx-auto"}`}>
      <button
        className="xl:px-4 lg:px-2 lg:py-2 flex  items-center text-white p-3 rounded-md text-sm"
        style={{ background: "linear-gradient(90deg, #010D4C 0%, #FE5DFE 100%)" }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.3254 0.602173L0.731689 8.42444C0.204346 8.71741 0.262939 9.47913 0.790283 9.6842L3.92505 11.0026L12.3333 3.59045C12.4797 3.44397 12.7141 3.64905 12.5676 3.82483L5.53638 12.4088V14.7819C5.53638 15.485 6.35669 15.7487 6.76685 15.2506L8.64185 12.9655L12.2747 14.5182C12.6848 14.694 13.1829 14.4303 13.2415 13.9615L15.3508 1.3053C15.468 0.71936 14.8235 0.309204 14.3254 0.602173Z"
            fill="white"
          />
        </svg>
        <span className="pl-3">Book Now</span>
      </button>
    </div>
    </div>
    </form>
  </>
  );
};

export default BookingForm;
