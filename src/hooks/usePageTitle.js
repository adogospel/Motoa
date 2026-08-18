import { useEffect } from "react";

import {
  siteConfig,
} from "@/config/site.config";

const pageDescriptions = {
  "À propos":
    "Découvrez MOTOA Transport Transit et Services, son expertise dans le dédouanement, le transit et le transport au Cameroun et en Afrique Centrale.",

  "Nos services":
    "Découvrez les solutions MTTS : dédouanement, transit, transport routier, maritime, aérien et solutions multimodales.",

  "Notre réseau":
    "Découvrez le réseau logistique MTTS depuis Douala et Kribi vers le Cameroun, le Tchad, la RCA, le Gabon et la zone CEMAC.",

  "Contact & devis":
    "Contactez MTTS pour vos besoins de dédouanement, transit et transport de marchandises au Cameroun et en Afrique Centrale.",
};

const setMetaByName = (
  name,
  content
) => {
  if (!content) return;

  let element =
    document.head.querySelector(
      `meta[name="${name}"]`
    );

  if (!element) {
    element =
      document.createElement(
        "meta"
      );

    element.setAttribute(
      "name",
      name
    );

    document.head.appendChild(
      element
    );
  }

  element.setAttribute(
    "content",
    content
  );
};

const setMetaByProperty = (
  property,
  content
) => {
  if (!content) return;

  let element =
    document.head.querySelector(
      `meta[property="${property}"]`
    );

  if (!element) {
    element =
      document.createElement(
        "meta"
      );

    element.setAttribute(
      "property",
      property
    );

    document.head.appendChild(
      element
    );
  }

  element.setAttribute(
    "content",
    content
  );
};

const setCanonical = (
  url
) => {
  let link =
    document.head.querySelector(
      'link[rel="canonical"]'
    );

  if (!link) {
    link =
      document.createElement(
        "link"
      );

    link.setAttribute(
      "rel",
      "canonical"
    );

    document.head.appendChild(
      link
    );
  }

  link.setAttribute(
    "href",
    url
  );
};

const usePageTitle = (
  pageTitle,
  description
) => {
  useEffect(() => {
    const {
      seo,
      shortName,
    } = siteConfig;

    const title =
      pageTitle
        ? seo.titleTemplate.replace(
            "%s",
            pageTitle
          )
        : seo.defaultTitle;

    const resolvedDescription =
      description ||
      pageDescriptions[
        pageTitle
      ] ||
      seo.defaultDescription;

    const origin =
      window.location.origin;

    const pathname =
      window.location.pathname;

    const canonicalUrl =
      `${origin}${pathname}`;

    const imageUrl =
      new URL(
        seo.defaultImage,
        origin
      ).href;

    document.title =
      title;

    setMetaByName(
      "description",
      resolvedDescription
    );

    setMetaByName(
      "keywords",
      seo.keywords.join(", ")
    );

    setMetaByName(
      "theme-color",
      seo.themeColor
    );

    setMetaByName(
      "robots",
      "index, follow"
    );

    setCanonical(
      canonicalUrl
    );

    /*
      Open Graph
    */

    setMetaByProperty(
      "og:type",
      "website"
    );

    setMetaByProperty(
      "og:locale",
      seo.locale
    );

    setMetaByProperty(
      "og:site_name",
      seo.siteName
    );

    setMetaByProperty(
      "og:title",
      title
    );

    setMetaByProperty(
      "og:description",
      resolvedDescription
    );

    setMetaByProperty(
      "og:url",
      canonicalUrl
    );

    setMetaByProperty(
      "og:image",
      imageUrl
    );

    /*
      Twitter
    */

    setMetaByName(
      "twitter:card",
      "summary_large_image"
    );

    setMetaByName(
      "twitter:title",
      title
    );

    setMetaByName(
      "twitter:description",
      resolvedDescription
    );

    setMetaByName(
      "twitter:image",
      imageUrl
    );

    document.documentElement.lang =
      "fr";

    document.documentElement.setAttribute(
      "data-site",
      shortName
    );
  }, [
    pageTitle,
    description,
  ]);
};

export default usePageTitle;