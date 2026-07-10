
const sdgItems = [
  {
    title: "SDG 6",
    value: "Clean Water",
    description: "Clean Water and Sanitatio.",
  },
  {
    title: "SDG 12",
    value: "Responsible",
    description: "Responsible Consumption and Production.",
  },
  {
    title: "SDG 13",
    value: "Climate",
    description: "Climate Action.",
  },
  {
    title: "SDG 15",
    value: "Life on Land",
    description: "Life on Land.",
  },
];

export default function SDGSection() {
  return (
    <section className="bg-white pb-14 lg:pb-[110px] max-w-[1512px] mx-auto">
      <div className="px-6 md:px-24 pt-[110px]">
        <div className="flex flex-col mb-[50px] justify-center items-center">
          <p className="text-[22px] sm:text-2xl lg:text-[56px] leading-tight lg:leading-[65px] tracking-tight lg:tracking-[-4px] text-center break-words px-4">
            Sustainable Development Goals
          </p>
          <p className="flex text-center text-[#0A0A0A]/60 text-sm leading-[150%] font-normal max-w-[650px] mt-[10px]">
            (SDG Alignment)
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {sdgItems.map((item, index) => (
            <div key={index} data-aos="fade-up">
              {/* <p className="text-base font-normal text-[#0A0A0A] mb-[15px]">
                {item.value}
              </p> */}
              <p className="text-4xl lg:text-[52px] font-medium text-[#1F4E3D] mb-[8px] leading-tight tracking-[-2px]">
                {item.title}
              </p>
              <p className="text-base font-normal text-[#0A0A0A]/60">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
