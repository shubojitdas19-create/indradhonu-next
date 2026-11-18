import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Indradhonu Art Academy | ইন্দ্রধনু আর্ট অ্যাকাডেমি",
    short_name: "Indradhonu",
    description:
      "Premier Fine Arts Academy & Original Student Art Gallery in Haltu, Kolkata. Mentorship under Sudeshna Chakraborty.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfaf6",
    theme_color: "#5c1d24",
    icons: [
      {
        src: "/images/logo2.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/logo2.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
