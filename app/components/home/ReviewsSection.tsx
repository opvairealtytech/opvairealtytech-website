"use client";

import { Star, Quote } from "lucide-react";
import JsonLd from "../shared/JsonLd";
import { SITE_CONFIG, getMapsUrl } from "@/lib/site";

const READ_REVIEWS_URL = `https://www.google.com/search?q=${encodeURIComponent(
  `${SITE_CONFIG.legalName} Hyderabad reviews`
)}`;

const WRITE_REVIEW_URL = getMapsUrl();

// ==========================================
// REVIEWS DATA
// ==========================================

const reviews = [
  {
    id: 1,
    author: "manoj reddy",
    rating: 5,
    date: "2026-12-14",
    dateDisplay: "2 days ago",
    platform: "Google Business",
    text: "What impressed me about OPV AI Realty Tech is their understanding of how businesses can use technology to simplify everyday operations. Their expertise in custom CRM development, SaaS applications, AI integration and business process automation is particularly interesting. I like that their approach focuses on practical business requirements rather than just implementing technology for the sake of it. Definitely a company worth exploring for businesses looking for modern, scalable software solutions in Hyderabad.",
    helpful: null,
  },
  {
    id: 2,
    author: "Best Property Developers",
    rating: 5,
    date: "2026-12-11",
    dateDisplay: "11/12/2026",
    platform: "Google Business",
    text: "OPV AI Realty Tech Pvt. Ltd. is an excellent technology partner for real estate app development. Their innovative AI-powered solutions, user-friendly designs and smart automation capabilities help real estate businesses grow digitally. I am much satisfied and using their services right now. Strongly recommended for professional, scalable and future-ready real estate technology solutions!",
    helpful: null,
  },
  {
    id: 3,
    author: "Rainbow World",
    rating: 5,
    date: "2026-12-11",
    dateDisplay: "11/12/2026",
    platform: "Google Business",
    text: "OPV AI Realty Tech Pvt. Ltd. offers excellent digital marketing services with a strategic and results-driven approach. Their expertise in SEO, social media marketing, Google Ads, Meta Ads, brand promotion and lead generation helps businesses strengthen their online presence and reach the right audience. Highly recommended for businesses looking for professional digital marketing and sustainable growth!",
    helpful: null,
  },
  {
    id: 4,
    author: "Mukunda Naidu G",
    rating: 5,
    date: "2026-12-12",
    dateDisplay: "3 days ago",
    platform: "Google Business",
    text: "Technically great scope for this company as realty ai enabled platform wonderful services I am using this product excellent communication and network for my business everyone buyer/seller can unlock the benefits",
    helpful: null,
  },
  {
    id: 5,
    author: "Reddy Mohan",
    rating: 5,
    date: "2026-12-11",
    dateDisplay: "11/12/2026",
    platform: "Google Business",
    text: "Great experience with OPV AI Realty Tech! Innovative AI-powered real estate solutions, user-friendly platform, and a forward-thinking team. Excited to see their growth in transforming the real estate industry!",
    helpful: null,
  },
  {
    id: 6,
    author: "Shubham Dahiya",
    rating: 5,
    date: "2026-11-11",
    dateDisplay: "11/11/2026",
    platform: "Google Play Store",
    text: "⭐⭐⭐⭐⭐ Excellent App for Property Search! I really like the OPV – Open Plots & Villas app. It has a simple, user-friendly interface – Open Plots & Villas and makes exploring different property options so convenient. Whether you're looking for open plots, villas, apartments, agricultural land or commercial properties, you can explore multiple options in one place. The categories are well organized, and the app makes property discovery easier and faster. A great platform for anyone interested in real estate",
    helpful: "1 person found this helpful",
  },
  {
    id: 7,
    author: "midthuru anitha",
    rating: 5,
    date: "2026-11-10",
    dateDisplay: "10/11/2026",
    platform: "Google Play Store",
    text: "I had a good experience with Open Plots & Villas. The website is very useful for finding good properties, open plots, villas and homes. It provides different property options, making it easier to explore and compare properties based on our requirements. I found it helpful for people who are planning to buy their dream house or invest in real estate. Overall, it is a useful platform for property seekers. Highly recommended! Thank you, Open Plots & Villas, for providing such a helpful platform!😊",
    helpful: null,
  },
  {
    id: 8,
    author: "Kapil D",
    rating: 5,
    date: "2026-08-24",
    dateDisplay: "24/08/2026",
    platform: "Google Play Store",
    text: "Great application for finding the right and secure property. This app gives not only property, but it also provides trust in property. It gives 360-degree services, from Bhumi Puja to your Gruhapravesham.",
    helpful: null,
  },
  {
    id: 9,
    author: "tummala anil",
    rating: 5,
    date: "2026-08-19",
    dateDisplay: "19/08/2026",
    platform: "Google Play Store",
    text: "Open Plots and Villas (OPV) is one of the best real estate app which i found recently. I sold my properties very easily. OPV is an advanced AI powered real estate portal. It is giving very good market analysis and insights. I strongly recommend it to all real estate Builders, Promoters, Developers, Buyers, Sellers and Tenants. All the best OPV.",
    helpful: "1 person found this helpful",
  },
  {
    id: 10,
    author: "Saikiran Yalavarthi",
    rating: 5,
    date: "2026-12-22",
    dateDisplay: "22/12/2026",
    platform: "Google Business",
    text: "OPV AI REALTY TECH is bringing true innovation to the real estate industry with their AI-powered solutions. Their expertise in website development, mobile applications, CRM, automation, and digital marketing is impressive. The technology they provide is modern, forward-thinking, and exactly what businesses need for digital transformation and growth. Highly recommended for anyone looking to scale their business with cutting-edge technology.",
    helpful: null,
  },
];

const MARQUEE_TRACKS = ["first", "second"] as const;

// ==========================================
// REVIEWS SECTION COMPONENT
// ==========================================

export default function ReviewsSection() {
  // Generate aggregate rating for structured data
  const averageRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  // Structured data for SEO (merges into canonical root Organization @id)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.legalName,
    url: `${SITE_CONFIG.url}/`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: averageRating.toFixed(1),
      reviewCount: reviews.length,
      bestRating: "5",
      worstRating: "1",
    },
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.author,
      },
      datePublished: review.date,
      reviewBody: review.text,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: "5",
        worstRating: "1",
      },
    })),
  };

  return (
    <>
      {/* Add structured data for SEO */}
      <JsonLd data={structuredData} />

      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="scroll-mt-24 overflow-hidden border-t border-[#E5E9E3] bg-[#F8F6F0] py-9 text-[#263C50]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* SECTION HEADER */}
          <div className="text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
              <Star className="h-4 w-4 fill-[#075B3B] text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Client Reviews &amp; Testimonials
              </span>
            </div>

            <h2
              id="reviews-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Real Experiences. Real Relationships.
              <span className="block text-[#075B3B]">Lasting Trust.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
              Hear from businesses and property seekers who have partnered with
              OPV AI Realty Tech for technology solutions, real estate innovation
              and digital transformation.
            </p>

            {/* Live Google Rating */}
            <div className="mt-5 flex items-center justify-center gap-3">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[#C6A052] text-[#C6A052]"
                  />
                ))}
              </div>
              <div className="text-left">
                <p className="text-xl font-extrabold text-[#263C50]">
                  {averageRating.toFixed(1)} / 5.0
                </p>
                <p className="text-xs text-[#647586]">
                  {reviews.length} Google Reviews
                </p>
              </div>
            </div>
          </div>

          {/* REVIEWS AUTO-SCROLLING MARQUEE */}
          <div className="relative mt-4">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-gradient-to-r from-[#F8F6F0] to-transparent sm:w-20" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-gradient-to-l from-[#F8F6F0] to-transparent sm:w-20" />

            <div className="reviews-marquee flex overflow-hidden py-2">
              {MARQUEE_TRACKS.map((track, trackIndex) => (
                <div
                  key={track}
                  aria-hidden={trackIndex > 0}
                  className="reviews-track flex shrink-0 animate-reviews-scroll items-stretch gap-4 pr-4"
                >
                  {reviews.map((review) => (
                    <article
                      key={`${track}-${review.id}`}
                      className="flex w-[245px] shrink-0 flex-col rounded-xl border border-[#E5E9E3] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-lg sm:w-[275px]"
                    >
                      {/* Rating & Quote Icon */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="h-3 w-3 fill-[#C6A052] text-[#C6A052]"
                            />
                          ))}
                        </div>
                        <Quote className="h-4 w-4 text-[#075B3B]/20" />
                      </div>

                      {/* Review Text */}
                      <p className="mt-2.5 flex-1 text-[11px] leading-[1.48] text-[#263C50]">
                        {review.text}
                      </p>

                      {/* Helpful Text */}
                      {review.helpful && (
                        <p className="mt-1.5 text-[10px] italic text-[#647586]">
                          {review.helpful}
                        </p>
                      )}

                      {/* Author & Date */}
                      <div className="mt-3 border-t border-[#E5E9E3] pt-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold text-[#263C50]">
                              {review.author}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#647586]">
                              {review.platform}
                            </p>
                          </div>
                          <p className="shrink-0 text-[10px] text-[#647586]">
                            {review.dateDisplay}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* CTA BUTTONS */}
          <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={READ_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-[#E5E9E3] bg-white px-7 py-4 text-sm font-bold text-[#263C50] transition hover:border-[#075B3B] hover:bg-[#F8F6F0]"
            >
              <Star className="h-4 w-4 fill-[#C6A052] text-[#C6A052]" />
              Read All Reviews
            </a>

            <a
              href={WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-1 hover:bg-[#06472F]"
            >
              Write a Review
              <Star className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes reviews-scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-reviews-scroll {
          animation: reviews-scroll-left 45s linear infinite;
        }

        .reviews-marquee:hover .reviews-track,
        .reviews-marquee:focus-within .reviews-track {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
}
