'use client'

import EnterpriseQuoteGenerator from './components/EnterpriseQuoteGenerator'

// Professional metadata for the page
export const runtime = 'edge' // Optional: Use Edge Runtime for better performance

export default function HomePage() {
  return (
    <>
      {/* SEO and Analytics Meta Tags */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "QuoteForge Pro",
            "description": "Enterprise-grade professional quote generator with advanced analytics and AI integration",
            "url": "https://quoteforge-pro.vercel.app",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "featureList": [
              "Professional Quote Categories",
              "Advanced Analytics Dashboard", 
              "Favorites and Reading Lists",
              "Quote Image Generation",
              "Enterprise UI/UX",
              "Responsive Design",
              "Accessibility Compliant"
            ],
            "screenshot": "https://quoteforge-pro.vercel.app/screenshot.png",
            "author": {
              "@type": "Organization",
              "name": "QuoteForge Pro"
            }
          })
        }}
      />
      
      {/* Main Application */}
      <EnterpriseQuoteGenerator />
    </>
  )
}