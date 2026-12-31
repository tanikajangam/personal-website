import type { Metadata } from "next";
// Import Open Sans from next/font/google
import { Open_Sans } from "next/font/google";

// Configure Open Sans with specific subsets and weights
const openSans = Open_Sans({
  subsets: ["latin"], // Define character subsets
  weight: ["400", "600", "700"], // Specify font weights
});

const title = "Tanika Jangam, AI Engineer";
const description =
  "Tanika Jangam is an AI engineer in New York City. See her projects, experience, certifications and resume.";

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
