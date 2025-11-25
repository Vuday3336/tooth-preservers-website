"use client";

import React from "react";
import banner from "../../assets/images/banners/patientsVisitors.png";
import { Tabs, Tab, TabScreen } from "react-tabs-scrollable";
import "react-tabs-scrollable/dist/rts.css";
import BreadCrumb from "../common/BreadCrumb";
import AppointmentSchedule from "../AppointmentSchedule";
import Heading from "../common/Heading";
import { AppointmentSection } from "../home/Home";

const breadCrumb = [{ href: "/patientsVisitors", title: "For Patients" }];
const PatientsVisitors = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  // Titles for each tab
  const breadcrumbTitles = [
    "Plan For Visit",
    "Admission Guide",
    "Insurance & TPA",
    "Discharge Guide",
    "Patient Rights & Responsibilities"
  ];


  const onTabClick = (e, index) => {
    setActiveTab(index);
  };
  return (
    <div>
      <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
      <img
          src={banner.src}
          alt="banner"
          className="w-full"
        />
      </div>

      <div className="patients-visitors">
        <Tabs
          className="flex justify-center"
          activeTab={activeTab}
          onTabClick={onTabClick}
          hideNavBtnsOnMobile={false}
        >
          <Tab>Plan For Visit </Tab> 
          <Tab>Admission Guide</Tab> 
          <Tab>Insurance & TPA</Tab> 
          <Tab>Discharge guide</Tab>
          <Tab>Patient Rights & Responsibilities</Tab>
        </Tabs>
        <div>
        <BreadCrumb
            linkData={[
              { href: "/patientsVisitors", title: "patients & visitors" },
              { href: "/patientsVisitors", title: breadcrumbTitles[activeTab] }
            ]}
          />
      </div>
        <TabScreen className="max-sm:m-4 container max-w-7xl mobile-gap-x">
          {activeTab === 0 && (
         <div className="container mx-auto p-4">
         <Heading text={"Plan Your Visit to Tooth Preservers"} center={true} bgsize="180px" />
         <div className="leading-7">
           <p className="text-base mb-4">
             Follow these steps to ensure a smooth visit to Tooth Preservers:
           </p>
           <ul className="list-disc ps-6">
             <li className="my-3">
               <span className="font-semibold">Step 1: Schedule an Appointment:</span> 
               Call us at <span>+91 072072 71198</span> or email <span>toothpreservers@gmail.com</span> to book your appointment. 
               You can also visit our clinic during operating hours to schedule a consultation.
             </li>
             <li className="my-3">
               <span className="font-semibold">Step 2: Prepare for Your Visit:</span> 
               Bring the following items:
               <ul className="list-disc list-inside mt-2">
                 <li className="my-1">Valid ID proof.</li>
                 <li className="my-1">Any previous dental or medical records, including X-rays and prescriptions.</li>
                 <li className="my-1">Insurance details, if applicable.</li>
                 <li className="my-1">Note down any symptoms or concerns you want to discuss with our dental specialists.</li>
               </ul>
             </li>
             <li className="my-3">
               <span className="font-semibold">Step 3: Arrive at the Clinic:</span> 
               Visit us at:
               <p className="mt-1">
                 <strong>Tooth Preservers - Best Dental Clinic in Gachibowli</strong><br />
                 1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank,<br />
                 P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032.
               </p>
               <p className="mt-1">Arrive 15 minutes before your scheduled appointment to complete any necessary paperwork.</p>
             </li>
             <li className="my-3">
               <span className="font-semibold">Step 4: Consultation & Treatment:</span> 
               Meet with our experienced dentists for a detailed consultation.
               <ul className="list-disc list-inside mt-2">
                 <li className="my-1">Receive a personalized treatment plan tailored to your dental health needs.</li>
                 <li className="my-1">Discuss payment options and insurance coverage if required.</li>
               </ul>
             </li>
             <li className="my-3">
               <span className="font-semibold">Step 5: Follow-Up Care:</span> 
               <ul className="list-disc list-inside mt-2">
                 <li className="my-1">Schedule follow-up appointments as recommended by your dentist.</li>
                 <li className="my-1">Follow post-treatment care instructions for the best results.</li>
               </ul>
             </li>
           </ul>
           <p className="text-base mt-4">
             <span className="font-semibold">For Emergency Care:</span> 
             If you have a dental emergency, call us immediately at <span>+91 072072 71198</span>, and we will prioritize your visit.
           </p>
         </div>
       </div>
       
         
          )}
          {activeTab === 1 && (
            <div className="container mx-auto p-4">
            <Heading text={"Admission Guide"} center={true} bgsize="180px" />
            <div className="leading-7">
              <p className="text-base mb-4">
                Follow these steps for a smooth admission process at Tooth Preservers - Best Dental Clinic in Gachibowli:
              </p>
              <ul className="list-disc ps-6">
                <li className="my-3">
                  <span className="font-semibold">Step 1: Initial Consultation:</span>
                  Schedule an appointment by calling us at <span>+91 072072 71198</span> or emailing <span>toothpreservers@gmail.com</span>. 
                  During your visit, our dentist will evaluate your dental health and discuss the recommended treatment plan.
                </li>
                <li className="my-3">
                  <span className="font-semibold">Step 2: Understanding the Treatment Plan:</span>
                  Our dental team will explain the procedures, duration, and expected outcomes. 
                  You will also receive information about the costs involved and payment options, including insurance coverage if applicable.
                </li>
                <li className="my-3">
                  <span className="font-semibold">Step 3: Confirming Your Admission:</span>
                  If your treatment requires a scheduled procedure or extended visits, confirm your admission with our reception desk. 
                  Provide the necessary documents, including:
                  <ul className="list-disc list-inside mt-2">
                    <li className="my-1">A valid ID proof.</li>
                    <li className="my-1">Insurance details (if applicable).</li>
                    <li className="my-1">Any previous medical/dental records relevant to your condition.</li>
                  </ul>
                </li>
                <li className="my-3">
                  <span className="font-semibold">Step 4: Preparing for Treatment:</span>
                  Follow any pre-procedure instructions provided by the dentist, such as fasting or discontinuing specific medications if needed. 
                  Arrive at the clinic at the scheduled time to ensure a smooth process.
                </li>
                <li className="my-3">
                  <span className="font-semibold">Step 5: Admission Process:</span>
                  Upon arrival, check in at the front desk. 
                  Complete the required forms, including consent for treatment and financial agreements. 
                  You will be guided to the treatment area or provided with details for the scheduled procedure.
                </li>
                <li className="my-3">
                  <span className="font-semibold">Step 6: Post-Treatment Guidance:</span>
                  After the procedure, our staff will provide detailed post-treatment care instructions. 
                  Schedule follow-up visits as recommended for optimal recovery and care.
                </li>
                <li className="my-3">
                  <span className="font-semibold">Step 7: Billing and Discharge:</span>
                  Settle any remaining bills at the reception desk. 
                  If you have insurance, our team will assist in processing claims.
                </li>
              </ul>
              <p className="text-base mt-4">
                <span className="font-semibold">Contact for Assistance:</span>
                For queries or assistance with the admission process, reach us at:
              </p>
              <p className="mt-2">
                <strong>Phone:</strong> <span>+91 072072 71198</span><br />
                <strong>Email:</strong> <span>toothpreserversclinic@gmail.com</span>
              </p>
              <p className="mt-2">
                <strong>Address:</strong><br />
                Tooth Preservers - Best Dental Clinic in Gachibowli<br />
                1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank,<br />
                P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032.
              </p>
              <p className="text-base mt-4">
                Our team is committed to making your admission process smooth and hassle-free. Your dental health is our priority!
              </p>
            </div>
          </div>
          
          )}
          {activeTab === 2 && (
           <div className="container mx-auto p-4">
           <Heading text={"Insurance & TPA Services"} center={true} bgsize="180px" />
           <div className="leading-7">
             <p className="text-base mb-4">
               We understand the importance of accessible and affordable dental care. At Tooth Preservers, we offer seamless support for Insurance and Third Party Administrator (TPA) services, ensuring your dental treatments are stress-free and financially manageable.
             </p>
             <h2 className="text-xl font-semibold mb-2">How We Support Insurance and TPA Services</h2>
             <ul className="list-disc ps-6 mb-4">
               <li className="mb-2">
                 <span className="font-semibold">Cashless Treatment Options:</span> For eligible treatments, we offer cashless services through partnered insurance providers and TPAs.
               </li>
               <li className="mb-2">
                 <span className="font-semibold">Assistance with Claim Processing:</span> Our dedicated team helps with documentation and submission of insurance claims, making the process smooth and hassle-free.
               </li>
               <li className="mb-2">
                 <span className="font-semibold">Pre-Authorization Support:</span> For procedures requiring prior approval, we coordinate with your insurance provider or TPA to secure authorization in advance.
               </li>
               <li>
                 <span className="font-semibold">Wide Network Coverage:</span> We are empaneled with multiple TPAs and insurance providers to ensure you have access to our comprehensive dental care services.
               </li>
             </ul>
         
             <h2 className="text-xl font-semibold mb-2">Steps to Use Your Insurance/TPA</h2>
             <ul className="list-disc ps-6 mb-4">
               <li className="mb-2">
                 <span className="font-semibold">Verify Coverage:</span> Check with your insurance provider to confirm dental treatment coverage under your plan. Share policy details with us for verification and eligibility.
               </li>
               <li className="mb-2">
                 <span className="font-semibold">Pre-Approval for Major Procedures:</span> For treatments like root canal therapy, implants, or oral surgeries, we assist in obtaining pre-approval from your insurance company.
               </li>
               <li className="mb-2">
                 <span className="font-semibold">Cashless or Reimbursement Option:</span> Opt for cashless services (if covered) or reimbursement after treatment completion. Our team will provide the necessary receipts and reports to support your claim.
               </li>
               <li>
                 <span className="font-semibold">Post-Treatment Claim Submission:</span> After completing the treatment, we assist in submitting the claim for quick processing.
               </li>
             </ul>
         
             <h2 className="text-xl font-semibold mb-2">Benefits of Our Insurance & TPA Support</h2>
             <ul className="list-disc ps-6 mb-4">
               <li className="mb-2">
                 <span className="font-semibold">Hassle-Free Payments:</span> Avoid out-of-pocket expenses for covered treatments.
               </li>
               <li className="mb-2">
                 <span className="font-semibold">Time-Saving Process:</span> We handle the coordination with insurers and TPAs.
               </li>
               <li>
                 <span className="font-semibold">Transparent Costs:</span> Clear communication about treatment costs and insurance coverage.
               </li>
             </ul>
         
             <h2 className="text-xl font-semibold mb-2">Contact Us for Insurance Assistance</h2>
             <p className="mb-2">
               If you have questions about insurance or TPA services, our friendly team is here to help.
             </p>
             <p className="mt-2">
               <strong>Phone:</strong> <span>+91 072072 71198</span><br />
               <strong>Email:</strong> <span>toothpreserversclinic@gmail.com</span>
             </p>
             <p className="mt-2">
               <strong>Address:</strong><br />
               Tooth Preservers - Best Dental Clinic in Gachibowli<br />
               1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank,<br />
               P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032
             </p>
             <p className="text-base mt-4">
               At Tooth Preservers, we make quality dental care accessible and affordable with our reliable insurance and TPA services!
             </p>
           </div>
         </div>
         
          )}
          {activeTab === 3 && (
            <div className="container mx-auto p-4">
            <Heading text={"Discharge Guide"} center={true} bgsize="180px" />
            <div className="leading-7">
              <p className="text-base mb-4">
                At <strong>Tooth Preservers - Best Dental Clinic in Gachibowli</strong>, we aim to ensure a smooth and efficient discharge process after your dental treatment. Please follow the steps below for a hassle-free experience:
              </p>
          
              <h2 className="text-xl font-semibold mb-2">Step 1: Post-Treatment Assessment</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  After completing your procedure, the dentist will assess your condition to confirm that you are ready for discharge.
                </li>
                <li>Detailed instructions for post-treatment care will be provided based on your treatment.</li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Step 2: Collect Your Documents</h2>
              <p className="mb-2">Ensure you receive the following documents before leaving:</p>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  <strong>Discharge Summary:</strong> A detailed report of the treatment provided, including any medications prescribed and follow-up recommendations.
                </li>
                <li className="mb-2">
                  <strong>Prescriptions:</strong> Any prescribed medications or oral hygiene products required for recovery.
                </li>
                <li>
                  <strong>Receipts and Bills:</strong> A detailed invoice of the treatment costs for your records or insurance claims.
                </li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Step 3: Post-Treatment Instructions</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  Follow the oral care instructions provided by the dentist, including dietary recommendations or activity restrictions.
                </li>
                <li>
                  In case of surgical procedures, adhere to guidelines for cleaning and maintaining the treated area.
                </li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Step 4: Schedule Follow-Up Appointments</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  Based on your treatment, the dentist may recommend a follow-up visit to monitor recovery progress.
                </li>
                <li>Ensure you book your next appointment before leaving the clinic.</li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Step 5: Settle Payments</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">Clear any pending bills at the reception desk.</li>
                <li>
                  If you’re using insurance or TPA services, our team will assist with claim submission or provide necessary documents for reimbursement.
                </li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Step 6: Emergency Contact</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  If you experience discomfort, unusual symptoms, or complications after discharge, contact us immediately.
                </li>
                <li>
                  <strong>Phone:</strong> <span>+91 072072 71198</span>
                </li>
                <li>
                  <strong>Email:</strong> <span>toothpreservers@gmail.com</span>
                </li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Contact Information</h2>
              <p className="mb-4">
                For any additional queries or support after discharge, you can reach us at:
              </p>
              <p>
                <strong>Address:</strong><br />
                Tooth Preservers - Best Dental Clinic in Gachibowli<br />
                1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank,<br />
                P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032
              </p>
              <p className="text-base mt-4">
                <strong>Your Dental Health is Our Priority!</strong> We’re here to support you every step of the way to ensure a speedy recovery and excellent oral health.
              </p>
            </div>
          </div>
          
          )}
          {activeTab === 4 && (
            <div className="container mx-auto p-4">
            <Heading text={"Patient Rights & Responsibilities"} center={true} bgsize="180px" />
            <div className="leading-7">
              <p className="text-base mb-4">
                At <strong>Tooth Preservers - Best Dental Clinic in Gachibowli</strong>, we are committed to providing exceptional dental care in a compassionate and respectful environment. Understanding your rights and responsibilities helps ensure a collaborative and positive experience during your treatment.
              </p>
          
              <h2 className="text-xl font-semibold mb-2">Patient Rights</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  <strong>Right to Quality Care:</strong> Receive safe, effective, and timely dental care delivered with respect and professionalism.
                </li>
                <li className="mb-2">
                  <strong>Right to Informed Decisions:</strong> Be informed about your diagnosis, treatment options, potential risks, and benefits to make informed decisions about your dental care.
                </li>
                <li className="mb-2">
                  <strong>Right to Privacy:</strong> Your personal and medical information will be kept confidential in accordance with applicable laws.
                </li>
                <li className="mb-2">
                  <strong>Right to Consent:</strong> Give or withhold consent before any treatment or procedure begins, except in emergencies.
                </li>
                <li className="mb-2">
                  <strong>Right to Second Opinion:</strong> Seek a second opinion about your treatment or procedure if desired.
                </li>
                <li className="mb-2">
                  <strong>Right to Respect:</strong> Be treated with dignity, without discrimination based on race, religion, gender, age, or disability.
                </li>
                <li className="mb-2">
                  <strong>Right to Access Records:</strong> Request access to your dental records and have your questions about them answered.
                </li>
                <li>
                  <strong>Right to Raise Concerns:</strong> Share any feedback, concerns, or complaints about your care without fear of retaliation.
                </li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Patient Responsibilities</h2>
              <ul className="list-disc ps-6 mb-4">
                <li className="mb-2">
                  <strong>Provide Accurate Information:</strong> Share complete and honest details about your medical history, allergies, and current medications to ensure effective care.
                </li>
                <li className="mb-2">
                  <strong>Follow Treatment Plans:</strong> Adhere to the care plan and post-treatment instructions provided by your dentist.
                </li>
                <li className="mb-2">
                  <strong>Respect Scheduled Appointments:</strong> Arrive on time for appointments or inform the clinic in advance if you need to reschedule or cancel.
                </li>
                <li className="mb-2">
                  <strong>Be Respectful:</strong> Treat the clinic staff, other patients, and facilities with courtesy and respect.
                </li>
                <li className="mb-2">
                  <strong>Understand Your Financial Obligations:</strong> Ensure timely payment of bills or communicate with the clinic regarding insurance claims or payment plans.
                </li>
                <li className="mb-2">
                  <strong>Provide Feedback:</strong> Share your experiences to help us improve the quality of care and services.
                </li>
                <li>
                  <strong>Practice Good Oral Hygiene:</strong> Maintain oral hygiene routines as recommended to prevent dental issues and ensure long-term oral health.
                </li>
              </ul>
          
              <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
              <p className="mb-2">
                If you have questions about your rights and responsibilities or need assistance, please contact us:
              </p>
              <p className="mt-2">
                <strong>Phone:</strong> <span>+91 072072 71198</span><br />
                <strong>Email:</strong> <span>toothpreservers@gmail.com</span>
              </p>
              <p className="mt-2">
                <strong>Address:</strong><br />
                Tooth Preservers - Best Dental Clinic in Gachibowli<br />
                1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank,<br />
                P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032
              </p>
              <p className="text-base mt-4">
                Together, let’s create a positive and effective dental care experience at Tooth Preservers!
              </p>
            </div>
          </div>
          
          )}
        </TabScreen>
      </div>
      <div className="mb-10 lg:mb-20">
        <AppointmentSection/>
      </div>
    </div>
  );
};
export default PatientsVisitors;
