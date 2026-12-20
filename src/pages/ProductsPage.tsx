import { useSearchParams, Link, useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageBanner } from "@/components/site/PageBanner";
import { Contact } from "@/components/site/Contact";
import { Settings, Eye, FileText, Download, ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { products, type Product } from "@/data/siteContent";

const CATEGORIES = [
  { id: "all", label: "All Solutions" },
  { id: "tank", label: "Tank Polishing" },
  { id: "dishend", label: "Dish End Polishing" },
  { id: "sheet", label: "Sheet Polishing" },
  { id: "pipe", label: "Pipe Polishing" },
  { id: "centerless", label: "Centerless Polishing" },
  { id: "utensil", label: "Utensil Polishing" },
  { id: "custom", label: "Customised Solutions" }
];

const CATEGORY_SEO: Record<string, { title: string; description: string; keywords: string; canonical: string }> = {
  all: {
    title: "Stainless Steel Polishing Machines | MB Finishing",
    description: "Automatic stainless steel polishing machines for tanks, dish ends, pipes, sheets and utensils. No.4, hairline and mirror finishes, made in Pune, India.",
    keywords: "polishing machine catalog, sheet grinder, tank polishing machinery, automatic buffing systems, custom industrial polishers",
    canonical: "https://www.mbfinishtech.com/products"
  },
  tank: {
    title: "Stainless Steel Tank & Dish End Polishing Machine India",
    description: "Finish chemical and pharmaceutical stainless steel storage vessels to mirror standards. Source automatic tank buffing machines engineered for your factory line.",
    keywords: "Tank Polishing Machine, tank polishing machine manufacturer, tank polishing machine manufacturer in India, stainless steel tank polishing machine, SS tank polishing machine, automatic tank polishing machine, industrial tank polishing machine, storage tank polishing machine, vessel polishing machine, chemical tank polishing machine, pharmaceutical tank polishing machine, reactor polishing machine, tank buffing machine",
    canonical: "https://www.mbfinishtech.com/products/category/tank"
  },
  sheet: {
    title: "Automatic Stainless Steel Sheet Polishing Machines India",
    description: "Deliver consistent No.4, hairline, and mirror finishes on stainless steel, brass, and aluminium plates with wide belt sheet buffing systems made in India.",
    keywords: "Sheet Polishing Machine, sheet polishing machine manufacturer, stainless steel sheet polishing machine, SS sheet polishing machine, metal sheet polishing machine, automatic sheet polishing machine, industrial sheet polishing machine, aluminium sheet polishing machine, brass sheet polishing machine, copper sheet polishing machine, MS sheet polishing machine, sheet buffing machine, wide belt polishing machine, No.4 finish, hairline finish, No.8 mirror finish",
    canonical: "https://www.mbfinishtech.com/products/category/sheet"
  },
  pipe: {
    title: "Stainless Steel Pipe & Tube Polishing Machines | MB Tech",
    description: "Deliver high-precision mirror finishes on stainless steel round tubes and industrial pipes. Source automatic pipe buffing machinery made in India for your plant.",
    keywords: "Pipe Polishing Machine, pipe polishing machine manufacturer, pipe polishing machine manufacturer in India, stainless steel pipe polishing machine, SS pipe polishing machine, tube polishing machine, round pipe polishing machine, automatic pipe polishing machine, industrial pipe polishing machine, pipe buffing machine, stainless steel tube polishing machine, mirror finish pipe polishing machine",
    canonical: "https://www.mbfinishtech.com/products/category/pipe"
  },
  utensil: {
    title: "Automatic SS Utensil Polishing Machines | MB Finish Tech",
    description: "Scale your cookware output with automatic kitchenware, pot, and pan polishing systems made in India. Cut manual buffing bottlenecks across your factory floor.",
    keywords: "Utensil Polishing Machine, automatic utensil polishing machine, stainless steel utensil polishing machine, utensil polishing machine manufacturer, cookware polishing machine, automatic cookware polishing machine, kitchenware polishing machine, metal utensil polishing machine, pot polishing machine, pan polishing machine, hollowware polishing machine, utensil buffing machine",
    canonical: "https://www.mbfinishtech.com/products/category/utensil"
  },
  centerless: {
    title: "Centerless Tube & Pipe Polishing Machines | MB Finish Tech",
    description: "Finish round tubes and cylindrical rods with continuous centerless polishing machinery built in India. Boost throughput across your automated production line.",
    keywords: "Centerless Polishing Machine, centerless polishing machine, centreless polishing machine, centerless pipe polishing machine, centreless pipe polishing machine, centerless tube polishing machine, centerless tube buffing machine, centerless polishing machine manufacturer",
    canonical: "https://www.mbfinishtech.com/products/category/centerless"
  },
  dishend: {
    title: "Automatic Dish End & Tank Head Polishing Machine India",
    description: "Polish torispherical, elliptical, and flat dishends uniformly. Source heavy-duty tank head buffing machinery engineered in India by MB Finishing Technologies.",
    keywords: "Dish End Polishing Machine, dish end polishing machine, dishend polishing machine, tank head polishing machine, vessel head polishing machine, dish head polishing machine, torispherical dish end polishing machine, elliptical dish end polishing machine, flat dish end polishing machine, automatic dish end polishing machine",
    canonical: "https://www.mbfinishtech.com/products/category/dishend"
  },
  custom: {
    title: "Special Purpose Metal Polishing Machines | MB Finish Tech",
    description: "Cut finishing bottlenecks on irregular parts with special purpose polishing and buffing machines engineered in India to match your plant build",
    keywords: "Customized Polishing Machine, customized polishing machine manufacturer, custom polishing machine, custom polishing machine manufacturer, special purpose polishing machine, special purpose polishing machine manufacturer, custom metal polishing machine, customized buffing machine, industrial polishing machine custom, special purpose machine polishing",
    canonical: "https://www.mbfinishtech.com/products/category/custom"
  }
};

const CATEGORY_HEADINGS: Record<string, { h1: string; subtitle: string }> = {
  all: {
    h1: "Stainless Steel Polishing Machines for Tanks, Pipes, Sheets & Utensils",
    subtitle: "M.B. Finishing Technologies is a Pune-based manufacturer of automatic polishing and buffing machines, backed by its parent company, M.B. Tools Pvt. Ltd., established in 1990. Our machines polish SS 304 and SS 316, mild steel (MS), aluminium, brass and copper. Every stainless steel polishing machine in our range is built for a defined result: No.4 satin, hairline, No.8 mirror or a custom Ra value agreed on your drawing. We supply tank, dish end, pipe, sheet and utensil polishing systems to pharma, dairy, food and beverage, kitchen utensil, chemical vessel and automotive manufacturers across India."
  },
  tank: {
    h1: "Industrial Tank & Vessel Polishing Machines",
    subtitle: "Heavy-duty automatic dual-axis shell and dished end polishing solutions for vessel & tank manufacturing."
  },
  dishend: {
    h1: "Industrial Dish End & Torispherical Polishing Machines",
    subtitle: "Automatic contour-tracking polishing systems for dished ends, torispherical heads, and tank bottoms."
  },
  sheet: {
    h1: "Heavy-Duty Sheet Polishing & Buffing Machines",
    subtitle: "Sheet polishing systems from 150mm to 1500mm width delivering No.4 satin, hairline, and No.8 mirror finishes."
  },
  pipe: {
    h1: "High-Precision Round Pipe Polishing Machines",
    subtitle: "High-speed centerless round pipe and multi-head tube polishing systems for continuous production."
  },
  centerless: {
    h1: "Centerless Round Pipe & Tube Polishing Machines",
    subtitle: "Continuous through-feed centerless pipe buffing machines for high-precision OD mirror finishing."
  },
  utensil: {
    h1: "Automatic Utensil & Cookware Buffing Machines",
    subtitle: "Automated mirror and satin buffing machines for stainless steel pots, pans, bowls, and hollowware."
  },
  custom: {
    h1: "Custom-Built Industrial Polishing Solutions",
    subtitle: "Special purpose machines (SPMs) custom-engineered for complex metal geometries and bespoke plant lines."
  }
};

const CATEGORY_CARDS = [
  {
    title: "Tank Polishing",
    desc: "Automatic ID and OD polishing for storage tanks, reactors and process vessels.",
    linkText: "See our tank polishing machines",
    to: "/products/category/tank"
  },
  {
    title: "Dish End Polishing",
    desc: "Profile-following polishing for torispherical, elliptical and flat tank heads.",
    linkText: "Compare our dish end polishing machines",
    to: "/products/category/dishend"
  },
  {
    title: "Sheet Polishing",
    desc: "Wide belt, wet, vacuum bed and trolley machines for No.4, hairline and mirror sheet finishes.",
    linkText: "View all sheet polishing machines",
    to: "/products/category/sheet"
  },
  {
    title: "Pipe Polishing",
    desc: "Continuous OD polishing for round pipes, tubes and bars in stainless steel and other metals.",
    linkText: "See our SS pipe polishing machines",
    to: "/products/category/pipe"
  },
  {
    title: "Centerless Polishing",
    desc: "Single-head and double-head machines for high-volume tube and bar lines.",
    linkText: "Compare our centerless polishing machines",
    to: "/products/category/centerless"
  },
  {
    title: "Utensil Polishing",
    desc: "Automatic mirror buffing for stainless steel and aluminium cookware and hollowware.",
    linkText: "View our utensil polishing machines",
    to: "/products/category/utensil"
  },
  {
    title: "Customised SPM Solutions",
    desc: "For parts that standard models cannot handle, we design machines around your component.",
    linkText: "Discuss custom special purpose polishing machines",
    to: "/products/category/custom"
  }
];

const COMPARISON_ROWS = [
  {
    category: "Tank polishing (TPM4500-SDX, TPM1500-SD)",
    workpiece: "Storage tanks, reactors, process vessels (ID and OD)",
    finishes: "No.4 satin, sanitary finish, mirror, custom Ra",
    industries: "Pharma, dairy, food and beverage, chemical"
  },
  {
    category: "Dish end polishing (TPM3000-SD)",
    workpiece: "Torispherical, elliptical and flat dish ends",
    finishes: "Satin, sanitary finish, mirror",
    industries: "Pharma, dairy, chemical vessel fabrication"
  },
  {
    category: "Duct and small vessel polishing (PIOP2000)",
    workpiece: "Small tanks, ducts, short vessels",
    finishes: "Matt, mirror",
    industries: "Dairy, beverage, pharma equipment"
  },
  {
    category: "Centerless pipe polishing (CG150B, CG150W-2H)",
    workpiece: "Round pipes, tubes and bars",
    finishes: "Bright, satin, mirror (OD)",
    industries: "SS tube makers, automotive, furniture, railings"
  },
  {
    category: "Wide belt sheet polishing (SP1500B, SP1200, SP600B, VB150)",
    workpiece: "Flat sheets and coils cut to length",
    finishes: "No.4 satin, hairline, buffed",
    industries: "Sheet service centres, appliances, kitchen equipment"
  },
  {
    category: "Wet sheet polishing (SP300B)",
    workpiece: "Stainless steel sheets needing dust-free, cool finishing",
    finishes: "Satin, hairline",
    industries: "Clean shop floors, precision sheet work"
  },
  {
    category: "Trolley polishing (TBP300-2H)",
    workpiece: "Heavy plates, flats, MS sheets, aluminium sections",
    finishes: "Satin, hairline, deburred",
    industries: "Heavy fabrication, structural, aluminium sections"
  },
  {
    category: "Utensil polishing (UPM-120B)",
    workpiece: "Pots, pans, bowls, hollowware",
    finishes: "Mirror (No.8 type)",
    industries: "Kitchen utensils and cookware"
  },
  {
    category: "Custom SPM",
    workpiece: "Non-standard shapes and sizes",
    finishes: "As specified, including Ra targets",
    industries: "Automotive, aerospace, valves, special projects"
  }
];

const WHY_CHOOSE_POINTS = [
  {
    title: "Pune manufacturing base",
    text: "Machines are built at our units in MIDC Bhosari and Chikhali, Pune, under an ISO 9001:2015 certified quality system."
  },
  {
    title: "Custom SPM engineering",
    text: "Backed by M.B. Tools Pvt. Ltd. (since 1990), we design special purpose metal finishing machines when a standard model does not fit your part."
  },
  {
    title: "Consistent Ra surface quality",
    text: "Every automatic polishing machine we build uses pneumatic or PLC-controlled head pressure and, where needed, oscillating heads and inline multi-head layouts, so the finish stays uniform from the first part to the last."
  },
  {
    title: "Pan-India installation and spares",
    text: "We install, commission and support machines across India, with spare parts and a response within 24 business hours."
  }
];

const PRODUCTS_FAQS = [
  {
    question: "What is a stainless steel polishing machine?",
    answer: "A stainless steel polishing machine uses abrasive belts, wheels or buffs under controlled pressure and speed to remove scratches, weld marks and oxide from SS surfaces. It produces finishes such as No.4 satin, hairline and No.8 mirror, with more consistent results and lower labour hours than manual polishing."
  },
  {
    question: "Which polishing machine is best for stainless steel tanks?",
    answer: "For complete tanks and reactors, an automatic tank polishing machine with ID and OD capability, such as the TPM4500-SDX or TPM1500-SD, is the best fit. For tank heads, a dish end machine like the TPM3000-SD follows torispherical and elliptical profiles with steady pressure for an even finish."
  },
  {
    question: "What surface finishes and Ra values can your machines achieve?",
    answer: "Our machines produce No.3 grinding, No.4 satin, hairline and No.8 mirror finishes. With the right grit sequence and buffing, typical targets are Ra 0.8 µm for food and dairy surfaces, Ra 0.4 µm for pharma sanitary work and Ra 0.1 µm or lower for mirror and sterile finishes."
  },
  {
    question: "What is the difference between a polishing machine and a buffing machine for metal?",
    answer: "A polishing machine uses abrasive belts or wheels to cut the surface, removing defects and setting the finish pattern. A buffing machine for metal uses cloth or sisal wheels with compound to smooth those fine lines into a bright or mirror surface. Most mirror finishes need both stages in sequence."
  },
  {
    question: "Do you build custom polishing machines and support them after installation?",
    answer: "Yes. Along with standard models, we design special purpose polishing machines for non-standard parts and output targets. Every machine comes with installation and commissioning support, spare parts and pan-India service, with a response within 24 business hours of your request."
  }
];

const ProductsPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = categoryId || searchParams.get("category") || "all";

  // Sync state if category parameter is updated using clean routing paths
  const handleCategoryChange = (category: string) => {
    if (category === "all") {
      navigate("/products");
    } else {
      navigate(`/products/category/${category}`);
    }
  };

  const filteredProducts = (() => {
    if (activeCategory === "all") return products;
    if (activeCategory === "centerless") {
      return products.filter((p) => p.id.includes("cg150b") || p.id.includes("cg150w"));
    }
    if (activeCategory === "dishend") {
      return products.filter((p) => p.id.includes("tpm3000-sd") || p.id.includes("tpm4500-sdx"));
    }
    return products.filter((p) => p.category === activeCategory);
  })();

  const seo = CATEGORY_SEO[activeCategory] || CATEGORY_SEO.all;
  const currentHeading = CATEGORY_HEADINGS[activeCategory] || CATEGORY_HEADINGS.all;

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.mbfinishtech.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Products",
      "item": "https://www.mbfinishtech.com/products"
    }
  ];

  if (activeCategory !== "all") {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 3,
      "name": currentHeading.h1,
      "item": seo.canonical
    });
  }

  const schemaPayload = activeCategory === "all"
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "FAQPage",
            "@id": "https://www.mbfinishtech.com/products#faq",
            "mainEntity": PRODUCTS_FAQS.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbItems
          }
        ]
      }
    : {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems
      };

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={seo.canonical} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="M.B. Finishing Technologies" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.canonical} />
        <meta property="og:image" content="https://www.mbfinishtech.com/og-image.jpg" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://www.mbfinishtech.com/og-image.jpg" />

        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify(schemaPayload)}
        </script>
      </Helmet>

      <SiteLayout>
        {/* Categories Tab Selector */}
        <section className="pt-32 md:pt-40 pb-12 bg-[#faf6ed]">
          <div className="container">
            {/* Main Category H1 & Subtitle */}
            <div className="text-center mb-10 max-w-4xl mx-auto">
              <div className="industrial-badge mx-auto mb-4">MACHINERY RANGE</div>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-stone-950">
                {currentHeading.h1}
              </h1>
              <p className="mt-4 text-stone-600 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
                {currentHeading.subtitle}
              </p>
            </div>

            {/* Tab Buttons */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                    activeCategory === cat.id
                      ? "bg-stone-950 text-white shadow-glow"
                      : "bg-white text-stone-600 border border-black/5 hover:bg-stone-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Category Description Banner */}
            {activeCategory !== "all" && (
              <div className="mt-8 mx-auto max-w-3xl text-center animate-scale-in">
                <div className="inline-block bg-white border border-stone-200 rounded-2xl px-6 py-4 shadow-soft">
                  <p className="text-stone-850 font-body text-xs sm:text-sm font-semibold tracking-wide leading-relaxed">
                    {activeCategory === "sheet" && "Sheet Polishing segment varies as per width from 150mm to 1500mm (VB150, SP300, SP450, SP600, SP1200, SP1500)"}
                    {activeCategory === "tank" && "Heavy-duty automatic dual-axis shell and dished end polishing solutions for vessel & tank manufacturing."}
                    {activeCategory === "pipe" && "High-speed centerless round pipe and multi-head square tube polishing systems."}
                    {activeCategory === "utensil" && "Automated mirror and satin buffing machines for pots, pans, and kitchenware."}
                    {activeCategory === "custom" && "Special purpose machines custom-engineered for profiles, flats, and complex workpiece geometries."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Catalog Download Section */}
        <section className="bg-stone-50 border-y border-stone-200/60 py-10">
          <div className="container max-w-4xl">
            <div className="bg-white rounded-3xl border border-stone-200/80 p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-5">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-600">
                  <FileText className="size-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-display text-2xl font-bold text-stone-950">
                    Product Catalogue
                  </h3>
                  <p className="mt-1 text-sm text-stone-500 font-medium">
                    Download our official brochure for detailed specifications and sizing options.
                  </p>
                </div>
              </div>
              
              <div className="flex shrink-0 w-full md:w-auto justify-center">
                <Link
                  to="/catalogue"
                  className="inline-flex items-center gap-2 rounded-full bg-stone-950 text-white hover:bg-stone-850 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all shadow-md active:scale-95"
                >
                  <Download className="size-4" />
                  View Catalogue
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid Section */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group hover-lift overflow-hidden rounded-[2rem] border border-black/6 bg-white shadow-soft flex flex-col justify-between"
                >
                  <div>
                    {/* Visual area */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-white p-4">
                      <img
                        src={product.image}
                        alt={`${product.name} automatic metal polishing machine`}
                        width={600}
                        height={450}
                        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,11,8,0)_30%,rgba(15,11,8,0.03)_100%)] pointer-events-none" />
                      
                      {/* Category tag */}
                      <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-stone-950/75 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                        {product.category} solutions
                      </div>
                    </div>

                    {/* Text area */}
                    <div className="p-6">
                      <div className="text-[10px] uppercase font-bold text-primary tracking-[0.22em] mb-2">
                        {product.usp}
                      </div>
                      <h3 className="font-display text-2xl text-stone-950">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Button Area */}
                  <div className="p-6 pt-0 border-t border-black/5 mt-4 flex items-center justify-between">
                    <Link
                      to={`/products/${product.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-stone-950 hover:bg-primary hover:text-stone-950 text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-[0.98]"
                    >
                      <Eye className="size-3.5" /> View Specifications
                    </Link>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest flex items-center gap-1">
                      Specs <Settings className="size-3.5 animate-spin-slow" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>



        {/* Category Section */}
        <section className="py-20 bg-[#faf6ed] border-t border-black/5">
          <div className="container">
            <div className="max-w-3xl mb-12">
              <div className="industrial-badge mb-4">By Workpiece</div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-950 tracking-tight">
                Polishing Machines by Category
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 font-medium leading-relaxed">
                Whether you need an SS polishing machine for tanks or a steel polishing machine for flat plates, our surface finishing machines are grouped by workpiece shape. Pick the category that matches your part to see every model, size range and finish option.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORY_CARDS.map((cat) => (
                <div
                  key={cat.title}
                  className="bg-white rounded-3xl border border-black/5 p-6 shadow-soft flex flex-col justify-between hover-lift"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-stone-950">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-black/5">
                    <Link
                      to={cat.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-stone-950 transition-colors"
                    >
                      {cat.linkText} <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="py-20 bg-white border-t border-black/5">
          <div className="container">
            <div className="max-w-3xl mb-10">
              <div className="industrial-badge mb-4">Quick Selection Guide</div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-950 tracking-tight">
                Which Polishing Machine Do You Need? Quick Selection Guide
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 font-medium leading-relaxed">
                Use this table to match your workpiece to the right type of industrial polishing machine.
              </p>
            </div>

            <div className="border border-black/10 rounded-2xl overflow-x-auto shadow-soft bg-white">
              <table className="w-full min-w-[720px] text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-stone-950 text-white text-xs uppercase tracking-wider font-bold">
                    <th className="p-4">Machine Category</th>
                    <th className="p-4">Best Suited Workpiece</th>
                    <th className="p-4">Surface Finishes</th>
                    <th className="p-4">Target Industries</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.category}
                      className="border-b border-black/5 last:border-b-0 hover:bg-[#faf6ed]/60 transition-colors"
                    >
                      <td className="p-4 font-bold text-stone-950">{row.category}</td>
                      <td className="p-4 text-stone-700">{row.workpiece}</td>
                      <td className="p-4 text-stone-700">{row.finishes}</td>
                      <td className="p-4 text-stone-700">{row.industries}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-[#faf6ed] border-t border-black/5">
          <div className="container">
            <div className="max-w-3xl mb-12">
              <div className="industrial-badge mb-4">Why Choose Us</div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-950 tracking-tight">
                Why Choose M.B. Finishing Technologies
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 font-medium leading-relaxed">
                Among polishing machine manufacturers in India, buyers choose us for four practical reasons:
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl border border-black/5 p-6 shadow-soft"
                >
                  <CheckCircle2 className="size-6 text-primary mb-4" />
                  <h3 className="font-display text-lg font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white border-t border-black/5">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <div className="industrial-badge mx-auto mb-4">Questions & Answers</div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-950 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {PRODUCTS_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-black/10 bg-[#faf6ed]/50 p-6"
                >
                  <h3 className="font-display text-lg font-bold text-stone-950 flex items-start gap-2.5">
                    <HelpCircle className="size-5 text-primary shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-stone-700 leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Inquiries */}
        <div id="inquiry-form">
          <Contact />
        </div>
      </SiteLayout>
    </>
  );
};

export default ProductsPage;
