import Form from "@/components/contactUs/Form";
import HeroSection from "@/components/contactUs/HeroSection";
import FAQSection from "@/components/home/FAQSection";

const page = () => {
  return (
    <>
      <HeroSection />
      <Form />

      {/* Map Section */}
      <div className="w-full bg-white py-14 lg:py-[110px]">
        <div className="mx-auto max-w-[1512px] px-6 lg:px-24">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62209.09808518445!2d77.45581932167967!3d12.96746020000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3dd8296aa939%3A0x6cdfc57c5909cfa5!2sVyoma%20Linguistic%20Labs%20Foundation!5e0!3m2!1sen!2sin!4v1777977228198!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full shadow-md"
          ></iframe>
        </div>
      </div>
      <FAQSection />
    </>
  );
};

export default page;
