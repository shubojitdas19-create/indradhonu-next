import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Manrope, Newsreader } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const bodoni = Newsreader({
  variable: "--font-bodoni",
  style: ["normal", "italic"],
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const anek = Anek_Bangla({
  variable: "--font-anek",
  subsets: ["bengali", "latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Indradhonu Art Academy | ইন্দ্রধনু আর্ট অ্যাকাডেমি — Fine Art Classes & Student Shop in Kolkata",
    template: "%s | Indradhonu Art Academy",
  },
  description:
    "Indradhonu Art Academy (Estd. 2002), Haltu, Kolkata. Premier fine arts school offering pencil sketch, watercolour, oil, acrylic & Kalighat pat classes under artist Sudeshna Chakraborty. Board examinations via Calcutta Talent Search School & Pracheen Kala Kendra. Studio & live online batches.",
  applicationName: "Indradhonu Art Academy",
  keywords: [
    // Brand & Identity
    "Indradhonu Art Academy",
    "Indradhonu",
    "Indradhonu Kolkata",
    "Indradhonu Haltu",
    "ইন্দ্রধনু আর্ট অ্যাকাডেমি",
    "ইন্দ্রধনু অঙ্কন বিদ্যালয়",
    "Sudeshna Chakraborty",
    "Sudeshna Chakraborty art teacher Kolkata",
    // Local Neighborhoods & South Kolkata
    "drawing classes Haltu",
    "art school Kolkata",
    "art classes near Ramlal Bazar Haltu",
    "drawing school in Kasba",
    "art academy in Jadavpur",
    "art classes South Kolkata",
    "drawing school Kolkata 700078",
    "art classes near Gariahat Dhakuria",
    "fine art classes near me Kolkata",
    // Age Groups & Learning Formats
    "drawing classes for kids Kolkata",
    "painting classes for children Kolkata",
    "art classes for adults Kolkata",
    "weekend art classes for adults Kolkata",
    "online drawing classes Kolkata",
    "live online art classes Google Meet",
    // Mediums & Classical Traditions
    "watercolour classes Kolkata",
    "pencil sketching and shading classes",
    "oil painting classes Kolkata",
    "acrylic painting classes Kolkata",
    "Kalighat pat painting classes",
    "Bengal folk art workshops Kolkata",
    "fabric painting classes Kolkata",
    "3D relief painting craft classes",
    "bottle art and craft classes Kolkata",
    // Board Certifications & Affiliations
    "Calcutta Talent Search School affiliated art center",
    "Pracheen Kala Kendra art diploma Kolkata",
    "certified fine arts examination Kolkata",
    "board certified art school Kolkata",
    // Artwork Acquisition & Gallery
    "buy student art Kolkata",
    "original student paintings Kolkata",
    "buy Kalighat pat painting online",
    "affordable handmade paintings Kolkata",
    "Bengal art collection for home decor",
  ],
  authors: [{ name: "Sudeshna Chakraborty", url: SITE_URL }],
  creator: "Indradhonu Art Academy",
  publisher: "Indradhonu Art Academy",
  category: "Education",
  classification: "Fine Arts Academy and Student Art Gallery",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Indradhonu Art Academy",
    title: "Indradhonu Art Academy | ইন্দ্রধনু আর্ট অ্যাকাডেমি — Art Classes in Kolkata",
    description:
      "Premier fine arts academy in Haltu, South Kolkata since 2002. Learn under eminent artist Sudeshna Chakraborty, acquire authentic student artwork, and prepare for board certifications.",
    images: [
      {
        url: "/images/hero-studio.png",
        width: 1200,
        height: 630,
        alt: "Indradhonu Art Academy Studio, Haltu, Kolkata — Students painting together",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indradhonu Art Academy | Kolkata Fine Arts & Student Gallery",
    description:
      "Premier art academy guiding learners from first pencil stroke to certified exhibition masterworks in Haltu, Kolkata.",
    images: ["/images/hero-studio.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo2.png",
    apple: "/images/logo2.png",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Haltu, Kolkata, West Bengal",
    "geo.position": "22.5085;88.3792",
    "ICBM": "22.5085, 88.3792",
    "language": "English, Bengali",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f4ec",
  width: "device-width",
  initialScale: 1,
};

// 1. Organization & Local Art School Schema
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "ArtGallery", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "Indradhonu Art Academy",
  alternateName: [
    "ইন্দ্রধনু আর্ট অ্যাকাডেমি",
    "Indradhonu",
    "Indradhanu Art Academy",
    "Indradhonu School of Art",
    "ইন্দ্রধনু",
  ],
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo2.png`,
  image: [
    `${SITE_URL}/images/hero-studio.png`,
    `${SITE_URL}/images/principal-sudeshna.png`,
    `${SITE_URL}/images/cultural-art-workshop.png`,
  ],
  description:
    "Premier fine arts academy founded in 2002 by Sudeshna Chakraborty in Haltu, South Kolkata. Guiding children and adults in pencil sketch, watercolour, acrylic, and Bengal folk art with board affiliations.",
  founder: {
    "@type": "Person",
    name: "Sudeshna Chakraborty",
    jobTitle: "Principal & Founder",
    description: "Eminent fine arts educator with over two decades of guided pedagogical mentorship in Kolkata.",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "8, South Purbachal Road, near Ramlal Bazar, Amra Sabai Club, Haltu",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700078",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 22.5085,
    longitude: 88.3792,
  },
  telephone: "+919674195051",
  priceRange: "₹600 - ₹2500",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking",
  sameAs: ["https://www.facebook.com/share/1JVppRjrAr/"],
  areaServed: [
    { "@type": "City", name: "Kolkata" },
    { "@type": "AdministrativeArea", name: "South 24 Parganas" },
    { "@type": "AdministrativeArea", name: "West Bengal" },
    { "@type": "Country", name: "India" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "16:00",
      closes: "20:00",
    },
  ],
};

// 2. WebSite Schema with Sitelinks Search
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Indradhonu Art Academy",
  alternateName: "ইন্দ্রধনু আর্ট অ্যাকাডেমি",
  url: SITE_URL,
  inLanguage: ["en-IN", "bn-IN"],
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/shop?category={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// 3. Google Course Carousel Schemas
const coursesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Fine Art Courses & Mediums at Indradhonu Art Academy",
  itemListElement: [
    {
      "@type": "Course",
      position: 1,
      name: "Pencil Sketch & Shading (পেন্সিল স্কেচ)",
      description: "Observation-driven drawing, perspective study, proportional anatomy, and graphite tonal grading.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
        sameAs: SITE_URL,
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "onsite",
          location: "Haltu Studio, Kolkata",
        },
        {
          "@type": "CourseInstance",
          courseMode: "online",
        },
      ],
      offers: {
        "@type": "Offer",
        category: "Tuition",
        price: "600",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "Course",
      position: 2,
      name: "Watercolour Painting (জলরং)",
      description: "Transparent wet-on-wet washes, pigment bleeding control, Bengal landscape painting, and color harmony.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
        sameAs: SITE_URL,
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "onsite",
          location: "Haltu Studio, Kolkata",
        },
        {
          "@type": "CourseInstance",
          courseMode: "online",
        },
      ],
      offers: {
        "@type": "Offer",
        category: "Tuition",
        price: "600",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "Course",
      position: 3,
      name: "Oil & Acrylic Painting (তৈলচিত্র ও অ্যাক্রিলিক)",
      description: "Impasto, canvas priming, oil glazing, modern acrylic brushwork, and portraiture composition.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
        sameAs: SITE_URL,
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "onsite",
          location: "Haltu Studio, Kolkata",
        },
      ],
      offers: {
        "@type": "Offer",
        category: "Tuition",
        price: "1000",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "Course",
      position: 4,
      name: "Kalighat Pat & Bengal Folk Art (কালীঘাট পট ও লোকশিল্প)",
      description: "Centuries-old Bengal folk tradition featuring bold sweeping contours, organic natural dyes, and historical iconography.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
        sameAs: SITE_URL,
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "onsite",
          location: "Haltu Studio, Kolkata",
        },
        {
          "@type": "CourseInstance",
          courseMode: "online",
        },
      ],
      offers: {
        "@type": "Offer",
        category: "Tuition",
        price: "800",
        priceCurrency: "INR",
      },
    },
    {
      "@type": "Course",
      position: 5,
      name: "3D Relief, Fabric & Bottle Craft (বিশেষ কারুশিল্প)",
      description: "Mixed media craft, fabric painting, bottle upcycling, and textured clay 3D relief sculptures.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
        sameAs: SITE_URL,
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "onsite",
          location: "Haltu Studio, Kolkata",
        },
      ],
      offers: {
        "@type": "Offer",
        category: "Tuition",
        price: "700",
        priceCurrency: "INR",
      },
    },
  ],
};

// 4. FAQ Schema for Rich Google Search Snippets
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Indradhonu Art Academy located in Kolkata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Indradhonu Art Academy is located at 8, South Purbachal Road, near Ramlal Bazar and Amra Sabai Club, Haltu, Kolkata, West Bengal 700078. The studio is conveniently accessible from Kasba, Jadavpur, Garfa, Gariahat, and Dhakuria.",
      },
    },
    {
      "@type": "Question",
      name: "What art courses and mediums are taught at Indradhonu Art Academy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We teach comprehensive classical and contemporary fine art disciplines: Pencil Sketch & Shading, Watercolour, Oil Pastel, Oil Painting, Acrylic Painting, Fabric Painting, 3D Relief Craft, Bottle Art, and traditional Bengal Kalighat Pat.",
      },
    },
    {
      "@type": "Question",
      name: "Who can enrol — are art classes available for children and adults?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We offer foundational classes for young children (ages 4 and above), certified diploma preparation for teenagers, and flexible weekend studio batches for adult learners and working professionals.",
      },
    },
    {
      "@type": "Question",
      name: "Is Indradhonu Art Academy affiliated with recognized art examination boards?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Indradhonu Art Academy is officially affiliated with Calcutta Talent Search School and attached to Pracheen Kala Kendra, enabling students to participate in certified annual board examinations and receive accredited fine arts diplomas.",
      },
    },
    {
      "@type": "Question",
      name: "Are online drawing and painting classes available for students outside Kolkata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We offer live interactive online art classes conducted over Google Meet with individual attention, brushwork demonstrations, and direct feedback from our faculty for students across India and abroad.",
      },
    },
    {
      "@type": "Question",
      name: "Can I buy original student paintings and artwork from Indradhonu Art Academy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Original student artworks, watercolours, sketches, and Kalighat pat paintings can be purchased directly from our online Student Art Shop. Each piece includes a Certificate of Authenticity and 100% of proceeds fund student scholarship grants.",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${manrope.variable} ${bodoni.variable} ${anek.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
