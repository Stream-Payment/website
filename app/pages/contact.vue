<script setup lang="ts">
const { siteUrl, indexable } = useRuntimeConfig().public;
const allowIndexing = String(indexable) === "true";
const base = siteUrl.replace(/\/+$/, "");
const canonical = `${base}/contact`;
const ogImage = `${base}/og.png`;

const title = "Contact Sales — Stream Payments";
const description =
  "Talk to the Stream team about accepting payments, recurring billing, and payouts for your Caribbean business.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: canonical,
  ogSiteName: "Stream Payments",
  ogLocale: "en_US",
  ogImage,
  ogImageAlt: "Contact Stream Payments sales",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
  robots: allowIndexing
    ? "index, follow, max-image-preview:large"
    : "noindex, nofollow",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${canonical}#contact`,
      url: canonical,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": `${base}/#website` },
      about: { "@id": `${base}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${base}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Sales",
          item: canonical,
        },
      ],
    },
  ],
};

useHead({
  link: [{ rel: "canonical", href: canonical }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(schema),
    },
  ],
});
</script>

<template>
  <ContactSection />
</template>
