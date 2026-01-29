// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.breedelac.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.breedelac.com/","title_tag":"Therapeutic Massage Chantilly | Bree Delac","meta_description":"Licensed massage therapist in Chantilly offering therapeutic, deep tissue, neuromuscular and myofascial release for lasting pain relief. Book online with Bree Delac."},{"page_url":"https://www.breedelac.com/about","title_tag":"Licensed Massage Therapist Chantilly | Bree Delac","meta_description":"Bree Delac, licensed massage therapist in Chantilly, specializes in neuromuscular therapy, myofascial release, Graston, cupping and MAT for muscle and back pain relief."},{"page_url":"https://www.breedelac.com/treatments","title_tag":"Neuromuscular & Myofascial Release Chantilly | Bree Delac","meta_description":"Comprehensive Chantilly treatments: neuromuscular, myofascial release, deep tissue, prenatal, cupping, Graston and MAT to relieve muscle and back pain."},{"page_url":"https://www.breedelac.com/faq","title_tag":"Pain Relief Massage & FAQs Chantilly | Bree Delac","meta_description":"Answers about massage lengths, cancellations, payments and choosing the best Chantilly massage for back and muscle pain. Book with Bree Delac for relief."},{"page_url":"https://www.breedelac.com/contact","title_tag":"Massage Therapy Chantilly Contact | Bree Delac","meta_description":"Contact Bree Delac, Chantilly massage therapist for therapeutic, prenatal, cupping and deep tissue services. Call or email to schedule an appointment."},{"page_url":"https://www.breedelac.com/appointments","title_tag":"Book Therapeutic Massage Chantilly | Bree Delac","meta_description":"Book online with Bree Delac in Chantilly for therapeutic, deep tissue, neuromuscular or prenatal massage. Appointments available Mon–Sat by appointment."}],"keywords":["therapeutic massage chantilly","neuromuscular massage chantilly","myofascial release chantilly","prenatal massage chantilly","cupping therapy chantilly","graston technique chantilly","muscle activation technique chantilly","pain relief massage chantilly","deep tissue massage chantilly","massage therapy chantilly","bree delac massage therapist","licensed massage therapist chantilly","muscle pain chantilly","back pain chantilly"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "name": "Bree Delac Therapeutic Massage, LLC",
  "url": "https://www.breedelac.com/",
  "description": "I am an integrative massage therapist treating the body as a whole and finding the source of the problem rather than chasing the pain. I specialize in Neuromuscular Massage, Trigger Point Therapy and Myofascial Release.",
  "telephone": "+1-404-514-1856",
  "logo": "https://static.wixstatic.com/media/fb78b2_e8e098beb6554ea980dcb05ff11c9d62%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/fb78b2_e8e098beb6554ea980dcb05ff11c9d62%7Emv2.png",
  "image": "https://static.wixstatic.com/media/024d64_d958996c85c94b8bbf7bf07b1a970dfc%7Emv2.png/v1/fit/w_2500,h_1330,al_c/024d64_d958996c85c94b8bbf7bf07b1a970dfc%7Emv2.png",
  "email": "hello@breedelac.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4530 Walney Road, Suite 103",
    "addressLocality": "Chantilly",
    "addressRegion": "VA",
    "postalCode": "20151",
    "addressCountry": "US"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+1-404-514-1856",
      "email": "hello@breedelac.com"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "https://schema.org/Monday",
      "opens": "09:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "https://schema.org/Wednesday",
      "opens": "09:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "https://schema.org/Thursday",
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "https://schema.org/Friday",
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "https://schema.org/Saturday",
      "opens": "08:00",
      "closes": "12:00"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Massage & Therapy Services",
    "itemListElement": [
      {
        "@type": "Service",
        "name": "Therapeutic Massage",
        "description": "Integrative therapeutic massage tailored to individual needs; targets muscle tension, pain, or injury.",
        "offers": [
          {
            "@type": "Offer",
            "name": "60 minute session",
            "price": "120.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          },
          {
            "@type": "Offer",
            "name": "90 minute session",
            "price": "160.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Myofascial Release Massage",
        "description": "Performed with very little lotion or oil to release connective tissue restrictions and increase range of motion.",
        "offers": [
          {
            "@type": "Offer",
            "name": "60 minute session",
            "price": "120.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          },
          {
            "@type": "Offer",
            "name": "90 minute session",
            "price": "160.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Cupping Therapy",
        "description": "Uses cups to create suction, loosening fascia and muscles and increasing blood flow. Can be added to any massage session.",
        "offers": [
          {
            "@type": "Offer",
            "name": "60 minute session",
            "price": "120.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          },
          {
            "@type": "Offer",
            "name": "90 minute session",
            "price": "160.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Muscle Activation Technique (MAT)",
        "description": "Lower-body MAT focused on correcting muscular imbalances; helpful for runners and chronic lower body pain.",
        "offers": [
          {
            "@type": "Offer",
            "name": "75 minute session",
            "price": "145.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Neuromuscular Massage",
        "description": "Specialized soft tissue manipulation treating underlying causes of chronic pain; targets trigger points.",
        "offers": [
          {
            "@type": "Offer",
            "name": "60 minute session",
            "price": "120.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          },
          {
            "@type": "Offer",
            "name": "90 minute session",
            "price": "160.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Prenatal Massage",
        "description": "Specialized prenatal massage addressing aches, swelling, stress and helping improve sleep and comfort.",
        "offers": [
          {
            "@type": "Offer",
            "name": "60 minute session",
            "price": "120.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          },
          {
            "@type": "Offer",
            "name": "90 minute session",
            "price": "160.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Graston Therapy",
        "description": "Instrument-assisted soft tissue mobilization to break up adhesions and scar tissue and speed recovery.",
        "offers": [
          {
            "@type": "Offer",
            "name": "60 minute session",
            "price": "120.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          },
          {
            "@type": "Offer",
            "name": "90 minute session",
            "price": "160.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Ion Cleanse",
        "description": "Detoxifies the body through the feet by attracting and removing charged toxins.",
        "offers": [
          {
            "@type": "Offer",
            "name": "Ion Cleanse session",
            "price": "35.00",
            "priceCurrency": "USD",
            "url": "https://www.breedelac.com/appointments"
          }
        ]
      }
    ]
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Arun"
      },
      "reviewBody": "I have been seeing Bree for close to 5 years now and she always knows just what to do to provide the best healing. She is intuitive, very attentive and sensitive to what your body needs. She constantly learns new techniques and tries to solve your problems. I am a runner and have had many injuries. There have been injuries for which no one can give me answers on how to fix them. Bree has been the one who has helped me heal from all the injuries and run injury free."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Jim"
      },
      "reviewBody": "Bree was recommended to me by my workout partner who was seeing her for multiple issues. After many years and countless doctor visits about my knees I was extremely skeptical. Two visits in my mindset completely changed. Bree not only figured out why I was having problems with my knees, she also helps me restart my competitive Olympic lifting hobby."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Jennifer"
      },
      "reviewBody": "Bree has been a lifesaver for me! My chiropractor recommended Bree. She worked diligently with me, my doctor, physical therapist and other specialists to figure out the source of my problem and manage my discomfort to allow me to continue exercising throughout my rehab. Her expertise as a massage therapist is only matched by her kindness, warmth, and empathy."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Mohan"
      },
      "reviewBody": "Due to my illness, my health deteriorated significantly in the last 3 years. In the last 3 years, I tried several therapists, but Bree is the best therapist I have seen so far. I saw tremendous improvements in just a few sessions and within 3-4 weeks I was able to get back to driving my car after 3 years of not being able to drive at all."
    }
  ],
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.breedelac.com/"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
