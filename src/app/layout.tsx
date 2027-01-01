import type { Metadata } from "next";
import { openSans } from "@/fonts";

const title = "Tanika Jangam, AI Engineer";
const description =
  "Tanika Jangam is an AI Engineer at Locality in New York City. See her projects, experience, certifications and resume.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tanikajangam.com"),
  title,
  description,
  openGraph: { type: "website", siteName: "Tanika Jangam", title, description },
  twitter: { card: "summary_large_image", title, description },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tanika Jangam",
  url: "https://tanikajangam.com",
  jobTitle: "AI Engineer",
  worksFor: { "@type": "Organization", name: "Locality", url: "https://www.locality.com/" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Maryland" },
  sameAs: ["https://github.com/tanikajangam", "https://linkedin.com/in/tanikajangam"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={openSans.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <noscript><style>{".loading-screen{display:none}"}</style></noscript>
        {children}
      </body>
    </html >
  );
}
