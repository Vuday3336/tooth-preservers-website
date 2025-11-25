"use client";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import banner from "../assets/images/banners/appointment.png";
import { Slots } from "./common/Slots";
import { handleFormSubmit, handleInpChange } from "./common/EnquireFormHandle";
import { doctorsList, getourtreatments, specialities } from "@/services/api";

const AppointmentModalForm = ({ modal, close }) => {
  const [bookedSlots, setBookedSlots] = useState();
  const [formData, setFormData] = useState({
    name: "",
    Doctor: "",
    email: "",
    phone_number: "",
    date: null,  // Update to null for Date Picker compatibility
    time: "",
    datetime: "",
    notes: "",
    gender: "",
    speciality: "",
    age: ""
  });
  const slots = Slots(formData.date, bookedSlots);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let fetchourtreatments = await getourtreatments("","","&fields[]=id&fields[]=name");
        setServices(fetchourtreatments.data);
      } catch (error) {
        console.error('Error fetching treatments:', error);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    handleInpChange(e, formData, setFormData, setBookedSlots);
  };

  const handleSubmit = (e) => {
    handleFormSubmit(e, formData, true);
  };

  const handleSpecialityChange = (e) => {
    setFormData({
      ...formData,
      speciality: {key: e.target.value, "collection": "our_treatments"}
    });
  };

  return (
    <div>
      {!modal && (
        <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24">
          <img src={banner.src} className="w-full" />
        </div>
      )}

      <div className={!modal ? "max-w-5xl m-auto md:p-8 px-8 py-4" : ""}>
        <form onSubmit={handleSubmit} className="text-black">
          <div className="grid md:grid-cols-2 grid-cols-1 md:gap-10 gap-2 max-sm:text-xs">
            <div className="md:space-y-4 space-y-2">
              <select
                name="speciality"
                value={formData.speciality.key}
                onChange={handleSpecialityChange}
                className="w-full border p-2 rounded bg-white"
                required
              >
                <option value="">-Select Speciality-</option>
                {services?.map((spec) => (
                  <option value={spec?.id} key={spec?.id}> {spec.name}</option>
                ))}
              </select>
              <select
                name="Doctor"
                value={formData.Doctor}
                onChange={handleChange}
                className="w-full border p-2 rounded bg-white"
                required
              >
                <option value="">-Select Doctor-</option>
                {doctorsList?.map((doctor) => (
                  <option key={doctor.value} id={doctor.value} value={doctor.value}>
                    {doctor.name}
                  </option>
                ))}
              </select>

              {/* React Date Picker for Appointment Date */}
              <div className="appointment-date-picker relative">
              <DatePicker
                selected={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
                minDate={new Date()}
                className="w-full border p-2 rounded"
                placeholderText="Select Appointment Date"
                required
              />
              <svg className="absolute right-3 top-3 text-gray-500" width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.761719 5.80423C0.761719 4.53323 0.761719 3.89841 1.15663 3.50349C1.55154 3.10858 2.18637 3.10858 3.45737 3.10858H11.5443C12.8153 3.10858 13.4502 3.10858 13.8451 3.50349C14.24 3.89841 14.24 4.53323 14.24 5.80423C14.24 6.12165 14.24 6.28069 14.1416 6.37976C14.0425 6.47815 13.8828 6.47815 13.5661 6.47815H1.43563C1.11822 6.47815 0.959175 6.47815 0.86011 6.37976C0.761719 6.28069 0.761719 6.12097 0.761719 5.80423ZM0.761719 11.8695C0.761719 13.1405 0.761719 13.7753 1.15663 14.1702C1.55154 14.5651 2.18637 14.5651 3.45737 14.5651H11.5443C12.8153 14.5651 13.4502 14.5651 13.8451 14.1702C14.24 13.7753 14.24 13.1405 14.24 11.8695V8.49989C14.24 8.18247 14.24 8.02343 14.1416 7.92436C14.0425 7.82597 13.8828 7.82597 13.5661 7.82597H1.43563C1.11822 7.82597 0.959175 7.82597 0.86011 7.92436C0.761719 8.02343 0.761719 8.18315 0.761719 8.49989V11.8695Z" fill="#054F59"/>
<path d="M4.13281 1.76074V3.78248V1.76074ZM10.8719 1.76074V3.78248V1.76074Z" fill="#054F59"/>
<path d="M4.13281 1.76074V3.78248M10.8719 1.76074V3.78248" stroke="#1A90A2" stroke-width="2" stroke-linecap="round"/>
</svg>

              </div>

              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full border p-2 rounded bg-white"
                required
                disabled={!formData.date}
              >
                {!formData.date && (
                  <option value="">Please select a date first</option>
                )}
                <option value="">Please select an appointment time</option>
                {slots?.map((slot, index) => (
                  <option key={index} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>

              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Message"
                className="w-full border p-2 rounded"
              ></textarea>
            </div>

            {/* Right Column */}
            <div className="md:space-y-4 space-y-2">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full border p-2 rounded"
                required
              />

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border p-2 rounded bg-white"
              >
                <option value="">-Select Gender-</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Age"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border p-2 rounded"
              />
              <input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                placeholder="Phone No"
                className="w-full border p-2 rounded"
                required
              />
            </div>
          </div>

          <div className={`justify-end mt-3 ${!modal ? "flex" : "hidden"}`}>
            <button className="btn-theme px-12 py-2">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentModalForm;
