export type ProductRichContent = {
  id: string;
  model: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subHeading: string;
  trustLine: string;
  imageAlt: string;
  shortDescription: string;
  specsHeading: string;
  specs: { parameter: string; value: string }[];
  consumablesHeading: string;
  consumables: string[];
  consumablesNote: string;
  quickAnswer: { h2: string; text: string };
  keyFacts: { h2: string; items: string[] };
  keyFeatures: { h2: string; items: string[] };
  howItWorks: { h2: string; steps: string[] };
  finishesAndIndustries: { h2: string; finishes: string; industries: string[] };
  comparison: { h2: string; headers: string[]; rows: string[][]; note: string };
  whyMb: { h2: string; text: string; bullets: string[] };
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  relatedHeading: string;
  relatedCards: { id: string; tagline: string; title: string; buttonText: string }[];
  quoteHeading: string;
  quoteSubtext: string;
  weightKg: number | null;
  additionalProperties: { "@type": string; name: string; value: string; unitText?: string }[];
};

export const PRODUCT_RICH_CONTENT: Record<string, ProductRichContent> = {
  "sp1500b-heavy-duty-sheet-polisher": {
    "id": "sp1500b-heavy-duty-sheet-polisher",
    "model": "SP1500B",
    "metaTitle": "SP1500B Heavy Duty Stainless Steel Sheet Polishing Machine",
    "metaDescription": "SP1500B heavy duty sheet polishing machine for No.4 satin & hairline finish on SS sheets up to 1550 mm wide. 25 kW, 2–6 heads. Made in Pune. Get a quote.",
    "eyebrow": "Heavy duty · 1550 mm wide · 2–6 heads · No.4 & hairline",
    "h1": "SP1500B Heavy Duty Stainless Steel Sheet Polishing Machine",
    "subHeading": "Continuous inline wide belt polishing line for full-width SS, MS, aluminium and copper sheets",
    "trustLine": "Designed & manufactured in Pune since 1990 · ISO 9001:2015 · Quote within 24 hours",
    "imageAlt": "SP1500B heavy duty stainless steel sheet polishing machine by M.B. Finishing Technologies, Pune",
    "shortDescription": "The SP1500B is our largest heavy duty sheet polishing machine, built for plants that finish full-width stainless steel sheets every day. It takes sheets up to 1550 mm wide and runs them through 2 to 6 polishing heads in one continuous pass. The result is an even No.4 satin or hairline finish at Ra ≤ 0.4 µm.",
    "specsHeading": "Technical Specifications – SP1500B",
    "specs": [
      {
        "parameter": "Model",
        "value": "SP1500B"
      },
      {
        "parameter": "Machine type",
        "value": "Continuous inline wide belt sheet polishing machine"
      },
      {
        "parameter": "Working width",
        "value": "Up to 1550 mm"
      },
      {
        "parameter": "Sheet thickness",
        "value": "1 to 100 mm"
      },
      {
        "parameter": "Polishing heads",
        "value": "2 to 6, inline"
      },
      {
        "parameter": "Total power",
        "value": "25 kW / 30 HP"
      },
      {
        "parameter": "Head speed",
        "value": "1,500 RPM, oscillating"
      },
      {
        "parameter": "Conveyor feed speed",
        "value": "0.5 – 6.0 m/min, variable (VFD)"
      },
      {
        "parameter": "Materials",
        "value": "Stainless steel, mild steel, aluminium, brass, copper"
      },
      {
        "parameter": "Consumables",
        "value": "Wide belt emery, flap wheels, buffing wheels"
      },
      {
        "parameter": "Surface finish",
        "value": "Ra ≤ 0.4 µm (No.4 satin)"
      },
      {
        "parameter": "CE marking",
        "value": "CE-ready / CE-certifiable"
      },
      {
        "parameter": "Machine weight",
        "value": "Approx. 1450 kg"
      }
    ],
    "consumablesHeading": "Recommended Consumables for SP1500B",
    "consumables": [],
    "consumablesNote": "Not sure which grit sequence you need? Share your sheet grade and target finish, and our engineers will suggest one.",
    "quickAnswer": {
      "h2": "What is the SP1500B sheet polishing machine?",
      "text": "The SP1500B is a heavy duty, continuous inline sheet polishing machine made by M.B. Finishing Technologies in Pune, India. It polishes stainless steel, mild steel, aluminium, brass and copper sheets up to 1550 mm wide, using 2 to 6 heads in one pass. It gives a No.4 satin or hairline finish at Ra ≤ 0.4 µm, runs on 25 kW and weighs about 1450 kg."
    },
    "keyFacts": {
      "h2": "SP1500B at a glance",
      "items": [
        "Maker: M.B. Finishing Technologies, Pune (a subsidiary of M.B. Tools Pvt. Ltd., est. 1990)",
        "Best for: Sheet service centres and fabricators polishing full 1250–1500 mm sheets in volume",
        "Finish: No.4 satin, hairline, brushed; Ra ≤ 0.4 µm",
        "Heads: 2 to 6 inline",
        "Power / weight: 25 kW / approx. 1450 kg",
        "Quote time: Within 24 hours"
      ]
    },
    "keyFeatures": {
      "h2": "Key features of the SP1500B",
      "items": [
        "1550 mm working width: Polishes full 1500 mm (5 ft) sheets in a single pass.",
        "25 kW heavy duty drive: Built for continuous, multi-shift production.",
        "2 to 6 heads in one line: Combine grinding, satin and hairline heads to suit your finish.",
        "Oscillating heads at 1,500 RPM: Spread belt wear evenly and avoid line marks.",
        "Variable feed, 0.5–6.0 m/min: Run fast for satin, slow for a fine hairline.",
        "Multi-metal: SS, MS, aluminium, brass and copper on one machine.",
        "CE-ready build: Can be CE certified for export orders."
      ]
    },
    "howItWorks": {
      "h2": "How the SP1500B polishes a sheet",
      "steps": [
        "Load: The sheet is placed on the conveyor and the feed speed is set on the VFD.",
        "Remove scratches: The first head, with a grit 120 belt, removes mill marks, scratches and weld marks.",
        "Build the finish: The next heads, with grit 240–400 belts and Scotch-Brite drums, create an even No.4 satin or hairline finish.",
        "Unload: The finished sheet comes out at the far end, ready for PVC film, cutting or bending."
      ]
    },
    "finishesAndIndustries": {
      "h2": "Finishes and applications",
      "finishes": "No.4 satin, hairline and brushed, on SS 304, SS 316 and other grades, plus MS, aluminium, brass and copper sheets.",
      "industries": [
        "Stainless steel stockists and sheet service centres",
        "Dairy, food and pharmaceutical equipment fabricators",
        "Commercial kitchen equipment makers",
        "Elevator, wall panel and architectural cladding makers"
      ]
    },
    "comparison": {
      "h2": "SP1500B vs other M.B. sheet polishing machines",
      "headers": [
        "Model",
        "Max width",
        "Power",
        "Best finish",
        "Weight",
        "Best for"
      ],
      "rows": [
        [
          "SP1500B",
          "1550 mm",
          "25 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1450 kg",
          "Heavy duty, full 5 ft sheets"
        ],
        [
          "SP1200B",
          "1250 mm",
          "15 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1200 kg",
          "Automatic buffing of 4 ft sheets"
        ],
        [
          "SP600B",
          "600 mm",
          "7.5 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~800 kg",
          "Small workshops, dust-free"
        ],
        [
          "SP300B",
          "300 mm",
          "5.5 kW",
          "No.8 mirror, Ra ≤ 0.2 µm",
          "~700 kg",
          "Strips, trims, mirror finish"
        ],
        [
          "TBP300-2H",
          "300 mm per pass",
          "8.5 kW",
          "Satin / hairline, Ra ≤ 0.8 µm",
          "~850 kg",
          "Manual trolley polishing of heavy plates"
        ]
      ],
      "note": ""
    },
    "whyMb": {
      "h2": "Built by finishing machine specialists since 1990",
      "text": "M.B. Finishing Technologies is a subsidiary of M.B. Tools Pvt. Ltd., which has built buffing and polishing machines in Pune since 1990. Every SP1500B is designed and assembled at our own works in Chikhali and MIDC Bhosari, Pune, under an ISO 9001:2015 quality system.",
      "bullets": [
        "In-house design and manufacturing in Pune",
        "Installation and operator training at your site",
        "Spare parts and consumables supply",
        "Trial on your sample sheet"
      ]
    },
    "faqHeading": "SP1500B sheet polishing machine – FAQs",
    "faqs": [
      {
        "question": "What is the SP1500B used for?",
        "answer": "The SP1500B is used to polish full-width stainless steel sheets in volume. It gives an even No.4 satin, hairline or brushed finish on sheets up to 1550 mm wide in one continuous pass."
      },
      {
        "question": "What is the maximum sheet width the SP1500B can polish?",
        "answer": "It polishes sheets up to 1550 mm wide, which covers standard 1250 mm (4 ft) and 1500 mm (5 ft) sheets. Sheet length is not limited, because sheets move through on a conveyor."
      },
      {
        "question": "What finish does the SP1500B give on stainless steel?",
        "answer": "It gives No.4 satin, hairline and brushed finishes, with a surface roughness of Ra ≤ 0.4 µm."
      },
      {
        "question": "Can the SP1500B polish mild steel and aluminium sheets?",
        "answer": "Yes. Besides stainless steel, it finishes mild steel, aluminium, brass and copper sheets. Only the belt grit and finishing heads change."
      },
      {
        "question": "How many polishing heads does the SP1500B have?",
        "answer": "You can order it with 2 to 6 heads in line. More heads let you go from scratch removal to a fine satin or hairline finish in a single pass."
      },
      {
        "question": "What is the power and weight of the SP1500B?",
        "answer": "The SP1500B has 25 kW (30 HP) of total power and weighs about 1450 kg."
      },
      {
        "question": "What is the difference between the SP1500B and the SP1200B?",
        "answer": "The SP1500B is 1550 mm wide with 25 kW for heavy duty, full-width sheet polishing. The SP1200B is 1250 mm wide with 15 kW and is set up for automatic buffing of 4 ft sheets."
      },
      {
        "question": "Which consumables does the SP1500B use?",
        "answer": "It uses wide emery belts in grit 120, 240, 320 and 400, Scotch-Brite satin finishing drums, flap wheels and buffing wheels."
      },
      {
        "question": "Who manufactures the SP1500B?",
        "answer": "M.B. Finishing Technologies, a subsidiary of M.B. Tools Pvt. Ltd., manufactures the SP1500B in Pune, Maharashtra. The company has built buffing and polishing machines since 1990 and follows an ISO 9001:2015 quality system."
      },
      {
        "question": "How do I get the SP1500B price?",
        "answer": "Price depends on the number of heads and options. Share your sheet size, material and target finish through the inquiry form or call +91-9175282992. We send a quote within 24 hours."
      }
    ],
    "relatedHeading": "Other Sheet Polishing Machines",
    "relatedCards": [
      {
        "id": "sp1200b-automatic-sheet-buffing-machine",
        "tagline": "Automatic conveyor buffing for 1250 mm SS & aluminium sheets",
        "title": "SP1200B Automatic Sheet Buffing Machine",
        "buttonText": "View SP1200B"
      },
      {
        "id": "sp600b-compact-sheet-polisher",
        "tagline": "Compact, enclosed wet-grinding polisher for sheets up to 600 mm",
        "title": "SP600B Compact Sheet Polishing Machine",
        "buttonText": "View SP600B"
      },
      {
        "id": "manual-belt-trolley-polishing-machine",
        "tagline": "Double head trolley polisher for heavy MS & SS plates",
        "title": "TBP300-2H Trolley Type Polishing Machine",
        "buttonText": "View TBP300-2H"
      }
    ],
    "quoteHeading": "Get a Quote for the SP1500B Heavy Duty Sheet Polishing Machine",
    "quoteSubtext": "Tell us your sheet material, size, thickness, target finish and daily output. Our engineers will recommend the right head setup and send a detailed quote within 24 hours.",
    "weightKg": 1450,
    "additionalProperties": [
      {
        "@type": "PropertyValue",
        "name": "Working width",
        "value": "1550",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Sheet thickness",
        "value": "1–100",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Polishing heads",
        "value": "2–6"
      },
      {
        "@type": "PropertyValue",
        "name": "Total power",
        "value": "25 kW / 30 HP"
      },
      {
        "@type": "PropertyValue",
        "name": "Head speed",
        "value": "1500 (oscillating)",
        "unitText": "RPM"
      },
      {
        "@type": "PropertyValue",
        "name": "Conveyor feed speed",
        "value": "0.5–6.0",
        "unitText": "m/min"
      },
      {
        "@type": "PropertyValue",
        "name": "Surface finish",
        "value": "Ra ≤ 0.4 µm (No.4 satin)"
      },
      {
        "@type": "PropertyValue",
        "name": "CE marking",
        "value": "CE-ready / CE-certifiable"
      }
    ]
  },
  "sp1200b-automatic-sheet-buffing-machine": {
    "id": "sp1200b-automatic-sheet-buffing-machine",
    "model": "SP1200B",
    "metaTitle": "SP1200B Automatic Sheet Buffing Machine for SS & Aluminium",
    "metaDescription": "SP1200B automatic buffing machine for SS & aluminium sheets up to 1250 mm wide. 15 kW, 2–6 heads, VFD feed, Ra ≤ 0.4 µm. Made in Pune by MB Finish Tech.",
    "eyebrow": "Automatic · Conveyor feed · 1250 mm wide · SS & aluminium",
    "h1": "SP1200B Automatic Sheet Buffing Machine",
    "subHeading": "Conveyor-fed wide belt buffing machine for uniform satin and hairline finishes on 4 ft sheets",
    "trustLine": "Designed & manufactured in Pune since 1990 · ISO 9001:2015 · Quote within 24 hours",
    "imageAlt": "SP1200B automatic sheet buffing machine for stainless steel and aluminium sheets",
    "shortDescription": "The SP1200B is an automatic buffing machine for stainless steel and aluminium sheets up to 1250 mm wide. Sheets go in on a conveyor and come out finished, with no hand buffing in between. A line of 2 to 6 heads grinds, satins and buffs the surface in one pass to Ra ≤ 0.4 µm.",
    "specsHeading": "Technical Specifications – SP1200B",
    "specs": [
      {
        "parameter": "Model",
        "value": "SP1200B"
      },
      {
        "parameter": "Machine type",
        "value": "Automatic conveyor sheet buffing machine"
      },
      {
        "parameter": "Working width",
        "value": "Up to 1250 mm"
      },
      {
        "parameter": "Sheet thickness",
        "value": "1 to 100 mm"
      },
      {
        "parameter": "Polishing heads",
        "value": "2 to 6, inline"
      },
      {
        "parameter": "Total power",
        "value": "15 kW / 20 HP"
      },
      {
        "parameter": "Head speed",
        "value": "1,500 RPM, oscillating"
      },
      {
        "parameter": "Conveyor feed speed",
        "value": "0.5 – 6.0 m/min, variable (VFD)"
      },
      {
        "parameter": "Materials",
        "value": "Stainless steel, aluminium, mild steel, brass, copper"
      },
      {
        "parameter": "Consumables",
        "value": "Wide belt emery, flap wheels, buffing wheels"
      },
      {
        "parameter": "Surface finish",
        "value": "Ra ≤ 0.4 µm (No.4 satin)"
      },
      {
        "parameter": "CE marking",
        "value": "CE-ready / CE-certifiable"
      },
      {
        "parameter": "Machine weight",
        "value": "Approx. 1200 kg"
      }
    ],
    "consumablesHeading": "Recommended Consumables for SP1200B",
    "consumables": [],
    "consumablesNote": "Not sure which grit sequence you need? Share your sheet grade and target finish, and our engineers will suggest one.",
    "quickAnswer": {
      "h2": "What is the SP1200B automatic sheet buffing machine?",
      "text": "The SP1200B is an automatic sheet buffing machine made by M.B. Finishing Technologies in Pune, India. It carries stainless steel and aluminium sheets up to 1250 mm wide on a conveyor under 2 to 6 belt and buffing heads. It gives a uniform No.4 satin or hairline finish at Ra ≤ 0.4 µm without hand buffing, runs on 15 kW and weighs about 1200 kg."
    },
    "keyFacts": {
      "h2": "SP1200B at a glance",
      "items": [
        "Maker: M.B. Finishing Technologies, Pune (a subsidiary of M.B. Tools Pvt. Ltd., est. 1990)",
        "Best for: Fabrication shops moving from hand buffing to automatic buffing of 4 ft sheets",
        "Finish: No.4 satin, hairline, buffed; Ra ≤ 0.4 µm",
        "Heads: 2 to 6 inline",
        "Power / weight: 15 kW / approx. 1200 kg",
        "Quote time: Within 24 hours"
      ]
    },
    "keyFeatures": {
      "h2": "Key features of the SP1200B",
      "items": [
        "Fully automatic buffing: Conveyor feed replaces slow, uneven hand buffing.",
        "1250 mm working width: Covers standard 1250 mm (4 ft) SS and aluminium sheets.",
        "2 to 6 heads in one line: Mix emery belts, flap wheels and buffing wheels.",
        "Oscillating heads at 1,500 RPM: Uniform finish across the full sheet width.",
        "Variable feed, 0.5–6.0 m/min: One machine for coarse grinding and fine buffing.",
        "Mid-size footprint: 15 kW and about 1200 kg, smaller than a full 1500 mm line.",
        "CE-ready build: Can be CE certified for export orders."
      ]
    },
    "howItWorks": {
      "h2": "How the SP1200B buffs a sheet",
      "steps": [
        "Load: The sheet is placed on the conveyor and the feed speed is set on the VFD.",
        "Grind: The first head removes scratches and mill marks with a coarse emery belt.",
        "Satin and buff: The next heads, with finer belts, Scotch-Brite drums or buffing wheels, build an even satin or buffed finish.",
        "Unload: The finished sheet comes out at the far end with the same finish on every sheet."
      ]
    },
    "finishesAndIndustries": {
      "h2": "Finishes and applications",
      "finishes": "No.4 satin, hairline and buffed, on stainless steel and aluminium sheets, plus mild steel, brass and copper.",
      "industries": [
        "Sheet metal fabricators and job shops",
        "Commercial kitchen and food equipment makers",
        "Signage, nameplate and panel makers",
        "Dairy and pharmaceutical equipment builders"
      ]
    },
    "comparison": {
      "h2": "SP1200B vs other M.B. sheet polishing machines",
      "headers": [
        "Model",
        "Max width",
        "Power",
        "Best finish",
        "Weight",
        "Best for"
      ],
      "rows": [
        [
          "SP1500B",
          "1550 mm",
          "25 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1450 kg",
          "Heavy duty, full 5 ft sheets"
        ],
        [
          "SP1200B",
          "1250 mm",
          "15 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1200 kg",
          "Automatic buffing of 4 ft sheets"
        ],
        [
          "SP600B",
          "600 mm",
          "7.5 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~800 kg",
          "Small workshops, dust-free"
        ],
        [
          "SP300B",
          "300 mm",
          "5.5 kW",
          "No.8 mirror, Ra ≤ 0.2 µm",
          "~700 kg",
          "Strips, trims, mirror finish"
        ],
        [
          "TBP300-2H",
          "300 mm per pass",
          "8.5 kW",
          "Satin / hairline, Ra ≤ 0.8 µm",
          "~850 kg",
          "Manual trolley polishing of heavy plates"
        ]
      ],
      "note": ""
    },
    "whyMb": {
      "h2": "Built by finishing machine specialists since 1990",
      "text": "M.B. Finishing Technologies is a subsidiary of M.B. Tools Pvt. Ltd., which has built buffing and polishing machines in Pune since 1990. Every SP1200B is designed and assembled at our own works in Chikhali and MIDC Bhosari, Pune, under an ISO 9001:2015 quality system.",
      "bullets": [
        "In-house design and manufacturing in Pune",
        "Installation and operator training at your site",
        "Spare parts and consumables supply",
        "Trial on your sample sheet"
      ]
    },
    "faqHeading": "SP1200B automatic sheet buffing machine – FAQs",
    "faqs": [
      {
        "question": "What is an automatic sheet buffing machine?",
        "answer": "It is a machine that carries metal sheets on a conveyor under rotating belts and buffing wheels, so the whole sheet is buffed evenly without manual work."
      },
      {
        "question": "What is the SP1200B used for?",
        "answer": "The SP1200B is used for automatic buffing and satin finishing of stainless steel and aluminium sheets up to 1250 mm wide, in fabrication shops that need a steady, repeatable finish."
      },
      {
        "question": "What sheet sizes can the SP1200B buff?",
        "answer": "It takes sheets up to 1250 mm wide and 1 to 100 mm thick. Sheet length is not limited, because sheets move through on a conveyor."
      },
      {
        "question": "Can the SP1200B finish aluminium sheets?",
        "answer": "Yes. It works as an aluminium sheet finishing machine as well as an SS sheet buffing machine. Only the belt grit and wheels change."
      },
      {
        "question": "What surface finish can I expect from the SP1200B?",
        "answer": "It gives No.4 satin, hairline and buffed finishes, with a surface roughness of Ra ≤ 0.4 µm."
      },
      {
        "question": "Why choose automatic buffing over hand buffing?",
        "answer": "Automatic buffing gives the same finish on every sheet, needs fewer skilled operators and is much faster. Hand buffing leaves uneven patches and depends on operator skill."
      },
      {
        "question": "What is the power and weight of the SP1200B?",
        "answer": "The SP1200B has 15 kW (20 HP) of total power and weighs about 1200 kg."
      },
      {
        "question": "Which consumables does the SP1200B use?",
        "answer": "It uses wide emery belts in grit 120, 240, 320 and 400, Scotch-Brite satin finishing drums, flap wheels and buffing wheels."
      },
      {
        "question": "Who manufactures the SP1200B?",
        "answer": "M.B. Finishing Technologies, a subsidiary of M.B. Tools Pvt. Ltd., manufactures the SP1200B in Pune, Maharashtra. The company has built buffing and polishing machines since 1990 and follows an ISO 9001:2015 quality system."
      },
      {
        "question": "How do I get the SP1200B price?",
        "answer": "Price depends on the number of heads and options. Share your sheet size, material and target finish through the inquiry form or call +91-9175282992. We send a quote within 24 hours."
      }
    ],
    "relatedHeading": "Other Sheet Polishing Machines",
    "relatedCards": [
      {
        "id": "sp1500b-heavy-duty-sheet-polisher",
        "tagline": "Heavy duty 1550 mm line for full-width SS sheets",
        "title": "SP1500B Heavy Duty Sheet Polishing Machine",
        "buttonText": "View SP1500B"
      },
      {
        "id": "sp600b-compact-sheet-polisher",
        "tagline": "Compact, enclosed wet-grinding polisher for sheets up to 600 mm",
        "title": "SP600B Compact Sheet Polishing Machine",
        "buttonText": "View SP600B"
      },
      {
        "id": "manual-belt-trolley-polishing-machine",
        "tagline": "Double head trolley polisher for heavy MS & SS plates",
        "title": "TBP300-2H Trolley Type Polishing Machine",
        "buttonText": "View TBP300-2H"
      }
    ],
    "quoteHeading": "Get a Quote for the SP1200B Automatic Sheet Buffing Machine",
    "quoteSubtext": "Tell us your sheet material, size, thickness and target finish. Our engineers will recommend the right head setup and send a detailed quote within 24 hours.",
    "weightKg": 1200,
    "additionalProperties": [
      {
        "@type": "PropertyValue",
        "name": "Working width",
        "value": "1250",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Sheet thickness",
        "value": "1–100",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Polishing heads",
        "value": "2–6"
      },
      {
        "@type": "PropertyValue",
        "name": "Total power",
        "value": "15 kW / 20 HP"
      },
      {
        "@type": "PropertyValue",
        "name": "Head speed",
        "value": "1500 (oscillating)",
        "unitText": "RPM"
      },
      {
        "@type": "PropertyValue",
        "name": "Conveyor feed speed",
        "value": "0.5–6.0",
        "unitText": "m/min"
      },
      {
        "@type": "PropertyValue",
        "name": "Surface finish",
        "value": "Ra ≤ 0.4 µm (No.4 satin)"
      },
      {
        "@type": "PropertyValue",
        "name": "CE marking",
        "value": "CE-ready / CE-certifiable"
      }
    ]
  },
  "sp600b-compact-sheet-polisher": {
    "id": "sp600b-compact-sheet-polisher",
    "model": "SP600B",
    "metaTitle": "SP600B Compact Sheet Polishing Machine – Dust-Free, 600mm",
    "metaDescription": "SP600B compact, fully enclosed sheet polishing machine for SS & alloy sheets up to 600 mm. Dust-free wet grinding, 7.5 kW, 2–6 heads. Made in India.",
    "eyebrow": "Compact · Fully enclosed · Wet grinding · Up to 600 mm",
    "h1": "SP600B Compact Sheet Polishing Machine",
    "subHeading": "Enclosed wet-grinding wide belt sander for dust-free, cool-running finishing of stainless steel sheets",
    "trustLine": "Designed & manufactured in Pune since 1990 · ISO 9001:2015 · Quote within 24 hours",
    "imageAlt": "SP600B compact enclosed sheet polishing machine by M.B. Finishing Technologies, Pune",
    "shortDescription": "The SP600B is a compact, fully enclosed wet-grinding sheet polishing machine for stainless steel and alloy sheets up to 600 mm wide. It runs 2 to 6 polishing heads in one line and gives a uniform finish from grit 120 to No.4 satin (Ra ≤ 0.4 µm). The enclosed wet design keeps dust out of your shop and stops thin sheets from heat warping.",
    "specsHeading": "Technical Specifications – SP600B",
    "specs": [
      {
        "parameter": "Model",
        "value": "SP600B"
      },
      {
        "parameter": "Machine type",
        "value": "Enclosed wet-grinding wide belt sheet polishing machine"
      },
      {
        "parameter": "Working width",
        "value": "Up to 600 mm"
      },
      {
        "parameter": "Sheet thickness",
        "value": "1 to 100 mm"
      },
      {
        "parameter": "Polishing heads",
        "value": "2 to 6, inline"
      },
      {
        "parameter": "Total power",
        "value": "7.5 kW / 10 HP"
      },
      {
        "parameter": "Head speed",
        "value": "1,500 RPM"
      },
      {
        "parameter": "Conveyor feed speed",
        "value": "0.5 – 6.0 m/min, variable (VFD)"
      },
      {
        "parameter": "Design",
        "value": "Fully enclosed, wet grinding with coolant"
      },
      {
        "parameter": "Consumables",
        "value": "Wide emery belts, flap wheels, buffing wheels"
      },
      {
        "parameter": "Surface finish",
        "value": "Ra ≤ 0.4 µm (grit 120 to No.4 satin)"
      },
      {
        "parameter": "CE marking",
        "value": "CE-ready / CE-certifiable"
      },
      {
        "parameter": "Machine weight",
        "value": "Approx. 800 kg"
      }
    ],
    "consumablesHeading": "Recommended Consumables for SP600B",
    "consumables": [],
    "consumablesNote": "Not sure which grit sequence you need? Share your sheet grade and target finish, and our engineers will suggest one.",
    "quickAnswer": {
      "h2": "What is the SP600B sheet polishing machine?",
      "text": "The SP600B is a compact, fully enclosed wet-grinding sheet polishing machine made by M.B. Finishing Technologies in Pune, India. It polishes stainless steel and alloy sheets up to 600 mm wide, using 2 to 6 belt and wheel heads in one pass. It gives finishes from grit 120 to No.4 satin at Ra ≤ 0.4 µm, runs on 7.5 kW and weighs about 800 kg. That makes it a good fit for small and mid-size workshops."
    },
    "keyFacts": {
      "h2": "SP600B at a glance",
      "items": [
        "Maker: M.B. Finishing Technologies, Pune (a subsidiary of M.B. Tools Pvt. Ltd., est. 1990)",
        "Best for: Small workshops finishing SS sheets, strips and blanks up to 600 mm",
        "Finish: Grit 120 to No.4 satin, Ra ≤ 0.4 µm",
        "Heads: 2 to 6 inline",
        "Power / weight: 7.5 kW / approx. 800 kg",
        "Special: Fully enclosed, wet grinding: dust-free and cool-running",
        "Quote time: Within 24 hours"
      ]
    },
    "keyFeatures": {
      "h2": "Key features of the SP600B",
      "items": [
        "Fully enclosed polishing zone: Dust and slurry stay inside the machine. Your shop floor stays cleaner and operators breathe less metal dust.",
        "Wet grinding with coolant: Coolant keeps the sheet cool, so thin stainless steel does not warp or get heat tint.",
        "600 mm working width: Right-sized for strips, blanks, cut sheets and small panels.",
        "2 to 6 heads in one line: Grind, satin and buff in one pass instead of three separate jobs.",
        "Variable feed, 0.5–6.0 m/min: Run fast for coarse grit and slow for a fine satin finish.",
        "Low power, 7.5 kW: Fits workshops with limited electrical load.",
        "CE-ready build: Can be CE certified for export orders."
      ]
    },
    "howItWorks": {
      "h2": "How the SP600B polishes a sheet",
      "steps": [
        "Load: The operator places the sheet on the conveyor and sets the feed speed on the VFD.",
        "Grind: The first head, with a coarse emery belt, removes scratches, scale and weld marks under coolant.",
        "Finish: The next heads, with finer belts or non-woven rollers, build an even No.4 satin or hairline finish.",
        "Unload: The finished sheet comes out at the far end, cool and ready for cutting, bending or protective film."
      ]
    },
    "finishesAndIndustries": {
      "h2": "Finishes and applications",
      "finishes": "Grit 120 brushed, No.4 satin, hairline, on SS 304, SS 316, SS 202 and other alloy sheets.",
      "industries": [
        "Dairy and food processing equipment makers",
        "Pharmaceutical equipment fabricators",
        "Commercial kitchen and utensil part makers",
        "Elevator, signage and nameplate makers",
        "Sheet metal job shops and small fabrication units"
      ]
    },
    "comparison": {
      "h2": "SP600B vs other M.B. sheet polishing machines",
      "headers": [
        "Model",
        "Max width",
        "Power",
        "Best finish",
        "Weight",
        "Best for"
      ],
      "rows": [
        [
          "SP300B",
          "300 mm",
          "5.5 kW",
          "No.8 mirror, Ra ≤ 0.2 µm",
          "~700 kg",
          "Strips, trims, mirror finish"
        ],
        [
          "SP600B",
          "600 mm",
          "7.5 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~800 kg",
          "Small workshops, dust-free finishing"
        ],
        [
          "SP1200B",
          "1250 mm",
          "15 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1200 kg",
          "Automatic buffing of 4 ft sheets"
        ],
        [
          "SP1500B",
          "1550 mm",
          "25 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1450 kg",
          "Heavy duty, full 5 ft sheets"
        ]
      ],
      "note": ""
    },
    "whyMb": {
      "h2": "Built by finishing machine specialists since 1990",
      "text": "M.B. Finishing Technologies is a subsidiary of M.B. Tools Pvt. Ltd., which has built buffing and polishing machines in Pune since 1990. Every SP600B is designed and assembled at our own works in Chikhali and MIDC Bhosari, Pune. We follow an ISO 9001:2015 certified quality system.\nAuthor box (page ke end mein): \"Content reviewed by [Name], [Designation, e.g. Head – Design & Engineering], M.B. Finishing Technologies. Last updated: [date].\" Real naam aur designation daalein.",
      "bullets": [
        "In-house design and manufacturing: Our team designs, fabricates and tests each machine in Pune.",
        "Installation and training: We install the machine and train your operators at your site.",
        "Spare parts and consumables: We supply belts, wheels and spares.",
        "Trial on your sample: Send us a sample sheet and we will show you the finish."
      ]
    },
    "faqHeading": "SP600B sheet polishing machine – FAQs",
    "faqs": [
      {
        "question": "What is the SP600B used for?",
        "answer": "The SP600B is used to polish and finish stainless steel and alloy sheets up to 600 mm wide. It removes scratches and weld marks and gives an even brushed, No.4 satin or hairline finish."
      },
      {
        "question": "What is the maximum sheet size the SP600B can polish?",
        "answer": "It polishes sheets up to 600 mm wide. Sheet length is not limited, because the sheet moves through the machine on a conveyor."
      },
      {
        "question": "Is the SP600B a good sheet polishing machine for a small workshop?",
        "answer": "Yes. It needs only 7.5 kW of power, weighs about 800 kg and handles sheets up to 600 mm wide. Its enclosed body also keeps a small shop clean."
      },
      {
        "question": "Why is the SP600B called dust-free?",
        "answer": "The polishing zone is fully enclosed and runs wet. Grinding dust is caught in the coolant instead of spreading into the air."
      },
      {
        "question": "What is the difference between wet and dry sheet polishing?",
        "answer": "Wet polishing sprays coolant on the sheet while it is polished. This keeps the metal cool, stops heat tint and warping on thin sheets, and controls dust. Dry polishing is simpler but creates more heat and dust."
      },
      {
        "question": "What surface finish can the SP600B achieve?",
        "answer": "It achieves finishes from grit 120 up to No.4 satin, with a surface roughness of Ra ≤ 0.4 µm. For a No.8 mirror finish, the SP300B is the better choice."
      },
      {
        "question": "How many polishing heads does the SP600B have?",
        "answer": "You can order it with 2 to 6 heads in line. More heads let you go from coarse grinding to a fine satin finish in a single pass."
      },
      {
        "question": "Which consumables does the SP600B use?",
        "answer": "It uses wide emery belts from grit 60 to 1200, non-woven or flap wheel rollers, and buffing wheels."
      },
      {
        "question": "Who manufactures the SP600B?",
        "answer": "M.B. Finishing Technologies, a subsidiary of M.B. Tools Pvt. Ltd., manufactures the SP600B in Pune, Maharashtra. The company has built buffing and polishing machines since 1990 and follows an ISO 9001:2015 quality system."
      },
      {
        "question": "How do I get the SP600B price?",
        "answer": "Price depends on the number of heads and options. Share your sheet size, material and target finish through the inquiry form or call +91-9175282992. We send a quote within 24 hours."
      }
    ],
    "relatedHeading": "Other Sheet Polishing Machines",
    "relatedCards": [
      {
        "id": "sp300b-wet-sheet-polisher",
        "tagline": "Wet belt polisher for No.8 mirror finish on narrow sheets",
        "title": "SP300B Wet Sheet Polishing Machine",
        "buttonText": "View SP300B"
      },
      {
        "id": "sp1200b-automatic-sheet-buffing-machine",
        "tagline": "Automatic conveyor buffing for 1250 mm SS & aluminium sheets",
        "title": "SP1200B Automatic Sheet Buffing Machine",
        "buttonText": "View SP1200B"
      },
      {
        "id": "sp1500b-heavy-duty-sheet-polisher",
        "tagline": "Heavy duty 1550 mm line for full-width SS sheets",
        "title": "SP1500B Heavy Duty Sheet Polishing Machine",
        "buttonText": "View SP1500B"
      }
    ],
    "quoteHeading": "Get a Quote for the SP600B Compact Sheet Polishing Machine",
    "quoteSubtext": "Tell us your sheet material, width, thickness and target finish. Our engineers will recommend the right head setup and send you a detailed quote within 24 hours.",
    "weightKg": 800,
    "additionalProperties": [
      {
        "@type": "PropertyValue",
        "name": "Working width",
        "value": "600",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Sheet thickness",
        "value": "1–100",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Polishing heads",
        "value": "2–6"
      },
      {
        "@type": "PropertyValue",
        "name": "Total power",
        "value": "7.5 kW / 10 HP"
      },
      {
        "@type": "PropertyValue",
        "name": "Head speed",
        "value": "1500",
        "unitText": "RPM"
      },
      {
        "@type": "PropertyValue",
        "name": "Conveyor feed speed",
        "value": "0.5–6.0",
        "unitText": "m/min"
      },
      {
        "@type": "PropertyValue",
        "name": "Design",
        "value": "Fully enclosed, wet grinding"
      },
      {
        "@type": "PropertyValue",
        "name": "Surface finish",
        "value": "Ra ≤ 0.4 µm (grit 120 to No.4 satin)"
      },
      {
        "@type": "PropertyValue",
        "name": "CE marking",
        "value": "CE-ready / CE-certifiable"
      }
    ]
  },
  "manual-belt-trolley-polishing-machine": {
    "id": "manual-belt-trolley-polishing-machine",
    "model": "TBP300-2H",
    "metaTitle": "TBP300-2H Trolley Type Manual Belt Polishing Machine",
    "metaDescription": "TBP300-2H double head trolley belt polishing machine for MS & SS flat plates, sheets and aluminium sections. 8.5 kW, pneumatic belt pressure. Made in Pune.",
    "eyebrow": "Double head · Manual trolley · Pneumatic belt pressure · MS & SS plates",
    "h1": "TBP300-2H Trolley Type Manual Belt Polishing Machine",
    "subHeading": "Double head belt grinding and polishing trolley for heavy MS & SS plates, flats and aluminium sections",
    "trustLine": "Designed & manufactured in Pune since 1990 · ISO 9001:2015 · Quote within 24 hours",
    "imageAlt": "TBP300-2H double head trolley type manual belt polishing machine for MS and SS plates",
    "shortDescription": "The TBP300-2H is a double head, trolley type belt polishing machine for grinding and polishing MS and SS flat plates, sheets, punched sheets and aluminium sections. The operator guides the trolley by hand, while pneumatic control keeps the belt pressure steady. One head grinds and the second finishes, so you get a satin or hairline finish (Ra ≤ 0.8 µm) in a single pass.",
    "specsHeading": "Technical Specifications – TBP300-2H",
    "specs": [
      {
        "parameter": "Model",
        "value": "TBP300-2H (double head trolley)"
      },
      {
        "parameter": "Machine type",
        "value": "Manually guided trolley type belt polishing machine"
      },
      {
        "parameter": "Working width",
        "value": "Up to 300 mm per pass"
      },
      {
        "parameter": "Material thickness",
        "value": "1 to 80 mm"
      },
      {
        "parameter": "Polishing heads",
        "value": "2 (belt / flap wheel combination)"
      },
      {
        "parameter": "Total power",
        "value": "8.5 kW / 11.5 HP"
      },
      {
        "parameter": "Head speed",
        "value": "2,200 RPM"
      },
      {
        "parameter": "Trolley feed speed",
        "value": "0.5 – 6.0 m/min (manual guidance)"
      },
      {
        "parameter": "Belt pressure",
        "value": "Pneumatic control"
      },
      {
        "parameter": "Materials",
        "value": "MS and SS plates, flats and sheets, punched / blanked sheets, aluminium sections"
      },
      {
        "parameter": "Surface finish",
        "value": "Ra ≤ 0.8 µm (satin / hairline)"
      },
      {
        "parameter": "CE marking",
        "value": "CE-ready / CE-certifiable"
      },
      {
        "parameter": "Machine weight",
        "value": "Approx. 850 kg"
      }
    ],
    "consumablesHeading": "Recommended Consumables for TBP300-2H",
    "consumables": [],
    "consumablesNote": "Tell us your plate material and target finish, and our engineers will suggest the right belt sequence.",
    "quickAnswer": {
      "h2": "What is the TBP300-2H trolley type polishing machine?",
      "text": "The TBP300-2H is a double head, manually guided trolley type belt polishing machine made by M.B. Finishing Technologies in Pune, India. The operator moves the trolley over MS or SS plates, flats, sheets or aluminium sections while pneumatic control holds the belt pressure. One head grinds and the second finishes, giving a satin or hairline finish at Ra ≤ 0.8 µm on material from 1 to 80 mm thick."
    },
    "keyFacts": {
      "h2": "TBP300-2H at a glance",
      "items": [
        "Maker: M.B. Finishing Technologies, Pune (a subsidiary of M.B. Tools Pvt. Ltd., est. 1990)",
        "Best for: Heavy plates and flats that are hard to feed through a conveyor machine",
        "Finish: Satin, hairline; Ra ≤ 0.8 µm",
        "Heads: 2 (grind + finish)",
        "Power / weight: 8.5 kW / approx. 850 kg",
        "Quote time: Within 24 hours"
      ]
    },
    "keyFeatures": {
      "h2": "Key features of the TBP300-2H",
      "items": [
        "Two heads in one pass: The first head grinds, the second finishes, so you skip a second setup.",
        "Pneumatic belt pressure control: Steady pressure gives an even finish, whoever is operating.",
        "Easy manual guidance: The trolley moves on wheels and is guided by hand along the work.",
        "Heavy material range: Handles material from 1 to 80 mm thick.",
        "High belt speed, 2,200 RPM: Fast stock removal on mild steel scale and weld marks.",
        "Works on many shapes: Flat plates, flats, punched sheets and aluminium sections.",
        "CE-ready build: Can be CE certified for export orders."
      ]
    },
    "howItWorks": {
      "h2": "How to polish a plate with the TBP300-2H",
      "steps": [
        "Set up: Place the plate on a flat table and set the belt pressure on the pneumatic control.",
        "Grind: Guide the trolley along the plate. The first head, with a zirconia belt (grit 36–120), removes scale, rust and weld marks.",
        "Finish: In the same pass, the second head with a non-woven belt or flap wheel creates an even satin or hairline finish.",
        "Repeat: Move over by up to 300 mm and make the next pass until the whole plate is done."
      ]
    },
    "finishesAndIndustries": {
      "h2": "Finishes and applications",
      "finishes": "Satin and hairline on MS and SS plates and sheets, and aluminium sections.",
      "industries": [
        "Heavy fabrication and structural steel shops",
        "Tank, vessel and process equipment makers (shell plates before rolling)",
        "Dairy and food plant fabricators",
        "Aluminium section and extrusion finishers"
      ]
    },
    "comparison": {
      "h2": "TBP300-2H vs M.B. conveyor sheet polishing machines",
      "headers": [
        "Model",
        "Max width",
        "Power",
        "Best finish",
        "Weight",
        "Best for"
      ],
      "rows": [
        [
          "TBP300-2H",
          "300 mm per pass",
          "8.5 kW",
          "Satin / hairline, Ra ≤ 0.8 µm",
          "~850 kg",
          "Manual trolley polishing of heavy plates"
        ],
        [
          "SP1500B",
          "1550 mm",
          "25 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1450 kg",
          "Heavy duty, full 5 ft sheets"
        ],
        [
          "SP1200B",
          "1250 mm",
          "15 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~1200 kg",
          "Automatic buffing of 4 ft sheets"
        ],
        [
          "SP600B",
          "600 mm",
          "7.5 kW",
          "No.4 satin, Ra ≤ 0.4 µm",
          "~800 kg",
          "Small workshops, dust-free"
        ],
        [
          "SP300B",
          "300 mm",
          "5.5 kW",
          "No.8 mirror, Ra ≤ 0.2 µm",
          "~700 kg",
          "Strips, trims, mirror finish"
        ]
      ],
      "note": "Choose the TBP300-2H for heavy plates and odd shapes. Choose an SP-series conveyor machine for a high volume of same-size sheets."
    },
    "whyMb": {
      "h2": "Built by finishing machine specialists since 1990",
      "text": "M.B. Finishing Technologies is a subsidiary of M.B. Tools Pvt. Ltd., which has built buffing and polishing machines in Pune since 1990. Every TBP300-2H is designed and assembled at our own works in Chikhali and MIDC Bhosari, Pune, under an ISO 9001:2015 quality system.",
      "bullets": [
        "In-house design and manufacturing in Pune",
        "Installation and operator training at your site",
        "Spare parts and consumables supply",
        "Trial on your sample plate"
      ]
    },
    "faqHeading": "TBP300-2H trolley polishing machine – FAQs",
    "faqs": [
      {
        "question": "What is a trolley type polishing machine?",
        "answer": "It is a belt polishing machine mounted on a wheeled trolley. The operator guides the trolley along the workpiece, so it can grind and polish flat plates and sheets without a conveyor."
      },
      {
        "question": "Is the TBP300-2H manual or automatic?",
        "answer": "It is manually guided. The operator pushes the trolley along the work, while pneumatic control keeps the belt pressure steady for an even finish."
      },
      {
        "question": "What can the TBP300-2H polish?",
        "answer": "It grinds and polishes MS and SS flat plates and flats, sheets, punched or blanked sheets, and aluminium sections."
      },
      {
        "question": "Can the TBP300-2H polish mild steel (MS) sheets?",
        "answer": "Yes. It is built for MS and SS sheets and plates. Zirconia belts handle scale and weld marks on mild steel."
      },
      {
        "question": "Why does the TBP300-2H have two heads?",
        "answer": "The first head grinds with a coarse belt and the second head finishes with a non-woven belt or flap wheel. You get grinding and finishing in a single pass."
      },
      {
        "question": "What finish does the TBP300-2H give?",
        "answer": "It gives a satin or hairline finish with a surface roughness of Ra ≤ 0.8 µm."
      },
      {
        "question": "What thickness of plate can it handle?",
        "answer": "It handles material from 1 to 80 mm thick, with a working width of 300 mm per pass."
      },
      {
        "question": "Which consumables does the TBP300-2H use?",
        "answer": "It uses zirconia heavy-duty emery belts in grit 36 to 120, nylon non-woven surface conditioning belts and liquid grinding lubricant."
      },
      {
        "question": "Who manufactures the TBP300-2H?",
        "answer": "M.B. Finishing Technologies, a subsidiary of M.B. Tools Pvt. Ltd., manufactures the TBP300-2H in Pune, Maharashtra. The company has built buffing and polishing machines since 1990 and follows an ISO 9001:2015 quality system."
      },
      {
        "question": "How do I get the TBP300-2H price?",
        "answer": "Share your material, plate size and target finish through the inquiry form or call +91-9175282992. We send a quote within 24 hours."
      }
    ],
    "relatedHeading": "Conveyor Sheet Polishing Machines",
    "relatedCards": [
      {
        "id": "sp1500b-heavy-duty-sheet-polisher",
        "tagline": "Heavy duty 1550 mm line for full-width SS sheets",
        "title": "SP1500B Heavy Duty Sheet Polishing Machine",
        "buttonText": "View SP1500B"
      },
      {
        "id": "sp1200b-automatic-sheet-buffing-machine",
        "tagline": "Automatic conveyor buffing for 1250 mm SS & aluminium sheets",
        "title": "SP1200B Automatic Sheet Buffing Machine",
        "buttonText": "View SP1200B"
      },
      {
        "id": "sp600b-compact-sheet-polisher",
        "tagline": "Compact, enclosed wet-grinding polisher for sheets up to 600 mm",
        "title": "SP600B Compact Sheet Polishing Machine",
        "buttonText": "View SP600B"
      }
    ],
    "quoteHeading": "Get a Quote for the TBP300-2H Trolley Type Polishing Machine",
    "quoteSubtext": "Tell us your plate material, size, thickness and target finish. Our engineers will recommend the right belts and send a detailed quote within 24 hours.",
    "weightKg": 850,
    "additionalProperties": [
      {
        "@type": "PropertyValue",
        "name": "Working width",
        "value": "300",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Material thickness",
        "value": "1–80",
        "unitText": "mm"
      },
      {
        "@type": "PropertyValue",
        "name": "Polishing heads",
        "value": "2 (belt / flap wheel combination)"
      },
      {
        "@type": "PropertyValue",
        "name": "Total power",
        "value": "8.5 kW / 11.5 HP"
      },
      {
        "@type": "PropertyValue",
        "name": "Head speed",
        "value": "2200",
        "unitText": "RPM"
      },
      {
        "@type": "PropertyValue",
        "name": "Trolley feed speed",
        "value": "0.5–6.0 (manual guidance)",
        "unitText": "m/min"
      },
      {
        "@type": "PropertyValue",
        "name": "Belt pressure",
        "value": "Pneumatic control"
      },
      {
        "@type": "PropertyValue",
        "name": "Surface finish",
        "value": "Ra ≤ 0.8 µm (satin / hairline)"
      },
      {
        "@type": "PropertyValue",
        "name": "CE marking",
        "value": "CE-ready / CE-certifiable"
      }
    ]
  }
};
