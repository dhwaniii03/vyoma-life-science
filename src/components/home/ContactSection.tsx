import Image from "next/image";
import ContactForm from "./ContactForm";

const ContactSection = () => {

  return (
    <section className="bg-white">
      <div className=" mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left Column - Dark Green Background */}
          <div className="bg-[#1F4E3D] px-6 lg:px-24 py-14 lg:py-[110px] relative overflow-hidden">
            {/* Decorative plant illustration */}
            <div className="absolute bottom-0 left-0 opacity-10 w-[470px] h-[690px]">
              <Image
                src="/wheat-last.png"
                alt="Wheat crop showing healthy growth with Vyoma Life Science botanical extracts"
                fill
                sizes="470px"
                className="object-contain"
              />
            </div>

            <div className="relative z-10 max-w-[600px] lg:ml-auto">
              <p className="text-white/70 font-semibold text-sm">
                Let&apos;s Grow Better
              </p>
              <h2 className="text-white text-3xl md:text-[56px] font-normal md:leading-[65px] mb-[10px]">
                Grow Better, Naturally
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-[30px] max-w-[590px]">
                Get in touch and our experts will help you choose the right
                Botanical Extracts crop protection solution based on your crop,
                season, and farming challenges.
              </p>

              {/* Contact Information */}
              <div className="flex flex-col gap-[30px]">
                {/* Phone */}
                <div className="flex items-center md:gap-4 gap-2">
                  <div className="md:w-[61px] md:h-[61px] h-[45px] w-[45px] bg-[#FDB714] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-[30px] h-[30px] text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/60 text-base font-normal mb-1">
                      Call Us / WhatsApp
                    </p>
                    <p className="text-white text-lg leading-7 font-medium">
                      +91 8618520072
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center md:gap-4 gap-2">
                  <div className="md:w-[61px] md:h-[61px] h-[45px] w-[45px] bg-[#FDB714] rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="relative w-[30px] h-[30px]">
                      <Image
                        src="/mail.png"
                        alt="Email Contact Icon for Vyoma Life Science"
                        fill
                        sizes="30px"
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-white/60 text-base font-normal mb-1">
                      Email us
                    </p>
                    <p className="text-white text-lg leading-7 font-medium">
                     info@vyoma.earth
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-center md:gap-4 gap-2">
                  <div className="md:w-[61px] md:h-[61px] h-[45px] w-[45px] bg-[#FDB714] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-[30px] h-[30px] text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/60 text-base font-normal mb-1">
                      Visit Us
                    </p>
                    <p className="text-white text-lg leading-7 font-medium">
                 Vyoma Bio Solutions Private Limited -No 69, Adarsha Layout, 7th Cross, Basaveshwaranagar, Bangalore -560079
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
