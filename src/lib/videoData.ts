export interface VideoItem {
  id: string;
  title: string;
  src: string;
  thumbnail?: string;
  description?: string;
}

export interface ProductVideos {
  [productSlug: string]: VideoItem[];
}

export const productVideos: ProductVideos = {
  mitra: [
    {
      id: "mitra-1",
      title: "How to Use MITRA",
      src: "/Mitra.mp4",
      thumbnail: "/mitra.png",
      description:
        "Learn how to mix and apply MITRA for optimal protection in your crops.",
    },
  ],
  astra: [
    {
      id: "astra-1",
      title: "How to Use ASTRA",
      src: "/VyomaAstra.mp4",
      thumbnail: "/Astra.webp",
      description:
        "Step-by-step guide to applying ASTRA for broad-spectrum antiviral protection.",
    },
  ],
  jiva: [
    {
      id: "jiva-1",
      title: "How to Use JIVA",
      src: "/Jiva.mp4",
      thumbnail: "/Jiva.webp",
      description:
        "Learn how JIVA boosts growth, immunity, and yield in your crops.",
    },
  ],
  jeevani: [
    {
      id: "jeevani-1",
      title: "How to Use JEEVANI",
      src: "/Jeevani.mp4",
      thumbnail: "/Jeevani.webp",
      description:
        "Discover how JEEVANI enhances plant vitality, flowering, and fruit setting.",
    },
  ],
  raksha: [
    {
      id: "raksha-1",
      title: "How to Use RAKSHA",
      src: "/Raksha.mp4",
      thumbnail: "/Raksha.webp",
      description:
        "See how RAKSHA controls sucking pests and flying insects naturally.",
    },
  ],
  "silveda-pro": [
    {
      id: "silveda-pro-1",
      title: "How to Use SILVEDA PRO",
      src: "/VyomaSilvedaPro.mp4",
      thumbnail: "/Silveda_Pro.png",
      description:
        "Advanced application guide for SILVEDA PRO professional-grade formula.",
    },
  ],
  silveda: [
    {
      id: "silveda-1",
      title: "How to Use SILVEDA",
      src: "/VyomaSilveda.mp4",
      thumbnail: "/Silveda.png",
      description:
        "Learn how to apply SILVEDA premium botanical extract for superior crop performance.",
    },
  ],
  arka: [
    {
      id: "arka-1",
      title: "How to Use ARKA",
      src: "/Arka.mp4",
      thumbnail: "/Arka.webp",
      description:
        "Step-by-step guide to applying ARKA for fungal and bacterial immunity boosting.",
    },
  ],
  stira: [
    {
      id: "stira-1",
      title: "How to Use STIRA",
      src: "/Arka.mp4",
      thumbnail: "/Stira.webp",
      description:
        "Learn how STIRA provides effective protection against fungal and bacterial diseases.",
    },
  ],
  rudra: [
    {
      id: "rudra-1",
      title: "How to Use RUDRA",
      src: "/Rudra.mp4",
      thumbnail: "/Rudra.webp",
      description:
        "See how RUDRA controls sucking pests, flying insects, and larvae through natural action.",
    },
  ],
  "neem-based-arka": [
    {
      id: "neem-based-arka-1",
      title: "How to Use ARKA (Neem)",
      src: "/Arka.mp4",
      thumbnail: "/Arka.webp",
      description:
        "Harness the power of neem with ARKA for broad-spectrum immunity enhancement.",
    },
  ],
  "biostimulant-rudra": [
    {
      id: "biostimulant-rudra-1",
      title: "How to Use BIOSTIMULANT RUDRA",
      src: "/Rudra.mp4",
      thumbnail: "/Rudra.webp",
      description:
        "Advanced biostimulant application guide for superior pest management.",
    },
  ],
  "biostimulant-arka": [
    {
      id: "biostimulant-arka-1",
      title: "How to Use BIOSTIMULANT ARKA",
      src: "/Arka.mp4",
      thumbnail: "/Arka.webp",
      description:
        "Powerful biostimulant formula for accelerated plant development and natural crop defenses.",
    },
  ],
};

export const getVideosByProductSlug = (slug: string): VideoItem[] => {
  return productVideos[slug.toLowerCase()] || [];
};

export const allVideos: VideoItem[] = Object.values(productVideos).flat();
