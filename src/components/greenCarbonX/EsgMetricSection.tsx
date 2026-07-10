export interface Metric {
  value: string;
  label: string;
}

export interface EsgMetricSectionProps {
  id?: string;
  sectionLabel: string;
  title: string;
  description: string;
  metricsTitle: string;
  metrics: Metric[];
  esgPanelTitle: string;
  esgPoints: string[];
  esgNote: string;
  /** "metrics-left" → metrics column first, ESG panel second (default)
   *  "metrics-right" → ESG panel first, metrics column second */
  layout?: "metrics-left" | "metrics-right";
  bgColor?: string;
}

export default function EsgMetricSection({
  id,
  sectionLabel,
  title,
  description,
  metricsTitle,
  metrics,
  esgPanelTitle,
  esgPoints,
  esgNote,
  layout = "metrics-left",
  bgColor = "bg-white",
}: EsgMetricSectionProps) {
  const MetricsColumn = (
    <div className="z-50">
      <h3 className="text-xl font-bold text-[#0A0A0A] mb-6">{metricsTitle}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="mt-4 flex flex-col border-l-4 border-[#1F4E3D] pl-5 py-2"
          >
            <div className="text-3xl font-bold text-[#1F4E3D] min-w-[130px]">
              {m.value}
            </div>
            <div className="text-[#0A0A0A]/80 font-medium">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const EsgPanel = (
    <div className="bg-[#1F4E3D] p-8 md:p-10 z-50">
      <h3 className="text-xl font-bold text-white mb-6">{esgPanelTitle}</h3>
      <div className="grid grid-cols-1 gap-4">
        {esgPoints.map((point) => (
          <div
            data-aos="fade-up"
            key={point}
            className="flex items-center gap-4 bg-white/10 px-5 py-4"
          >
            <div className="w-2 h-2 rounded-full bg-[#EABE0D] flex-shrink-0" />
            <span className="text-white/90 font-medium">{point}</span>
          </div>
        ))}
      </div>
      <div
        data-aos="fade-up"
        className="mt-8 bg-[#EABE0D]/20 border-l-4 border-[#EABE0D] px-5 py-4"
      >
        <p className="text-white/80 text-sm font-medium">{esgNote}</p>
      </div>
    </div>
  );

  return (
    <section
      id={id}
      className={`py-16 md:py-24 lg:py-32 ${bgColor} px-6 md:px-12 lg:px-24`}
    >
      <div className="max-w-[1512px] mx-auto">
        {/* Header */}
        <div className="flex flex-col justify-center items-center mb-12 lg:mb-16">
          <span className="text-[#0A0A0AB2] text-sm font-semibold leading-[140%] tracking-normal">
            {sectionLabel}
          </span>
          <h2 className="text-[22px] sm:text-2xl lg:text-[56px] leading-tight lg:leading-[65px] tracking-tight lg:tracking-[-4px] text-center break-words px-4">
            {title}
          </h2>
          <p className="flex text-center text-[#0A0A0A]/60 text-sm leading-[150%] font-normal max-w-[650px] mt-[10px]">
            {description}
          </p>
        </div>

        {/* Two-column grid — order controlled by layout prop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {layout === "metrics-left" ? (
            <>
              {MetricsColumn}
              {EsgPanel}
            </>
          ) : (
            <>
              {EsgPanel}
              {MetricsColumn}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
