export interface Tag {
  label: string;
  bgColor: string;
  textColor: string;
}

export interface KeyEffect {
  icon: string;
  title: string;
  description: string;
}

export interface ParameterItem {
  parameter: string;
  value: string;
}

export interface CompositionItem {
  ingredient: string;
  percentage: string;
}

export interface KeyAdvantage {
  title: string;
  description: string;
}

export interface ApplicationMethod {
  method: string;
  benefit: string;
}

export interface ActiveCompound {
  name: string;
  description: string;
}

export interface HowItWorksItem {
  title: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  tags: Tag[];
  description: string;
  gazetteNumber?: string;
  gazetteDate?: string;
  crop?: string;
  dose?: string;
  composition?: CompositionItem[];
  keyEffects?: KeyEffect[];
  keyAdvantages?: KeyAdvantage[];
  activeCompounds?: ActiveCompound[];
  applications?: ApplicationMethod[];
  howItWorks?: HowItWorksItem[];
  parameters?: ParameterItem[];
}

export const products: Product[] = [
  {
    slug: "mitra",
    name: "VYOMA MITRA",
    subtitle: "Biostimulant - (Basil Oil (Eugenol) 2% Liquid)",
    image: "/mitraa.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#2E5C8A]",
        textColor: "text-white",
      },
      // {
      //   label: "Preventive",
      //   bgColor: "bg-[#2E5C8A]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Vyoma Mitra is a plant-based biostimulant formulated with basil essential oil rich in bioactive compounds like eugenol. It acts as a natural biostimulant and bioprotectant, helping plants improve resilience against abiotic stresses such as drought, salinity, and heavy metal toxicity.The formulation is enriched with herbal ingredients possessing strong antiviral and antioxidant properties, which help reduce oxidative stress, protect plant cells, and support overall plant health.When applied, the product is absorbed through stomatal openings and translocated throughout the plant system. It works by inhibiting viral replication within infected cells without affecting healthy plant tissues.",
    gazetteNumber: "S.O. 3741(E)",
    gazetteDate: "13.08.2025",
    crop: "Tomato",
    dose: "Three foliar application at 1000 ml/ha",
    composition: [
      {
        ingredient: "Basil oil (Eugenol) % Weight by Volume Minimum",
        percentage: "5.0%",
      },
      {
        ingredient: "Tween 80 % Weight by Volume Minimum",
        percentage: "6.0%",
      },
      {
        ingredient: "Cotton Seed Oil % Weight by Volume Minimum",
        percentage: "89.0%",
      },
      {
        ingredient: "Total",
        percentage: "100.0%",
      },
    ],
    parameters: [
      {
        parameter: "Eugenol percent weight by volume minimum",
        value: "2.2%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "4.9 + - 0.5",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "52.26%",
      },
      {
        parameter: "Specific Gravity",
        value: "0.93 + - 0.02",
      },
      {
        parameter: "Total dissolved solids percent by weight minimum",
        value: "11.0%",
      },
      {
        parameter: "Solubility Percent by Weight minimum",
        value: "100.0%",
      },
    ],
  },
  // {
  //   slug: "astra",
  //   name: "VYOMA ASTRA",
  //   subtitle: "Neem Based Plant Protector (50000 PPM)",
  //   image: "/Astra.webp",
  //   tags: [
  //     {
  //       label: "Disease Control",
  //       bgColor: "bg-[#2E5C8A]",
  //       textColor: "text-white",
  //     },
  //     {
  //       label: "Preventive",
  //       bgColor: "bg-[#2E5C8A]",
  //       textColor: "text-white",
  //     },
  //   ],
  //   gazetteNumber: "S.O. 3741(E)",
  //   gazetteDate: "13.08.2025",
  //   crop: "Tomato, Chili, Brinjal",
  //   dose: "1ml to 2ml per litre of water.",
  //   description:
  //     "A herbal formulation which contains several ingredients which has abundance of Antiviral properties and Antioxidants. When applied it enters plant through stomatal openings and moves to other tissues throughout the plant by translocating. The particles of antiviral differentiates inside the system and inhibits the multiplication in the infected cells, does not have any toxic effect on normal cells. It boosts natural disease resistance power in plants and stops the propagation of the virus into the next cells hence controls the virus replication and suppress virus disease symptoms. Can also use as a preventive measure.",
  // },
  {
    slug: "arka",
    name: "VYOMA ARKA",
    subtitle: "Biostimulant - Moringa Olifera Extract 13.5% (Liquid)",
    image: "/vyoma-arkaaa.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#115526]",
        textColor: "text-white",
      },
    ],
    description:
      'Moringa oleifera leaf extract (MLE) is widely regarded as a premier natural biostimulant due to its rich profile of growth-enhancing compounds. Often called the "Miracle Tree," its extract is used to boost crop yield, improve quality, and protect plants from environmental stress without the environmental footprint of synthetic chemicals.\n\nA herbal formulation that provides effective protection against large range of fungal and bacterial diseases such as seed and soil borne diseases, like root rot, seedling rot, wilts etc., other diseases such as downy and powdery mildew, blights, rots, leaf spots, anthracnose etc. Can be used as seed/seedling root treatment, sugarcane sett treatment, tuber treatment and rhizome treatments, soil drenching, for over ground diseases should be applied as foliar spray.',
    gazetteNumber: "S.O. 876(E)",
    gazetteDate: "16.02.2026",
    crop: "Tomato",
    dose: "Three foliar application at 1000 ml/ha",
    composition: [
      {
        ingredient: "Moringa Olifera Extract percent Weight by Volume Minimum",
        percentage: "13.5%",
      },
      {
        ingredient: "Citric acid Percent Weight by Volume minimum",
        percentage: "0.5%",
      },
      {
        ingredient: "Water percent weight by volume minimum",
        percentage: "86.0%",
      },
      {
        ingredient: "Total",
        percentage: "100.0%",
      },
    ],
    parameters: [
      {
        parameter: "Polyphenols percent weight by volume minimum",
        value: "0.03%",
      },
      {
        parameter: "Tannins percent by weight minimum",
        value: "0.04%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "2.8 + - 4.8",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "42.0%",
      },
      {
        parameter: "Specific Gravity",
        value: "0.99 + - 1.00",
      },
      {
        parameter: "Total dissolved solids percent by weight minimum",
        value: "0.067%",
      },
      {
        parameter: "Solubility Percent by Weight minimum",
        value: "100.0%",
      },
    ],
    keyAdvantages: [
      {
        title: "Abiotic Stress Tolerance",
        description:
          "MLE is exceptionally effective at mitigating stress from drought, salinity, and heat. It maintains the plant's water status (turgor pressure) and stabilizes cell membranes, preventing electrolyte leakage that typically occurs under stress.",
      },
      {
        title: "Growth & Yield Booster",
        description:
          "Rich in zeatin (a potent cytokinin), it stimulates cell division and elongation. This leads to stronger root systems, larger leaf area, and significantly higher biomass and grain yields.",
      },
      {
        title: "Nutrient Uptake Efficiency",
        description:
          "It acts as a natural chelator, helping plants absorb mineral nutrients (like Nitrogen, Phosphorus, and Potassium) more efficiently from the soil.",
      },
      {
        title: "Delayed Senescence",
        description:
          "The cytokinins in Moringa delay the aging of leaves (senescence), allowing plants to maintain photosynthetic activity for longer periods, which directly translates to higher crop productivity.",
      },
      {
        title: "Nutritional Bio-fortification",
        description:
          "Crops treated with Moringa extract often show elevated levels of proteins, sugars, and vitamins (especially Vitamin C) in the final produce.",
      },
    ],
    activeCompounds: [
      {
        name: "Zeatin",
        description:
          "A naturally occurring cytokinin that drives cell division and delays aging. Moringa has one of the highest natural concentrations of zeatin.",
      },
      {
        name: "Ascorbic Acid & Phenolics",
        description:
          "Strong antioxidants that scavenge Reactive Oxygen Species (ROS), protecting plant cells from oxidative damage during stress.",
      },
      {
        name: "Essential Minerals",
        description:
          "It is naturally rich in K, Ca, Fe, and Mg, which serve as instant plant food when applied as a foliar spray.",
      },
    ],
    applications: [
      {
        method: "Foliar Spray",
        benefit:
          "The most common method. Diluted extract (usually 3-5%) is sprayed directly on leaves, typically at critical growth stages (e.g., vegetative, flowering, and fruit set) for rapid absorption.",
      },
      {
        method: "Seed Priming",
        benefit:
          'Soaking seeds in a dilute Moringa solution before sowing improves germination rates and seedling vigor, giving crops a "head start."',
      },
    ],
  },
    {
    slug: "jiva",
    name: "VYOMA JIVA",
    subtitle: "Biostimulant - Vitamin (Alpha Tocopherol) 1 % Liquid",
    image: "/vyoma-jivaa.png",
    tags: [
      {
        label: "Vitamin",
        bgColor: "bg-[#B48E1C]",
        textColor: "text-white",
      },
      // {
      //   label: "Botanical extracts",
      //   bgColor: "bg-[#B48E1C]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Sunflower oil and extracts (like bark and seed) and Cotton Seed Oil serve as effective Biostimulants by boosting metabolism, nutrient efficiency, and resilience against salinity and drought. Rich in phenolic acids and antioxidants, these natural derivatives enhance plant growth and health. A unique and state of the art Herbal Product which contains all nutrition's required for the Plant to boost the immunity and enhance the growth, Improves the Aging process in plants also known as the senescence. Better flower enhancer & flower Stimulator, Controls the flower drops, Stimulates the flower organisms and ensure healthy fruit set, Improves the Fruit setting and healthy shining. Improves the disease resistance. Also can be used as Soil Conditioner.",
    gazetteNumber: "S.O. 3741(E)",
    gazetteDate: "13.08.2025",
    crop: "Chilli",
    dose: "Three foliar application at 1000 ml/ha",
    composition: [
      {
        ingredient:
          "Alpha Tocopherol (Vitamin-E) (Source: Sunflower Oil) percent Weight by Volume Minimum",
        percentage: "1.0%",
      },
      {
        ingredient: "Tween 80 Percent Weight by Volume minimum",
        percentage: "6.0%",
      },
      {
        ingredient: "Cotton Seed Oil percent weight by volume minimum",
        percentage: "93.0%",
      },
      {
        ingredient: "Total",
        percentage: "100.0%",
      },
    ],
    parameters: [
      {
        parameter: "Alpha Tocopherol weight by volume minimum",
        value: "1.0%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "5.2 + - 0.5",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "51.79%",
      },
      {
        parameter: "Specific Gravity",
        value: "0.93 + - 0.02",
      },
      {
        parameter: "Solubility Percent by Weight minimum",
        value: "94.21%",
      },
    ],
    keyAdvantages: [
      {
        title: "Stress Tolerance",
        description:
          "Reduces oxidative stress (ROS) by up to 30%, stabilizing plants during salt and drought conditions.",
      },
      {
        title: "Early Growth",
        description:
          "Seed priming accelerates germination and increases leaf and shoot development.",
      },
      {
        title: "Nutrient Efficiency",
        description:
          "Enhances uptake and improves chlorophyll content through a blend of amino acids, minerals, and polyphenols.",
      },
      {
        title: "Developmental Support",
        description:
          "Promotes thicker stems and higher biomass while mitigating negative stress responses.",
      },
      {
        title: "Sustainability",
        description:
          "Converts agricultural waste into a safe, low-cost, eco-friendly alternative to synthetic chemicals.",
      },
    ],
    applications: [
      {
        method: "Foliar Spray",
        benefit: "Boosts metabolism and chlorophyll.",
      },
      {
        method: "Seed Priming",
        benefit: "Strengthens early resistance and vigor.",
      },
    ],
  },
  
  {
    slug: "rudra",
    name: "VYOMA RUDRA",
    subtitle: "Biostimulant - Garlic Extract 1.6% (Liquid)",
    image: "/Rudraa.webp",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#1F5571]",
        textColor: "text-white",
      },
    ],
    description:
      "Garlic oil acts as a potent, broad-spectrum natural insecticide and repellent due to its high concentration of sulfur-containing compounds like diallyl disulfide and diallyl sulphide.\n\nAn Herbal Formulation contains several ingredients which has properties to control the infestation of broad spectrum of sucking Pest, Flying Insects and Larvae, without causing any adverse effect on the plants, the product has also got repelling property which can repel the flying insects, easily biodegradable, residue free and eco friendly product.",
    gazetteNumber: "S.O. 876(E)",
    gazetteDate: "16.02.2026",
    crop: "Tomato",
    dose: "Three foliar application at 500 ml/ha",
    composition: [
      {
        ingredient: "Garlic Oil percent Weight by Volume Minimum",
        percentage: "1.6%",
      },
      {
        ingredient: "Tween 80 percent by weight maximum",
        percentage: "6.0%",
      },
      {
        ingredient: "Cotton Seed Oil percent weight by volume minimum",
        percentage: "92.4%",
      },
      {
        ingredient: "Total",
        percentage: "100.0%",
      },
    ],
    parameters: [
      {
        parameter: "Ally Sulphides percent weight by volume minimum",
        value: "1%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "4.1 + - 0.5",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "52.34%",
      },
      {
        parameter: "Specific Gravity",
        value: "0.94+ -0.02",
      },
      {
        parameter: "Solubility percent by weight minimum",
        value: "96.52%",
      },
      {
        parameter: "Total dissolved solids percent by Weight minimum",
        value: "10.6%",
      },
    ],
    howItWorks: [
      {
        title: "Repellency",
        description:
          'The strong odor of garlic masks the scents that attract pests to plants, creating a "garlic breath" effect that drives insects away.',
      },
      {
        title: "Toxicity",
        description:
          "It causes physiological stress, including progressive paralysis and reduced respiration rates in insects.",
      },
      {
        title: "Fumigant Action",
        description:
          "Volatile compounds in the oil can disrupt the recognition process of host plants and interfere with insect walking behavior.",
      },
      {
        title: "Anti-feedant",
        description:
          "Pests are less likely to feed on or lay eggs on foliage treated with garlic oil.",
      },
    ],
  },
  {
    slug: "raksha",
    name: "VYOMA RAKSHA",
    subtitle: "Biostimulant - Moringa Olifera Extract 40% (Liquid)",
    image: "/raksha.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#C74242]",
        textColor: "text-white",
      }
    ],
    description:
      "Moringa oleifera is highly effective as a natural, eco-friendly antifungal, antibacterial, and antiviral agent for plant disease management. Extracts from its leaves, seeds, and roots contain bioactive compounds—including phenolic acids, flavonoids, and glucosinolates—that inhibit the growth of various plant pathogens.",
    gazetteNumber: "S.O. 876(E)",
    gazetteDate: "16.02.2026",
    crop: "Chilli",
    dose: "Three foliar application at 500 ml/ha",
    composition: [
      {
        ingredient: "Moringa Olifera Extract percent Weight by Volume Minimum",
        percentage: "40.0%",
      },
      {
        ingredient: "Potassium Sorbate percent by weight maximum",
        percentage: "0.3%",
      },
      {
        ingredient: "Glycerol percent by weight maximum",
        percentage: "12.0%",
      },
      {
        ingredient: "Tween 80 percent by weight maximum",
        percentage: "0.5%",
      },
      {
        ingredient: "Water percent weight by volume minimum",
        percentage: "QS",
      },
      {
        ingredient: "Total",
        percentage: "100.0%",
      },
    ],
    parameters: [
      {
        parameter: "Amino Acid percent weight by volume minimum",
        value: "4%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "4.0 + - 5.0",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "20.0%",
      },
      {
        parameter: "Specific Gravity",
        value: "1.045+ -0.05",
      },
      {
        parameter: "Solubility percent by weight minimum",
        value: "76%",
      },
      {
        parameter: "Total dissolved solids percent by Weight minimum",
        value: "18.0%",
      },
    ],
    keyAdvantages: [
      {
        title: "Antifungal Activity on Plants",
        description:
          "Moringa leaf and root extracts have demonstrated significant ability to control major plant pathogenic fungi, particularly soil-borne and foliar diseases. Target Pathogens: Effective against Fusarium spp. (wilt), Rhizoctonia solani (damping-off/stem rot), Athelia rolfsii, Aspergillus niger, Alternaria solani, and Penicillium species. Moringa extract at 15–20% concentration can completely inhibit the mycelial growth of Fusarium oxysporum and F. solani. It is used as a natural, sustainable bio-pesticide to replace chemical fungicides, with aqueous extracts often showing higher inhibitory action than solvent extracts.",
      },
      {
        title: "Antibacterial Activity on Plants",
        description:
          "Moringa extracts are highly potent against both Gram-positive and Gram-negative plant bacteria, breaking down cell walls and membranes, leading to leakage of cytoplasmic content. Target Pathogens: Pseudomonas syringae, Pseudomonas putida, Agrobacterium tumefaciens, and Bacillus subtilis. Moringa seed extract contains pterygospermin, a compound with strong antibiotic properties against Pseudomonas aeruginosa and Bacillus subtilis.",
      },
      {
        title: "Antiviral Activity on Plants",
        description:
          "Scientific literature reports that Moringa leaf extracts possess virucidal properties and can hinder the spread of plant viruses by boosting plant immunity. Components such as thiocarbamates and niaziminin inhibit viral attachment and penetration. Studies have shown effectiveness against the Newcastle disease virus and potentially other plant-related viral pathologies.",
      },
      {
        title: "Dual Function: Biostimulant & Pathogen Control",
        description:
          'Moringa Leaf Extract (MLE) acts as a "miracle" biostimulant that enhances plant defense mechanisms while fighting pathogens. Growth Enhancement: MLE stimulates plant growth, root development, and photosynthetic efficiency under both favorable and stressed conditions (salt/drought). Stress Mitigation: It increases antioxidant enzyme activity (POX, APX) and raises phenol and flavonoid concentrations, which help plants withstand environmental stress.',
      },
    ],
  },
{
    slug: "stira",
    name: "VYOMA STIRA",
    subtitle: "Biostimulant -  Moringa Olifera Extract 35% (Liquid)",
    image: "/vyoma-stiraaa.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#4A7C59]",
        textColor: "text-white",
      },
      // {
      //   label: "Efficiency",
      //   bgColor: "bg-[#4A7C59]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Spraying Moringa Leaf Extract (MLE) on plants acts as a natural, low-cost biostimulant that increases crop yields by 13–40% and enhances growth, development, and stress resistance. Rich in cytokinins (zeatin), potassium, and antioxidants, it boosts chlorophyll content, root development, and nutrient uptake while accelerating seed germination and overall plant immunity.\n\nA herbal formulation that provides effective protection against large range of fungal and bacterial diseases such as seed and soil borne diseases, like root rot, seedling rot, wilts etc., other diseases such as downy and powdery mildew, blights, rots, leaf spots, anthracnose etc. Can be used as seed/seedling root treatment, sugarcane sett treatment, tuber treatment and rhizome treatments, soil drenching, for over ground diseases should be applied as foliar spray.",
    gazetteNumber: "S.O. 876(E)",
    gazetteDate: "16.02.2026",
    crop: "Chilli",
    dose: "Three foliar application at 500 ml/ha",
    composition: [
      {
        ingredient: "Moringa Olifera Extract percent Weight by Volume Minimum",
        percentage: "35.0%",
      },
      {
        ingredient: "Potassium Sorbate percent by weight maximum",
        percentage: "0.3%",
      },
      {
        ingredient: "Glycerol percent by weight maximum",
        percentage: "15.0%",
      },
      {
        ingredient: "Tween 80 percent by weight maximum",
        percentage: "0.5%",
      },
      {
        ingredient: "Dextrin percent by weight maximum",
        percentage: "0.3%",
      },
      {
        ingredient: "Water percent weight by volume minimum",
        percentage: "QS",
      },
      {
        ingredient: "Total",
        percentage: "100.0%",
      },
    ],
    parameters: [
      {
        parameter: "Amino Acid percent weight by volume minimum",
        value: "3.00%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "4.0 + - 5.0",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "27.9%",
      },
      {
        parameter: "Specific Gravity",
        value: "1.059+ -0.05",
      },
      {
        parameter: "Solubility percent by weight minimum",
        value: "80%",
      },
      {
        parameter: "Total dissolved solids percent by Weight minimum",
        value: "20.0%",
      },
    ],
    keyAdvantages: [
      {
        title: "Increased Yield and Growth",
        description:
          "Studies indicate that applying MLE can enhance crop productivity by over 30%. It boosts seedling vigor, increases root/shoot biomass, and increases leaf area.",
      },
      {
        title: "Abiotic Stress Tolerance",
        description:
          "MLE aids plants in resisting environmental stressors like drought, high salinity, and extreme temperatures. It helps maintain optimum water status and membrane stability in cells.",
      },
      {
        title: "Rich Nutrient and Growth Hormone Profile",
        description:
          "MLE is rich in plant growth hormones (specifically zeatin, a type of cytokinin) that delay plant aging (senescence) and stimulate cell division. It also provides essential minerals like calcium, potassium, and magnesium.",
      },
      {
        title: "Improved Nutritional Quality",
        description:
          "Plants treated with MLE often exhibit higher chlorophyll levels, enhanced antioxidant defense systems, and improved nutritional quality (higher protein and mineral content in crops).",
      },
      {
        title: "Natural Growth Promoter",
        description:
          "As a natural alternative to synthetic fertilizers, it offers a sustainable, cost-effective way to boost crop health, usable on crops such as maize, radishes, and leafy vegetables.",
      },
    ],
    applications: [
      {
        method: "Concentration",
        benefit:
          "It is generally recommended to dilute the extract, with studies citing success at a 1:30 or 1:40 dilution ratio.",
      },
      {
        method: "Application Timing",
        benefit:
          "Spraying is most effective during early growth stages, 15 and 30 days after planting, or to alleviate temporary stress conditions.",
      },
    ],
  },

  // {
  //   slug: "jeevani",
  //   name: "VYOMA JEEVANI",
  //   subtitle: "Neem Based Plant Protector (10000 PPM)",
  //   image: "/Jeevani.webp",
  //   tags: [
  //     {
  //       label: "Vitality",
  //       bgColor: "bg-[#7B4B94]",
  //       textColor: "text-white",
  //     },
  //     {
  //       label: "Growth",
  //       bgColor: "bg-[#7B4B94]",
  //       textColor: "text-white",
  //     },
  //   ],
  //   description:
  //     "A unique and state of the art Herbal Product which contains all nutrition's required for the Plant to boost the immunity and enhance the growth. Improves the Aging process in plants also known as the senescence. Better flower enhancer & flower Stimulator, Controls the flower drops, Stimulates the flower organisms and ensure healthy fruit set, Improves the Fruit setting and healthy shining. Improves the disease resistance. Also can be used as Soil Conditioner.",
  //   gazetteNumber: "S.O. 3741(E)",
  //   gazetteDate: "13.08.2025",
  //   crop: "All Crops",
  //   dose: "1 ml per litre of Water.",
  // },
  // {
  //   slug: "silveda",
  //   name: "SILVEDA",
  //   subtitle: "Premium Botanical Extract",
  //   image: "/Silveda.png",
  //   tags: [
  //     {
  //       label: "Premium",
  //       bgColor: "bg-[#8B7355]",
  //       textColor: "text-white",
  //     },
  //     {
  //       label: "Natural",
  //       bgColor: "bg-[#8B7355]",
  //       textColor: "text-white",
  //     },
  //   ],
  //   description:
  //     "Premium botanical formulation designed for superior crop performance, combining traditional wisdom with modern science to deliver exceptional results in plant health and productivity.",
  // },
  // {
  //   slug: "silveda-pro",
  //   name: "SILVEDA PRO",
  //   subtitle: "Advanced Professional Formula",
  //   image: "/Silveda_Pro.png",
  //   tags: [
  //     {
  //       label: "Professional",
  //       bgColor: "bg-[#6B5D4F]",
  //       textColor: "text-white",
  //     },
  //     {
  //       label: "Advanced",
  //       bgColor: "bg-[#6B5D4F]",
  //       textColor: "text-white",
  //     },
  //   ],
  //   description:
  //     "Enhanced professional-grade formulation offering advanced protection and growth benefits, specifically engineered for demanding agricultural applications and maximum crop yield.",
  // },
  // {
  //   slug: "vriddhi",
  //   name: "VYOMA VRIDDHI",
  //   subtitle: "Neem Based Fungicide (30000 PPM)",
  //   image: "/Astra.webp",
  //   tags: [
  //     {
  //       label: "Fungicide",
  //       bgColor: "bg-[#3D6B4F]",
  //       textColor: "text-white",
  //     },
  //     {
  //       label: "Disease Control",
  //       bgColor: "bg-[#3D6B4F]",
  //       textColor: "text-white",
  //     },
  //   ],
  //   description:
  //     "A herbal formulation that provides effective protection against large range of fungal and bacterial diseases such as seed and soil borne diseases, like root rot, seedling rot, wilts etc., other diseases such as downy and powdery mildew, blights, rots, leaf spots, anthracnose etc. Can be used as seed/seedling root treatment, sugarcane sett treatment, tuber treatment and rhizome treatments, soil drenching, for over ground diseases should be applied as foliar spray.",
  //   gazetteNumber: "S.O. 3741(E)",
  //   gazetteDate: "13.08.2025",
  //   crop: "All Crops",
  //   dose: "1ml to 2ml per litre of Water.",
  // },
  // {
  //   slug: "garuda",
  //   name: "VYOMA GARUDA",
  //   subtitle: "Neem Based Insecticide (100000 PPM)",
  //   image: "/Stira.webp",
  //   tags: [
  //     {
  //       label: "Insecticide",
  //       bgColor: "bg-[#7A4E2D]",
  //       textColor: "text-white",
  //     },
  //     {
  //       label: "Pest Control",
  //       bgColor: "bg-[#7A4E2D]",
  //       textColor: "text-white",
  //     },
  //   ],
  //   description:
  //     "An Herbal Formulation contains several ingredients which has properties to control the infestation of broad spectrum of sucking Pest, Flying Insects and Larvae, without causing any adverse effect on the plants, the product has also got repelling property which can repel the flying insects, easily biodegradable, residue free and eco friendly product.",
  //   gazetteNumber: "S.O. 3741(E)",
  //   gazetteDate: "13.08.2025",
  //   crop: "All Crops",
  //   dose: "1ml to 2ml per litre of water.",
  // },
  {
    slug: "ojas",
    name: "VYOMA OJAS",
    subtitle: "Biostimulant - Adhatoda Vasica Extract 2% (Liquid)",
    image: "/ojasss.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#4B947B]",
        textColor: "text-white",
      },
      // {
      //   label: "Vitality",
      //   bgColor: "bg-[#4B947B]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Vyoma Ojas is a potent biostimulant formulated with Adhatoda Vasica extract. It enhances plant growth and vitality through its rich profile of natural bioactive compounds, improving metabolic processes and nutrient use efficiency for crops like Chilli and Tomato.",
    gazetteNumber: "S.O. 3741(E)",
    gazetteDate: "13.08.2025",
    crop: "Chilli and Tomato",
    dose: "Chilli- Three foliar applications at 1000 ml/ha, Tomato - Three foliar application at 1250 ml/ha",
    composition: [
      {
        ingredient: "Plant Extract (Adhatoda Vasica) per cent by weight minimum",
        percentage: "2.00%",
      },
      {
        ingredient:
          "Adjuvant (Polyoxyethylene sorbitan triolearate) Percent weight by Volume minimum",
        percentage: "50.00%",
      },
      {
        ingredient: "Vegetable (Soybean) oil percent by weight minimum",
        percentage: "48.00%",
      },
      {
        ingredient: "Total",
        percentage: "100.00%",
      },
    ],
    parameters: [
      {
        parameter: "Vasicine ppm, minimum",
        value: "100.00%",
      },
      {
        parameter: "pH (1% aqueous solution)",
        value: "6.5 + -7.5",
      },
      {
        parameter: "Total Organic carbon percent w/w",
        value: "38.00%",
      },
      {
        parameter: "Specific Gravity",
        value: "0.85 + -1.05",
      },
      {
        parameter: "Solubility percent by weight minimum",
        value: "100.00%",
      },
      {
        parameter: "Total dissolved solids percent, by weight, minimum",
        value: "1.50%",
      },
    ],
  },
  {
    slug: "citara",
    name: "VYOMA CITARA",
    subtitle: "Biostimulant - Brassica Juncea seed extract - 0.2% (liquid)",
    image: "/citaraa.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#D4A017]",
        textColor: "text-white",
      },
      // {
      //   label: "Natural",
      //   bgColor: "bg-[#D4A017]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Vyoma Citara is a specialized biostimulant formulated with Brassica juncea (Brown mustard) seed extract. It is designed to enhance metabolic efficiency and promote robust growth, specifically improving crop health and yield quality for Cucumber crops.",
    gazetteNumber: "S.O. 3741(E)",
    gazetteDate: "13.08.2025",
    crop: "Cucumber",
    dose: "Three foliar applications at 750 ml/ha",
    composition: [
      {
        ingredient: "Brassica juncea seed extract percent by weight maximum",
        percentage: "0.2%",
      },
      {
        ingredient: "Iso Prophyl alchohol percent by volume",
        percentage: "50%",
      },
      {
        ingredient: "Water Percent by weight",
        percentage: "50%",
      },
      {
        ingredient: "Total",
        percentage: "100%",
      },
    ],
    parameters: [
      {
        parameter: "Gallic acid percent, by weight, minimum",
        value: "0.000247%",
      },
      {
        parameter: "Total dissolved solids percent by weight, minimum",
        value: "0.06%",
      },
      {
        parameter: "pH (50% aqueous solution)",
        value: "6.4 + - 0.5",
      },
      {
        parameter: "Specific Gravity",
        value: "0.70 +- 0.02",
      },
      {
        parameter: "Solubility percent by weight, minimum",
        value: "100.00%",
      },
      {
        parameter: "Total organic carbon percent by weight, minimum",
        value: "1.14%",
      },
    ],
  },
  {
    slug: "tatva",
    name: "VYOMA TATVA",
    subtitle: "Biostimulant - (Alkyl Polyglucoside (Source: Cocos nucifera fruit) 38% liquid)",
    image: "/vyoma-tatvaa.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#2E5C8A]",
        textColor: "text-white",
      },
      // {
      //   label: "Efficiency",
      //   bgColor: "bg-[#2E5C8A]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Vyoma TATVA is a high-performance biostimulant formulated with Alkyl Polyglucoside derived from Cocos nucifera (coconut) fruit. It acts as a natural surfactant and wetting agent, significantly enhancing the coverage and absorption of foliar applications. Enriched with Tall oil fatty acids, it supports plant health and improves nutrient uptake efficiency, making it particularly effective for crops like Potato.",
    gazetteNumber: "S.O. 876(E)",
    gazetteDate: "16.02.2026",
    crop: "Potato",
    dose: "Three foliar application at 2 ltr/ha",
    composition: [
      {
        ingredient:
          "Alkyl polyglucoside(source: cocos nucifera fruit) percent Weight by Volume Minimum",
        percentage: "38.00%",
      },
      {
        ingredient: "Tall oil fatty acids Percent Weight by Volume minimum",
        percentage: "7.00%",
      },
      {
        ingredient: "Water percent weight by volume minimum",
        percentage: "55.00%",
      },
      {
        ingredient: "Total",
        percentage: "100.00%",
      },
    ],
    parameters: [
      {
        parameter: "Alkyl polyglucoside percent weight by volume minimum",
        value: "30.00%",
      },
      {
        parameter: "pH (as such )",
        value: "10.68+ - 0.5",
      },
      {
        parameter: "Specific Gravity",
        value: "1.085 + - 0.02",
      },
      {
        parameter: "Total organic carbon percent by weight by volume minimum",
        value: "17.88%",
      },
      {
        parameter: "Total dissolved solids percent by weight minimum",
        value: "59.38%",
      },
      {
        parameter: "Solubility Percent by Weight minimum",
        value: "99.34%",
      },
    ],
  },
  {
    slug: "tejas",
    name: "VYOMA TEJAS",
    subtitle: "Biostimulant - (Cytokinin (Zea mays kernel) 0.2% (liquid))",
    image: "/vyoma-tejass.png",
    tags: [
      {
        label: "Botanical extracts",
        bgColor: "bg-[#4A7C59]",
        textColor: "text-white",
      },
      // {
      //   label: "Growth",
      //   bgColor: "bg-[#4A7C59]",
      //   textColor: "text-white",
      // },
    ],
    description:
      "Vyoma TEJAS is a specialized biostimulant enriched with natural Cytokinin derived from Zea mays (corn) kernels. It acts as a powerful plant growth regulator that stimulates cell division and promotes robust plant development. Specifically designed to enhance flowering and fruit set in crops like Capsicum, it improves overall metabolic efficiency and crop yield.",
    gazetteNumber: "S.O. 876 (E)",
    gazetteDate: "16.02.2026",
    crop: "Capsicum",
    dose: "Three foliar application at 750 ml/ha",
    composition: [
      {
        ingredient:
          "Cytokinin (Source: Zea maya kernel) percent Weight by Volume Minimum",
        percentage: "0.02%",
      },
      {
        ingredient: "Potassium sorbate Percent Weight by Volume minimum",
        percentage: "0.001%",
      },
      {
        ingredient: "Demineralized aqua percent weight",
        percentage: "QS",
      },
      {
        ingredient: "Total",
        percentage: "100.00%",
      },
    ],
    parameters: [
      {
        parameter: "Cytokinin percent weight by volume minimum",
        value: "0.20%",
      },
      {
        parameter: "pH (10% aqueous solution)",
        value: "6.5 + - 0.5",
      },
      {
        parameter: "Organic carbon percent by weight minimum",
        value: "0.91%",
      },
      {
        parameter: "Specific Gravity",
        value: "1.01 + - 0.02",
      },
      {
        parameter: "Solubility Percent by Weight minimum",
        value: "100.00%",
      },
      {
        parameter: "Total dissolved solids percent by weight minimum",
        value: "0.15%",
      },
    ],
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((product) => product.slug === slug.toLowerCase());
};
