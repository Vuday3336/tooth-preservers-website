import clock from "../../assets/images/icons/clock.png";
import location from "../../assets/images/icons/location.png";
import AppointmentModalOpener from "../AppointmentModalOpener";
import bg from "../../assets/images/common/new-appointments-bg.png";

const NewAppointments = ({ doctor }) => {
  return (
    <div
      style={{ backgroundImage: `url(${bg.src})` }}
      className=" bg-center bg-cover bg-no-repeat md:px-6 px-4 pb-0 relative"
    >
      <div className="max-w-7xl container grid md:grid-cols-12 justify-end">
        <div className="lg:col-span-3 col-span-4 flex justify-center"></div>
        <div
          className="lg:col-span-2 col-span-4 max-lg:order-first"
          data-aos="zoom-in"
        ></div>
        <div className="flex flex-col justify-center lg:col-span-7 col-span-12 py-10 md:gap-8">
          <div>
            <h3
              className="lg:text-2xl text-xl text-[#FF0000] font-medium"
              data-aos="fade-up"
            >
              New Patient Appointments
            </h3>
            <p className="lg:text-lg mb-4 font-medium" data-aos="fade-up">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <div className="flex max-sm:flex-col justify-between items-start xl:me-12 max-sm:space-y-4">
            <div>
              {/* <AppointmentModal /> */}
                <a
                  href={"/bookappointment"}
                  style={{background: "linear-gradient(180deg, #07869B 0%, #0361AD 100%)"}}
                  className="text-white rounded-md px-4 py-2 focus:outline-none flex shadow-3xl whitespace-nowrap items-center space-x-3 hover:scale-105 transition-transform duration-300 ease-in-out"
                >
                  Get an Appointment
                </a>

            </div>
            <div
              className="flex justify-center font-medium text-xs space-x-4"
              data-aos="fade-up"
            >
              <div className="">
              <svg width="35" height="35" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_356_7891" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="1" y="1" width="35" height="35">
<path d="M18.4987 33.9154C27.0133 33.9154 33.9154 27.0133 33.9154 18.4987C33.9154 9.98407 27.0133 3.08203 18.4987 3.08203C9.98407 3.08203 3.08203 9.98407 3.08203 18.4987C3.08203 27.0133 9.98407 33.9154 18.4987 33.9154Z" fill="white" stroke="white" stroke-width="4" stroke-linejoin="round"/>
<path d="M18.5039 9.25V18.5077L25.0398 25.0444" stroke="black" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</mask>
<g mask="url(#mask0_356_7891)">
<path d="M0 0H37V37H0V0Z" fill="#2C2C2C"/>
</g>
</svg>
              </div>
              <div>
                <div>Wednesday - Monday</div>
                    <span className="">
                      09:30 AM - 9:00 PM
                    </span>
              </div>
            </div>
            <div
              className="flex justify-center font-medium text-xs space-x-4"
              data-aos="fade-up"
            >
              <div className="">
              <svg width="23" height="33" viewBox="0 0 23 33" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.5 15.675C10.4107 15.675 9.36605 15.2404 8.59581 14.4668C7.82557 13.6932 7.39286 12.644 7.39286 11.55C7.39286 10.456 7.82557 9.40677 8.59581 8.63318C9.36605 7.8596 10.4107 7.425 11.5 7.425C12.5893 7.425 13.634 7.8596 14.4042 8.63318C15.1744 9.40677 15.6071 10.456 15.6071 11.55C15.6071 12.0917 15.5009 12.6281 15.2945 13.1286C15.0881 13.629 14.7856 14.0838 14.4042 14.4668C14.0228 14.8499 13.57 15.1537 13.0717 15.361C12.5734 15.5683 12.0394 15.675 11.5 15.675ZM11.5 0C8.45001 0 5.52494 1.21687 3.36827 3.38292C1.2116 5.54896 0 8.48675 0 11.55C0 20.2125 11.5 33 11.5 33C11.5 33 23 20.2125 23 11.55C23 8.48675 21.7884 5.54896 19.6317 3.38292C17.4751 1.21687 14.55 0 11.5 0Z" fill="black"/>
</svg>
              </div>
              <span className="">
              1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank, <br></br>
              P Janardhan Reddy Nagar, Gachibowli, Hyderabad
               
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  // );
};

export default NewAppointments;
