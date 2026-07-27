import HomePage from "@/components/home-page";

export const metadata = {
  title: "GigSnap AI | High-Converting Thumbnails in Seconds",
  description: "The complete AI thumbnail generator. Launch a thumbnail, get clicks, and grow your gig faster with AI.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "GigSnap AI",
  "operatingSystem": "Web",
  "applicationCategory": "DesignApplication",
  "offers": {
    "@type": "Offer",
    "price": "29.00",
    "priceCurrency": "USD"
  },
  "description": "The AI engine that transforms your raw work into high-converting portfolio assets."
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePage />
    </>
  );
}
