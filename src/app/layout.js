import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import { ServicesDataProvider } from "@/controller/servicesDataContext";
import Head from "next/head"; // Import Head from next/head

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Best Dentists in Hyderabad | Toothpreservers",
  description: " best dentists in Hyderabad at our renowned dental clinic. Experience expert care, advanced treatments, and a comfortable environment for a healthier smile.",
  keywords: "best dentists, dental care, Tooth Preservers, Hyderabad dentists",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-VGPRQE7R43"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-VGPRQE7R43');
            `,
          }}
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Tooth Preservers",
              "image":
                "https://www.toothpreservers.in/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.6029e06d.png&w=256&q=75",
              "@id": "https://www.toothpreservers.in/",
              "url": "https://www.toothpreservers.in/",
              "telephone": "7207271198",
              "address": {
                "@type": "PostalAddress",
                "streetAddress":
                  "1-13/2, 2nd Floor, Gachibowli Rd, Above ICICI Bank, P Janardhan Reddy Nagar, Gachibowli",
                "addressLocality": "Hyderabad",
                "postalCode": "500032",
                "addressCountry": "IN",
                "addressRegion": "IN",
              },
              "priceRange": "*",
              "sameAs": [
                "https://www.facebook.com/Toothpreservers",
                "https://www.instagram.com/tooth_preservers/",
                "https://x.com/toothpreservers",
                "https://www.linkedin.com/company/104147253/admin/dashboard/",
                "https://www.youtube.com/@ToothPreservers",
              ],
            }),
          }}
        />

<script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "WebSite",
              "name": "Tooth Preservers",
              "url": "https://www.toothpreservers.in/",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://www.toothpreservers.in/{search_term_string}",
                "query-input": "required name=search_term_string"
              }
            }
  )}}
        />


        {/* Facebook Meta Tags */}
        <meta property="og:url" content="https://www.toothpreservers.in/" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Best Dentists in Hyderabad | Toothpreservers"
        />
        <meta
          property="og:description"
          content="Visit the best dentists in Hyderabad at our renowned dental clinic. Experience expert care, advanced treatments, and a comfortable environment for a healthier smile."
        />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/8d91711a-0a96-4817-a5b8-65e8a724791d.jpg?token=xMGJgzs2wpuGlK8M4QiuTLvz6qT1C4ydhqoRaW5XqKQ&height=80&width=256&expires=33270351990"
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="toothpreservers.in" />
        <meta property="twitter:url" content="https://www.toothpreservers.in/" />
        <meta
          name="twitter:title"
          content="Best Dentists in Hyderabad | Toothpreservers"
        />
        <meta
          name="twitter:description"
          content="Visit the best dentists in Hyderabad at our renowned dental clinic. Experience expert care, advanced treatments, and a comfortable environment for a healthier smile."
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/8d91711a-0a96-4817-a5b8-65e8a724791d.jpg?token=xMGJgzs2wpuGlK8M4QiuTLvz6qT1C4ydhqoRaW5XqKQ&height=80&width=256&expires=33270351990"
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="max-w-screen-3xl container">
          <ServicesDataProvider>{children}</ServicesDataProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
