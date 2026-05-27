import { useEffect } from "react";

interface DocumentHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
}

export function DocumentHead({
  title = "Związek Zawodowy Skrzatów Domowych",
  description = "Pierwsza w historii organizacja walcząca o prawa i godność magicznych pracowników domowych. Dołącz do ZZSD i walcz o lepsze warunki pracy.",
  keywords = "skrzaty domowe, prawa pracownicze, związek zawodowy, ZZSD, magiczne stworzenia",
  ogImage = "/og-image.png",
}: DocumentHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);

    // Open Graph tags
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:type", "website", true);
    updateMetaTag("og:image", ogImage, true);

    // Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", ogImage);
  }, [title, description, keywords, ogImage]);

  return null;
}
