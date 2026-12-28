export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  meta: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "rc-design-ga4",
    quote:
      "Very responsive and clear communication. A quick audit of our WooCommerce site’s GA4 integration to check tracking and sales.",
    name: "Melanie Woodward",
    meta: "RC Design Inc · WooCommerce / GA4",
  },
  {
    id: "sky-shopify-landing",
    quote:
      "A great support on our Shopify landing page — delivered error-free and on time. Clear communication throughout. I’d work with them again.",
    name: "Sky Lickiss",
    meta: "Shopify",
  },
  {
    id: "good-weather-co",
    quote:
      "Amazing work. Professional, careful with detail, and excellent communication. Highly recommend.",
    name: "The Good Weather Co",
    meta: "WordPress · Subscriptions",
  },
  {
    id: "andrey-sukhinin",
    quote:
      "Communicated well, completed every change requested, and stayed responsive. Attention to detail, fast revisions, and everything finished as asked. Highly recommended.",
    name: "Andrey Sukhinin",
    meta: "United States",
  },
  {
    id: "rittam-webflow",
    quote:
      "Completed the Webflow task quickly and accurately. Followed instructions, kept us updated, and delivered everything as requested. Reliable and easy to work with.",
    name: "Rittam Debnath",
    meta: "India · Webflow",
  },
  {
    id: "kelvin-shopify-uk",
    quote:
      "Brilliant service. Needed tweaks to my Shopify store and every action landed quickly. Professional, clear communication, and went further to make sure we were satisfied.",
    name: "Kelvin",
    meta: "United Kingdom · Shopify",
  },
];

export function getTestimonial(id: string) {
  return testimonials.find((t) => t.id === id);
}
