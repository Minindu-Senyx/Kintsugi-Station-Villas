import type { Metadata } from "next";
import { airbnbListings, airbnbUrl } from "@/lib/booking";
import { contact, primaryEmail, primaryPhone, siteUrl, social } from "@/lib/site";
import type { BeachHouse } from "@/lib/beachHouses";
import type { Villa } from "@/lib/villas";

export const siteName = "Kintsugi Station";

const defaultImage = {
  url: "/assets/brand/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Kintsugi Station Villas, Sri Lanka",
};

type PageSeo = {
  /** Without the site name: the layout's title template adds it. Leave out on the home page. */
  title?: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
};

/*
 * A page's metadata. Next.js replaces `openGraph` and `twitter` as a whole
 * rather than merging them with the layout's, so each page states them in full.
 */
export function pageMetadata({ title, description, path, image = defaultImage }: PageSeo): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | Private Villas in Kandy and Trincomalee`;
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName, locale: "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

/* Structured data (schema.org). State only what the pages themselves show. */

const absolute = (path: string) => new URL(path, siteUrl).toString();
const organizationId = `${siteUrl}/#organization`;
const address = (locality: string) => ({ "@type": "PostalAddress", addressLocality: locality, addressCountry: "LK" });

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: siteName,
  url: siteUrl,
  logo: absolute("/assets/brand/kintsugi-station-villas-logo.png"),
  email: primaryEmail,
  telephone: primaryPhone.phoneHref.replace("tel:", ""),
  sameAs: social.instagram.map((i) => i.href),
};

export function villaJsonLd(villa: Villa) {
  const listing = airbnbListings[villa.slug];
  const [latitude, longitude] = new URL(contact.mapsHref).searchParams.get("query")!.split(",").map(Number);
  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    identifier: villa.slug,
    name: villa.name,
    description: villa.summary,
    url: absolute(`/villas/${villa.slug}`),
    image: villa.gallery.slice(0, 10).map((p) => absolute(p.src)),
    address: address("Kandy"),
    latitude,
    longitude,
    containsPlace: {
      "@type": "Accommodation",
      occupancy: { "@type": "QuantitativeValue", value: listing.sleeps },
      numberOfBedrooms: listing.bedrooms,
      numberOfBathroomsTotal: listing.bathrooms,
    },
    sameAs: airbnbUrl(villa.slug),
    brand: { "@id": organizationId },
  };
}

export function beachHouseJsonLd(house: BeachHouse) {
  return {
    "@context": "https://schema.org",
    "@type": "House",
    name: house.name,
    description: house.description,
    url: absolute(`/villas/${house.slug}`),
    image: house.gallery.slice(0, 10).map((p) => absolute(p.src)),
    address: address("Trincomalee"),
  };
}

export function breadcrumbJsonLd(crumbs: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
  };
}
