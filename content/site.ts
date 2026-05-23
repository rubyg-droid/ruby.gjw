/* ============================================================
   Ruby Gems and Jewellery Works — Site content
   ------------------------------------------------------------
   SINGLE SOURCE OF TRUTH for all copy and business data.
   Edit real details here — components read from this file, so
   nothing else needs to change.

   ⚠️  Items marked  // TODO  are placeholders. Replace them
       with the real business information when available.
   ============================================================ */

export const site = {
  /* ---- Identity ---- */
  name: "Ruby Gems and Jewellery Works",
  shortName: "Ruby Gems & Jewellery Works",
  legalName: "Ruby Gems and Jewellery Works",
  foundedYear: 1998, // TODO: confirm the actual founding year
  tagline: "Wholesale Gold Jewellery Manufacturers",

  /* ---- Contact details (TODO: replace every value below) ---- */
  contact: {
    phoneDisplay: "+91 00000 00000", // TODO
    phoneHref: "tel:+910000000000", // TODO (digits only, with country code)
    whatsappNumber: "918217359179",
    whatsappDisplay: "+91 82173 59179",
    email: "enquiries@rubygems.example", // TODO
    addressLines: [
      "No. 26/30, 5th Cross, Doddabasavanapura",
      "K.R. Puram, Bengaluru — 560049",
      "Karnataka, India",
    ],
    hours: "Mon – Sat · 10:30 am – 7:30 pm",
    instagramHandle: "rubygjw", // TODO
    instagramUrl: "https://instagram.com/rubygjw", // TODO
    facebookUrl: "https://facebook.com/", // TODO
    /* Google Maps embed — uses the no-API-key "output=embed" form.
       TODO: replace the q= value with the real business address. */
    mapEmbedSrc:
      "https://www.google.com/maps?q=No+26%2F30+5th+Cross+Doddabasavanapura+K.R.+Puram+Bengaluru+560049&z=16&output=embed",
  },

  /*  Enquiry-form delivery endpoint.
      Leave EMPTY for a built-in mailto: fallback (opens the
      visitor's email app, pre-filled).
      To receive submissions silently, paste a free form-handler
      URL here, e.g. Formspree ("https://formspree.io/f/xxxx")
      or Web3Forms.  TODO: configure if desired.  */
  formEndpoint: "",

  /* ---- Primary navigation ---- */
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Collections", href: "/collections" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],

  /* ---- Hero (home) ---- */
  hero: {
    eyebrow: "Goldsmiths & Manufacturers",
    headline: ["The goldsmiths", "behind your counter."],
    intro:
      "For over two decades, Ruby Gems and Jewellery Works has manufactured hallmarked gold jewellery for retailers and wholesalers — heritage designs, finished by hand, supplied at honest trade terms.",
  },

  /* ---- Short brand statement (home intro strip) ---- */
  brandStatement:
    "A manufacturing house, not a storefront. We craft the gold jewellery that fills the finest retail counters — and we craft it the way it has always been done: patiently, by skilled hands, with purity you can certify.",

  /* ---- Headline stats (TODO: confirm every figure) ---- */
  stats: [
    { value: "25", suffix: "+", label: "Years of craftsmanship" }, // TODO
    { value: "500", suffix: "+", label: "Designs in our archive" }, // TODO
    { value: "200", suffix: "+", label: "Retail partners served" }, // TODO
    { value: "40", suffix: "+", label: "In-house goldsmiths" }, // TODO
  ],

  /* ---- About page ---- */
  about: {
    story: [
      "Ruby Gems and Jewellery Works began as a modest goldsmith's bench and grew, generation by generation, into a trusted manufacturing house serving the jewellery trade.",
      "We do not sell to the public. Our work lives behind the counters of the retailers and wholesalers who depend on us — which means our reputation is measured in their trust, their repeat orders, and the pieces their customers keep for a lifetime.",
      "Every chain, every bangle, every bridal set leaves our workshop hallmarked, weighed transparently, and finished to a standard we would be proud to sign.",
    ],
    founder: {
      name: "[Founder Name]", // TODO
      role: "Founder & Master Goldsmith", // TODO
      quote:
        "Gold remembers the hand that shaped it. We have never let a piece leave this workshop that we would not be proud to call our own.",
    },
    values: [
      {
        title: "Craftsmanship",
        text: "Master goldsmiths working at the bench — not an assembly line. The hand is still our finest tool.",
      },
      {
        title: "Purity",
        text: "BIS-hallmarked gold on every piece. The carat you order is the carat you receive, certified.",
      },
      {
        title: "Trust",
        text: "Transparent, weight-based billing and consistent quality — the foundation of a trade relationship.",
      },
      {
        title: "Partnership",
        text: "We grow when our retailers grow. Your timelines, your designs and your margins matter to us.",
      },
    ],
  },

  /* ---- Collections (gold jewellery categories) ---- */
  collections: [
    {
      slug: "necklaces",
      name: "Necklaces",
      description:
        "Statement and everyday gold necklaces — from delicate strands to ceremonial pieces.",
      motif: "necklace",
      image:
        "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "bangles-kada",
      name: "Bangles & Kada",
      description:
        "Hand-finished bangles and kada in classic and contemporary patterns.",
      motif: "bangle",
      image:
        "https://images.unsplash.com/photo-1679156271456-d6068c543ee7?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "rings",
      name: "Rings",
      description: "Bands, solitaire mounts and ornamental rings for every occasion.",
      motif: "ring",
      image:
        "https://images.unsplash.com/photo-1631982690223-8aa4be0a2497?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "chains",
      name: "Chains",
      description: "Machine-precise and hand-linked gold chains in a range of weights.",
      motif: "chain",
      image:
        "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "earrings",
      name: "Earrings",
      description: "Studs, drops and jhumkas — balanced, comfortable and beautifully finished.",
      motif: "earring",
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "bridal-sets",
      name: "Bridal Sets",
      description: "Complete coordinated bridal suites crafted for the wedding season.",
      motif: "bridal",
      image:
        "https://images.unsplash.com/flagged/photo-1570055349452-29232699cc63?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "temple-jewellery",
      name: "Temple Jewellery",
      description: "Traditional temple-style gold work with intricate, devotional motifs.",
      motif: "temple",
      image:
        "https://images.unsplash.com/photo-1600685890506-593fdf55949b?auto=format&fit=crop&w=900&q=80",
    },
    {
      slug: "pendants",
      name: "Pendants",
      description: "Religious, initial and ornamental pendants ready to pair with any chain.",
      motif: "pendant",
      image:
        "https://images.unsplash.com/photo-1569397288884-4d43d6738fbd?auto=format&fit=crop&w=900&q=80",
    },
  ],

  /* ---- Services ---- */
  services: [
    {
      title: "Wholesale Supply",
      icon: "handshake",
      description:
        "Ready collections of hallmarked gold jewellery, supplied to retailers and wholesalers at honest trade terms with dependable lead times.",
    },
    {
      title: "Custom & Bespoke Manufacturing",
      icon: "pencil",
      description:
        "Bring us your designs or commission ours. Our master goldsmiths translate a sketch or sample into a finished, repeatable piece.",
    },
    {
      title: "Bulk Order Production",
      icon: "stack",
      description:
        "Reliable capacity for festival and wedding-season volumes — consistent quality across the largest production runs.",
    },
    {
      title: "Private Label Manufacturing",
      icon: "tag",
      description:
        "Gold jewellery crafted, hallmarked and finished under your own brand, ready for your retail counter.",
    },
    {
      title: "Repair & Refurbishing",
      icon: "sparkle",
      description:
        "Restoration, re-polishing and re-modelling of gold pieces — returning worn jewellery to its original brilliance.",
    },
  ],

  /* ---- Why choose us (trust signals) ---- */
  whyChooseUs: [
    {
      title: "BIS-Hallmarked Gold",
      text: "Every piece independently certified for purity. The carat is guaranteed, not promised.",
    },
    {
      title: "In-House Master Goldsmiths",
      text: "Designed, cast, set and finished under one roof — full control over quality at every stage.",
    },
    {
      title: "Transparent Trade Pricing",
      text: "Clear weight-based billing with no hidden margins. You always know what you are paying for.",
    },
    {
      title: "Dependable Lead Times",
      text: "Production planning built for the trade — your festival and wedding-season orders arrive on time.",
    },
    {
      title: "An Archive of 500+ Designs",
      text: "A deep, evolving design library — traditional, temple and contemporary — ready to manufacture.",
    },
    {
      title: "A Manufacturer, Not a Reseller",
      text: "You deal directly with the workshop. No middlemen between your order and the bench.",
    },
  ],

  /* ---- How we work (process) ---- */
  process: [
    {
      title: "Enquiry",
      text: "Share your requirement — a design, a sample, a category or a quantity. We respond with options and terms.",
    },
    {
      title: "Design",
      text: "We confirm the pattern, weight range and finish, drawing on our archive or your own artwork.",
    },
    {
      title: "Manufacture",
      text: "Our goldsmiths cast, set, polish and hallmark every piece to the agreed specification.",
    },
    {
      title: "Delivery",
      text: "Your order is weighed, billed transparently and dispatched securely, on schedule.",
    },
  ],

  /* ---- Closing call-to-action band ---- */
  cta: {
    eyebrow: "Partner with us",
    heading: "Stock your counter with gold that sells itself.",
    text: "Whether you need a ready collection or a bespoke production run, our workshop is ready for your enquiry.",
  },

  /* ---- Photography ----
     TODO: these are stock placeholder photographs. Replace the URLs
     with the company's own product and workshop photography.
     Local images can be placed in /public and referenced as "/name.jpg". */
  images: {
    hero: "https://images.unsplash.com/photo-1650455221359-3aebf920bcc5?auto=format&fit=crop&w=2000&q=80",
    aboutStory:
      "https://images.unsplash.com/photo-1777107509014-e3eaea7981bc?auto=format&fit=crop&w=1100&q=80",
    instagram: [
      "https://images.unsplash.com/photo-1633934542430-0905ccb5f050?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1722410180687-b05b50922362?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1740431377901-c2f28d50c759?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1651160670627-2896ddf7822f?auto=format&fit=crop&w=600&q=80",
    ],
  },
};

export type Collection = (typeof site.collections)[number];
export type Service = (typeof site.services)[number];
