import banner from "../../assets/images/banners/privacy-policy.png";
import BreadCrumb from "../common/BreadCrumb";
import Heading from "../common/Heading";
const breadCrumb = [{ href: "/privacyPolicy", title: "Privacy Policy" }];
const PrivacyPolicy = () => {
  return (
    <div>
  <div className="md:mt-24 xl:mt-24 xl:pt-10">
    <img
      src={banner.src}
      alt="banner"
      className="w-full banner-border-bottom"
    />
  </div>
  <div>
    <BreadCrumb linkData={breadCrumb} />
  </div>
  <section>
    <div className="max-w-7xl container mobile-gap-x mb-10">
      <div className="py-2 space-y-2">
        <Heading text={"Privacy Policy"} center={true} bgsize="180px" />

        <div className="text-gray-900">
          <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
          <p className="mb-4">
            This Privacy Policy explains how Tooth Preservers (referred to as
            “we,” “our,” or “us”) collects, uses, discloses, and protects your
            personal information. By using our services, you agree to the
            collection and use of information in accordance with this policy.
          </p>

          <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
          <p className="mb-4">
            We may collect and process the following types of information:
          </p>
          <ul className="list-disc list-inside mb-4">
            <li className="mb-2">
              <strong>Personal Identification Information:</strong> Name,
              address, phone number, email address, date of birth, and other
              identifiers.
            </li>
            <li className="mb-2">
              <strong>Health Information:</strong> Dental history, treatment
              records, X-rays, prescriptions, and other health-related
              information.
            </li>
            <li className="mb-2">
              <strong>Financial Information:</strong> Insurance details,
              billing information, and payment records.
            </li>
            <li>
              <strong>Technical Data:</strong> IP address, browser type,
              operating system, and other technical data collected through
              cookies and similar technologies.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mb-2">3. How We Use Your Information</h2>
          <p className="mb-4">
            Your information is used for the following purposes:
          </p>
          <ul className="list-disc list-inside mb-4">
            <li className="mb-2">
              <strong>Dental Care Services:</strong> To provide, coordinate, and
              manage your dental treatments and related services.
            </li>
            <li className="mb-2">
              <strong>Billing and Payments:</strong> To process insurance claims
              and payments for our services.
            </li>
            <li className="mb-2">
              <strong>Communication:</strong> To communicate with you regarding
              your appointments, treatment plans, and follow-up care.
            </li>
            <li className="mb-2">
              <strong>Compliance and Legal Obligations:</strong> To comply with
              applicable laws, court orders, or regulatory requirements.
            </li>
            <li>
              <strong>Service Improvement:</strong> To improve our services,
              conduct research, and for staff training purposes.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mb-2">4. Information Sharing and Disclosure</h2>
          <p className="mb-4">
            We do not sell or rent your personal information. We may share your
            information with:
          </p>
          <ul className="list-disc list-inside mb-4">
            <li className="mb-2">
              <strong>Dental and Healthcare Providers:</strong> Other dental
              specialists or healthcare entities involved in your care.
            </li>
            <li className="mb-2">
              <strong>Insurance Companies and TPAs:</strong> To process claims
              and secure payments.
            </li>
            <li className="mb-2">
              <strong>Service Providers:</strong> Third-party vendors that
              support us in billing, IT support, and data management under
              strict confidentiality agreements.
            </li>
            <li>
              <strong>Legal Authorities:</strong> When required by law, to
              comply with legal processes, or to protect our rights or the
              safety of our patients.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
          <p className="mb-4">
            We use appropriate technical and organizational measures to secure
            your personal information from unauthorized access, disclosure,
            alteration, or destruction. However, no system is completely
            secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
          <p className="mb-4">
            You have the following rights concerning your personal data:
          </p>
          <ul className="list-disc list-inside mb-4">
            <li className="mb-2">
              <strong>Access:</strong> Request copies of your personal data.
            </li>
            <li className="mb-2">
              <strong>Correction:</strong> Request corrections to inaccurate or
              incomplete information.
            </li>
            <li className="mb-2">
              <strong>Deletion:</strong> Request deletion of your personal data
              under specific circumstances.
            </li>
            <li className="mb-2">
              <strong>Restriction:</strong> Request limitation of how your data
              is processed.
            </li>
            <li>
              <strong>Objection:</strong> Object to the processing of your
              personal data.
            </li>
          </ul>
          <p className="mb-4">
            To exercise these rights, please contact us using the information
            provided below.
          </p>

          <h2 className="text-xl font-semibold mb-2">7. Cookies and Tracking Technologies</h2>
          <p className="mb-4">
            We use cookies and similar technologies to enhance user experience
            on our website. You can set your browser to refuse cookies or alert
            you when they are used. Note that disabling cookies may impact
            website functionality.
          </p>

          <h2 className="text-xl font-semibold mb-2">8. Changes to This Privacy Policy</h2>
          <p className="mb-4">
            We may update this Privacy Policy periodically. Any changes will be
            posted on this page with a revised effective date. We encourage you
            to review this Privacy Policy regularly.
          </p>

          <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
          <p className="mb-4">
            For questions or concerns about this Privacy Policy, please contact
            us:
          </p>
          <p className="mb-4">
            <strong>Address:</strong> Tooth Preservers - Best Dental Clinic in
            Gachibowli 1-13/2, 2nd Floor, Gachibowli Rd, above ICICI Bank, P
            Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032
          </p>
          <p className="mb-4">
            <strong>Phone:</strong> <span>+91 072072 71198</span>
          </p>
          <p>
            <strong>Email:</strong> toothpreservers@gmail.com
          </p>
        </div>
      </div>
    </div>
  </section>
</div>

  );
};

export default PrivacyPolicy;
