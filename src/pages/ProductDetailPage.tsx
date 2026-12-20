import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Contact } from "@/components/site/Contact";
import { 
  ArrowLeft, 
  BadgeCheck, 
  Settings, 
  ShoppingBag, 
  ArrowUpRight, 
  ChevronRight, 
  Home,
  CheckCircle2,
  HelpCircle
} from "lucide-react";
import { products } from "@/data/siteContent";
import { PRODUCT_RICH_CONTENT } from "@/data/productRichContent";

const CATEGORY_MAP: Record<string, string> = {
  tank: "Tank Polishing Solutions",
  sheet: "Sheet Polishing Solutions",
  utensil: "Utensil Polishing Solutions",
  pipe: "Pipe Polishing Solutions",
  custom: "Customised Solutions"
};

const ProductDetailPage = () => {
  const { productId } = useParams();
  const product = products.find((p) => p.id === productId);

  // Fallback if product does not exist
  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const rich = PRODUCT_RICH_CONTENT[product.id];
  const categoryLabel = rich ? "Sheet Polishing Machines" : (CATEGORY_MAP[product.category] || "Solutions");

  // Get up to 3 related products in the same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Dynamic Structured Data (JSON-LD) for SEO
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "model": product.id.toUpperCase(),
    "image": `https://www.mbfinishtech.com${product.image}`,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "M.B. Finishing Technologies"
    },
    "category": categoryLabel,
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "price": "Contact for pricing",
      "url": `https://www.mbfinishtech.com/products/${product.id}`,
      "seller": {
        "@type": "Organization",
        "name": "M.B. Finishing Technologies"
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": categoryLabel,
        "item": `https://www.mbfinishtech.com/products/category/${product.category}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": product.name,
        "item": `https://www.mbfinishtech.com/products/${product.id}`
      }
    ]
  };

  const PRODUCT_SEO: Record<string, { title: string; keywords: string; description: string }> = {
    "tpm4500-sdx-automatic-tank-polishing-machine": {
      title: "TPM4500-SDX Automatic Tank & Dish End Polishing Machine",
      description: "Automate internal ID and external OD polishing on chemical reactors and large storage tanks with the TPM4500-SDX system. Built for heavy manufacturing plants.",
      keywords: "TPM4500-SDX, automatic tank polishing machine, heavy duty tank polishing machine, stainless steel tank polishing machine, internal tank polishing machine, external tank polishing machine, ID OD tank polishing machine, vessel polishing machine, chemical reactor polishing machine, storage tank polishing machine, tank buffing machine"
    },
    "tpm3000-sd-dished-end-polishing-machine": {
      title: "TPM3000-SD Dish End Polishing Machine | MB Finish Tech",
      description: "Polish torispherical, elliptical, and flat vessel heads with the TPM3000-SD automatic dishend buffing machine. Built in India for industrial fabricators.",
      keywords: "TPM3000-SD, tank head polishing machine, vessel head polishing machine, tank dish end polishing machine, torispherical dish end polishing machine, elliptical dish end polishing machine, flat dish end polishing machine, automatic dish end polishing machine, tank head buffing machine"
    },
    "tpm2500-sdx-tank-shell-polisher": {
      title: "TPM2500-SDX Automatic Tank Shell Polishing Machine | MB",
      description: "Achieve mirror finishes on medium stainless steel tank shells and chemical vessels with the TPM2500-SDX internal and external surface finishing polisher.",
      keywords: "TPM2500-SDX, medium tank polishing machine, stainless steel vessel polishing machine, chemical vessel polishing machine, automatic vessel polishing machine, internal tank polishing machine, external tank polishing machine, ID OD tank polishing machine"
    },
    "piop2000-automatic-duct-polisher": {
      title: "PIOP2000 Automatic Duct Polishing Machine | MB Finish Tech",
      description: "Polish stainless steel ducting, small vessels, and pharma equipment to mirror finishes. Source the PIOP2000 automatic duct polisher built for factory lines.",
      keywords: "PIOP2000, duct polishing machine manufacturer, small tank polishing machine, small vessel polishing machine, internal duct polishing machine, external duct polishing machine, stainless steel duct polishing machine, pharma equipment polishing machine, dairy equipment polishing machine, beverage equipment polishing machine, mirror finish polishing machine"
    },
    "cg150b-single-head-round-pipe-polishing-machine": {
      title: "CG150B Centerless Round Pipe Polishing Machine | MB Tech",
      description: "Finish round tubes continuously with the CG150B single-head centerless pipe polishing machine. Achieve uniform mirror finishes across stainless steel lines.",
      keywords: "CG150B, centerless pipe polishing machine, centreless pipe polishing machine, round tube polishing machine, round pipe polishing machine, tube polishing machine, stainless steel pipe polishing machine, automatic pipe polishing machine, continuous pipe polishing machine, OD pipe polishing machine, mirror finish pipe polishing machine"
    },
    "cg150w-double-head-pipe-polisher": {
      title: "CG150W-2H Dual Head Centerless Pipe Polishing Machine",
      description: "Cut cycle times with two-stage grinding and polishing on stainless steel tubes. Equip your workshop with the CG150W-2H dual-head centerless machine today.",
      keywords: "CG150W, dual head pipe polishing machine, double head pipe polishing machine, centerless tube polishing machine, automatic tube polishing machine, stainless steel tube polishing machine, pipe grinding and polishing machine, two-stage pipe polishing machine, mirror finish tube polishing machine"
    },
    "sp1500b-heavy-duty-sheet-polisher": {
      title: "SP1500B Heavy Duty Stainless Steel Sheet Polishing Machine",
      description: "Produce No.4 satin and hairline finishes on wide stainless steel and aluminium plates with the heavy-duty SP1500B sheet polishing system made in India.",
      keywords: "SP1500B, SS sheet polishing machine, automatic sheet polishing machine, wide belt sheet polishing machine, industrial sheet polishing machine, stainless steel sheet finishing machine, aluminium sheet polishing machine, brass sheet polishing machine, copper sheet polishing machine, No.4 satin finish machine, hairline finish machine"
    },
    "sp1200b-automatic-sheet-buffing-machine": {
      title: "SP1200 Heavy Duty Sheet Buffing Machine | MB Finish Tech",
      description: "Deliver uniform surface finishes across wide stainless steel and aluminium plates. Equip your sheet metal production facility with the SP1200 buffing system.",
      keywords: "SP1200B, heavy duty sheet polishing machine, industrial sheet polishing machine, stainless steel sheet polishing machine, automatic sheet polishing machine, wide belt polishing machine, metal sheet finishing machine, SS sheet buffing machine, aluminium sheet finishing machine"
    },
    "sp600b-compact-sheet-polisher": {
      title: "SP600B Compact Sheet Polishing Machine – Dust-Free, 600mm",
      description: "SP600B compact, fully enclosed sheet polishing machine for SS & alloy sheets up to 600 mm. Dust-free wet grinding, 7.5 kW, 2–6 heads. Made in India.",
      keywords: "SP600B, compact sheet polishing machine, wet polishing machine for stainless steel, enclosed sheet polishing machine, dust free polishing machine"
    },
    "manual-belt-trolley-polishing-machine": {
      title: "TBP300-2H Trolley Type Manual Belt Polishing Machine",
      description: "TBP300-2H double head trolley belt polishing machine for MS & SS flat plates, sheets and aluminium sections. 8.5 kW, pneumatic belt pressure. Made in Pune.",
      keywords: "TBP300-2H, trolley polishing machine, trolley type polishing machine, flat plate polishing machine, flat sheet polishing machine, MS sheet polishing machine"
    },
    "sp300b-wet-sheet-polisher": {
      title: "SP300B Wet Sheet Polishing Machine | MB Finish Tech India",
      description: "Eliminate factory dust and heat warp with the SP300B enclosed wet sheet polishing machine. Engineered in India for high-precision stainless steel finishing.",
      keywords: "SP300B, wet grinding polishing machine, wet polishing machine for stainless steel, enclosed sheet polishing machine, dust free polishing machine, No.8 mirror finish machine"
    },
    "vb150-vacuum-bed-sheet-polisher": {
      title: "VB150 Vacuum Bed Automatic Sheet Polishing Machine | MB",
      description: "Secure thin metal plates firmly during high-speed finishing. The VB150 vacuum bed sheet polisher delivers uniform No.4 and hairline textures without slip.",
      keywords: "VB150, inline sheet polishing machine, multi-head polishing machine, stainless steel sheet polishing, metal sheet finishing machine, No.4 finish polishing, hairline polishing machine, mirror finish polishing machine, industrial sheet buffing machine"
    },
    "automatic-utensil-buffing-machine": {
      title: "UPM-120B Automatic Utensil Polishing Machine | MB Tech",
      description: "Automate mirror polishing on cookware, pots, and hollowware. The UPM-120B automatic utensil buffing machine eliminates manual finishing steps on your shop line.",
      keywords: "UPM-120B, stainless steel utensil polishing machine, cookware polishing machine, automatic cookware polishing machine, kitchenware polishing machine, utensil buffing machine, stainless steel pot polishing machine, stainless steel pan polishing machine, hollowware polishing machine, mirror polishing machine for utensils"
    }
  };

  const seo = rich
    ? {
        title: rich.metaTitle,
        description: rich.metaDescription,
        keywords: `${rich.h1}, ${categoryLabel}, M.B. Finishing Technologies`
      }
    : PRODUCT_SEO[product.id] || {
        title: `${product.name} | Sizing & Specifications | M.B. Finishing`,
        description: product.description,
        keywords: `${product.name}, ${categoryLabel}, M.B. Finishing Technologies`
      };

  const richGraphSchema = rich
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "@id": `https://www.mbfinishtech.com/products/${product.id}#breadcrumb`,
            "itemListElement": breadcrumbSchema.itemListElement
          },
          {
            "@type": "Product",
            "@id": `https://www.mbfinishtech.com/products/${product.id}#product`,
            "name": rich.h1,
            "model": rich.model,
            "sku": rich.model,
            "category": "Sheet Polishing Machine",
            "description": rich.metaDescription,
            "image": `https://www.mbfinishtech.com${product.image}`,
            "url": `https://www.mbfinishtech.com/products/${product.id}`,
            "brand": { "@type": "Brand", "name": "M.B. Finishing Technologies" },
            "manufacturer": {
              "@type": "Organization",
              "@id": "https://www.mbfinishtech.com/#organization",
              "name": "M.B. Finishing Technologies",
              "url": "https://www.mbfinishtech.com/"
            },
            "countryOfOrigin": "IN",
            ...(rich.weightKg ? { "weight": { "@type": "QuantitativeValue", "value": rich.weightKg, "unitCode": "KGM" } } : {}),
            ...(rich.additionalProperties.length > 0 ? { "additionalProperty": rich.additionalProperties } : {}),
            "isRelatedTo": rich.relatedCards.map((rc) => ({
              "@type": "Product",
              "name": rc.title,
              "url": `https://www.mbfinishtech.com/products/${rc.id}`
            }))
          },
          {
            "@type": "FAQPage",
            "@id": `https://www.mbfinishtech.com/products/${product.id}#faq`,
            "mainEntity": rich.faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
          },
          {
            "@type": "WebPage",
            "@id": `https://www.mbfinishtech.com/products/${product.id}`,
            "url": `https://www.mbfinishtech.com/products/${product.id}`,
            "name": rich.metaTitle,
            "description": rich.metaDescription,
            "inLanguage": "en-IN",
            "breadcrumb": { "@id": `https://www.mbfinishtech.com/products/${product.id}#breadcrumb` },
            "mainEntity": { "@id": `https://www.mbfinishtech.com/products/${product.id}#product` }
          }
        ]
      }
    : null;

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={`https://www.mbfinishtech.com/products/${product.id}`} />
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="M.B. Finishing Technologies" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={`https://www.mbfinishtech.com/products/${product.id}`} />
        <meta property="og:image" content={`https://www.mbfinishtech.com${product.image}`} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={`https://www.mbfinishtech.com${product.image}`} />

        {/* JSON-LD Schema */}
        {richGraphSchema ? (
          <script type="application/ld+json">
            {JSON.stringify(richGraphSchema)}
          </script>
        ) : (
          <>
            <script type="application/ld+json">
              {JSON.stringify(productSchema)}
            </script>
            <script type="application/ld+json">
              {JSON.stringify(breadcrumbSchema)}
            </script>
          </>
        )}
      </Helmet>

      <SiteLayout>
        {/* Breadcrumbs Navigation */}
        <div className="bg-[#faf6ed] pt-28 pb-4 md:pt-36">
          <div className="container">
            <nav className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-widest text-stone-500">
              <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <Home className="size-3" /> Home
              </Link>
              <ChevronRight className="size-3 text-stone-400" />
              <Link to="/products" className="hover:text-primary transition-colors">
                Products
              </Link>
              <ChevronRight className="size-3 text-stone-400" />
              <Link to={`/products/category/${product.category}`} className="hover:text-primary transition-colors">
                {categoryLabel}
              </Link>
              <ChevronRight className="size-3 text-stone-400" />
              <span className="text-stone-900 truncate max-w-[200px] md:max-w-none">
                {rich ? rich.h1 : product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Back link & main content grid */}
        <section className="pb-16 bg-[#faf6ed]">
          <div className="container">
            <div className="mb-8">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest text-stone-800 hover:bg-stone-50 transition-colors shadow-soft"
              >
                <ArrowLeft className="size-3.5" /> Back to Products
              </Link>
            </div>

            <div className="grid lg:grid-cols-[1fr_1fr] gap-8 md:gap-12 items-start">
              
              {/* Left Column - Visuals & Consumables */}
              <div className="space-y-6">
                <div className="rounded-[2rem] overflow-hidden aspect-[4/3] border border-black/5 shadow-soft bg-white p-6 md:p-10 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={rich ? rich.imageAlt : `${product.name} industrial surface polishing machine`}
                    width={800}
                    height={600}
                    className="w-full h-full object-contain"
                    decoding="async"
                  />
                </div>

                {/* Consumables Card */}
                <div className="rounded-[2rem] bg-white p-6 md:p-8 border border-black/5 shadow-soft">
                  <h4 className="font-heading text-xs tracking-widest uppercase font-bold text-stone-900 mb-4 flex items-center gap-2">
                    <ShoppingBag className="size-4 text-primary" /> {rich ? rich.consumablesHeading : "Recommended Consumables:"}
                  </h4>
                  <ul className="space-y-3 text-xs text-stone-600 font-semibold">
                    {(rich ? rich.consumables : product.consumables).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <BadgeCheck className="size-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-stone-800 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  {rich?.consumablesNote && (
                    <p className="mt-4 pt-3 border-t border-black/5 text-xs text-stone-500 italic">
                      {rich.consumablesNote}
                    </p>
                  )}
                </div>

                {/* Application Link Card */}
                <div className="rounded-[2rem] border border-black/5 p-6 md:p-8 bg-white shadow-soft flex justify-between items-center hover:border-primary/20 transition-colors">
                  <div>
                    <h5 className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">
                      See In Real Operation
                    </h5>
                    <h4 className="font-display text-lg text-stone-900 font-semibold mt-0.5">
                      Industry-wise Application
                    </h4>
                  </div>
                  <Link
                    to={`/application?sector=${product.applicationLink}`}
                    className="inline-flex size-11 rounded-full bg-stone-950 text-white hover:bg-primary hover:text-stone-950 items-center justify-center transition-colors shadow-md"
                  >
                    <ArrowUpRight className="size-4.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column - Spec table and details */}
              <div className="space-y-6 bg-white rounded-[2rem] border border-black/5 p-6 md:p-10 shadow-soft">
                <div>
                  <span className="text-[10px] uppercase font-bold text-primary tracking-[0.24em] block">
                    {rich ? rich.eyebrow : product.usp}
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-stone-900 uppercase font-black mt-2 leading-[1.1] break-words">
                    {rich ? rich.h1 : product.name}
                  </h1>
                  {rich?.subHeading && (
                    <p className="text-xs sm:text-sm text-stone-700 font-semibold mt-2">
                      {rich.subHeading}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed font-medium">
                    {rich ? rich.shortDescription : product.description}
                  </p>
                </div>

                {/* Technical Specifications Table */}
                <div className="pt-2">
                  <h2 className="font-heading text-xs tracking-widest uppercase font-bold text-stone-900 mb-4 flex items-center gap-2">
                    <Settings className="size-4 text-primary animate-spin-slow" /> {rich ? rich.specsHeading : "Technical Specifications:"}
                  </h2>
                  <div className="border border-black/5 rounded-2xl overflow-x-auto shadow-soft">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-stone-50 border-b border-black/5 font-bold text-stone-800 uppercase tracking-wider text-[9px]">
                          <th className="p-3.5 sm:p-4">{rich ? "Parameter" : "Parameter Name"}</th>
                          <th className="p-3.5 sm:p-4">{rich ? rich.model : "Specification Target"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rich
                          ? rich.specs.map((row) => (
                              <tr key={row.parameter} className="border-b border-black/5 last:border-b-0 hover:bg-[#faf6ed]/40 transition-colors">
                                <td className="p-3.5 sm:p-4 font-semibold text-stone-900 align-top">{row.parameter}</td>
                                <td className="p-3.5 sm:p-4 text-stone-700 font-medium align-top leading-relaxed">{row.value}</td>
                              </tr>
                            ))
                          : Object.entries(product.specs).map(([key, value]) => (
                              <tr key={key} className="border-b border-black/5 last:border-b-0 hover:bg-[#faf6ed]/40 transition-colors">
                                <td className="p-3.5 sm:p-4 font-semibold text-stone-900 align-top">{key}</td>
                                <td className="p-3.5 sm:p-4 text-stone-600 font-medium align-top leading-relaxed">{value}</td>
                              </tr>
                            ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#inquiry-form"
                    className="block w-full rounded-full bg-primary hover:bg-stone-950 hover:text-white text-stone-950 text-center font-heading text-[10px] font-bold uppercase tracking-widest py-4 transition-colors shadow-md active:scale-[0.99]"
                  >
                    Request Fast Machine Quote
                  </a>
                  {rich?.trustLine && (
                    <p className="mt-3 text-center text-[11px] font-semibold text-stone-500">
                      {rich.trustLine}
                    </p>
                  )}
                </div>
              </div>

            </div>

            {/* Rich SEO / GEO / AEO / E-E-A-T Sections */}
            {rich && (
              <div className="mt-16 space-y-12">
                {/* Quick Answer + Key Facts */}
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-8 shadow-soft">
                    <h2 className="font-display text-2xl font-black text-stone-950 tracking-tight">
                      {rich.quickAnswer.h2}
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-stone-700 leading-relaxed">
                      {rich.quickAnswer.text}
                    </p>
                  </div>

                  <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-8 shadow-soft">
                    <h2 className="font-display text-2xl font-black text-stone-950 tracking-tight">
                      {rich.keyFacts.h2}
                    </h2>
                    <ul className="mt-4 space-y-2.5 text-sm text-stone-700">
                      {rich.keyFacts.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="size-4 text-primary shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Key Features */}
                <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-10 shadow-soft">
                  <h2 className="font-display text-2xl md:text-3xl font-black text-stone-950 tracking-tight">
                    {rich.keyFeatures.h2}
                  </h2>
                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    {rich.keyFeatures.items.map((feat) => (
                      <div key={feat} className="rounded-2xl bg-[#faf6ed]/70 border border-black/5 p-4 flex items-start gap-3">
                        <BadgeCheck className="size-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-stone-800 leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* How It Works */}
                <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-10 shadow-soft">
                  <h2 className="font-display text-2xl md:text-3xl font-black text-stone-950 tracking-tight">
                    {rich.howItWorks.h2}
                  </h2>
                  <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {rich.howItWorks.steps.map((step, idx) => (
                      <div key={step} className="rounded-2xl bg-[#faf6ed]/70 border border-black/5 p-5">
                        <div className="inline-flex size-8 items-center justify-center rounded-full bg-stone-950 text-primary font-display font-black text-sm mb-3">
                          {idx + 1}
                        </div>
                        <p className="text-sm text-stone-800 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Finishes & Applications */}
                <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-10 shadow-soft">
                  <h2 className="font-display text-2xl md:text-3xl font-black text-stone-950 tracking-tight">
                    {rich.finishesAndIndustries.h2}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-stone-800 font-semibold">
                    Finishes: <span className="font-normal text-stone-700">{rich.finishesAndIndustries.finishes}</span>
                  </p>
                  <div className="mt-5 grid sm:grid-cols-2 gap-3">
                    {rich.finishesAndIndustries.industries.map((ind) => (
                      <div key={ind} className="flex items-start gap-2.5 text-sm text-stone-700">
                        <CheckCircle2 className="size-4 text-primary shrink-0 mt-1" />
                        <span>{ind}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comparison Table */}
                <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-10 shadow-soft">
                  <h2 className="font-display text-2xl md:text-3xl font-black text-stone-950 tracking-tight">
                    {rich.comparison.h2}
                  </h2>
                  <div className="mt-6 border border-black/10 rounded-2xl overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-stone-950 text-white text-xs uppercase tracking-wider font-bold">
                          {rich.comparison.headers.map((h) => (
                            <th key={h} className="p-3.5 sm:p-4">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rich.comparison.rows.map((row, ri) => {
                          const modelSlugMap: Record<string, string> = {
                            "SP1500B": "/products/sp1500b-heavy-duty-sheet-polisher",
                            "SP1200B": "/products/sp1200b-automatic-sheet-buffing-machine",
                            "SP600B": "/products/sp600b-compact-sheet-polisher",
                            "SP300B": "/products/sp300b-wet-sheet-polisher",
                            "TBP300-2H": "/products/manual-belt-trolley-polishing-machine"
                          };
                          const modelLink = modelSlugMap[row[0]];
                          return (
                            <tr key={ri} className="border-b border-black/5 last:border-b-0 hover:bg-[#faf6ed]/50">
                              {row.map((cell, ci) => (
                                <td key={ci} className={`p-3.5 sm:p-4 ${ci === 0 ? "font-bold text-stone-950" : "text-stone-700"}`}>
                                  {ci === 0 && modelLink ? (
                                    <Link to={modelLink} className="text-primary hover:underline">
                                      {cell}
                                    </Link>
                                  ) : (
                                    cell
                                  )}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  {rich.comparison.note && (
                    <p className="mt-4 text-sm font-medium text-stone-600 italic">
                      {rich.comparison.note}
                    </p>
                  )}
                </div>

                {/* Why M.B. */}
                <div className="rounded-[2rem] bg-stone-950 text-white p-6 md:p-10 shadow-soft">
                  <h2 className="font-display text-2xl md:text-3xl font-black text-white tracking-tight">
                    {rich.whyMb.h2}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
                    {rich.whyMb.text}
                  </p>
                  <div className="mt-6 grid sm:grid-cols-2 gap-3">
                    {rich.whyMb.bullets.map((b) => (
                      <div key={b} className="flex items-start gap-2.5 text-sm text-white/90">
                        <CheckCircle2 className="size-4 text-primary shrink-0 mt-1" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                <div className="rounded-[2rem] bg-white border border-black/5 p-6 md:p-10 shadow-soft">
                  <div className="industrial-badge mb-3">Questions & Answers</div>
                  <h2 className="font-display text-2xl md:text-3xl font-black text-stone-950 tracking-tight">
                    {rich.faqHeading}
                  </h2>
                  <div className="mt-6 space-y-4">
                    {rich.faqs.map((faq) => (
                      <div key={faq.question} className="rounded-2xl border border-black/10 bg-[#faf6ed]/50 p-5">
                        <h3 className="font-display text-base md:text-lg font-bold text-stone-950 flex items-start gap-2.5">
                          <HelpCircle className="size-5 text-primary shrink-0 mt-0.5" />
                          <span>{faq.question}</span>
                        </h3>
                        <p className="mt-2 text-sm text-stone-700 leading-relaxed pl-7">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Related Products Section */}
            {rich ? (
              <div className="mt-20 pt-16 border-t border-black/5">
                <h2 className="font-display text-2xl text-stone-900 uppercase font-black mb-8 text-center md:text-left">
                  {rich.relatedHeading}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rich.relatedCards.map((rc) => {
                    const matched = products.find((p) => p.id === rc.id);
                    return (
                      <article
                        key={rc.id}
                        className="group/item hover-lift overflow-hidden rounded-[2rem] border border-black/5 bg-white p-6 shadow-soft flex flex-col justify-between transition-all duration-300"
                      >
                        <div>
                          {matched && (
                            <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-black/5 shadow-soft bg-white p-4 mb-4 flex items-center justify-center">
                              <img
                                src={matched.image}
                                alt={`${rc.title} industrial polishing machine`}
                                width={500}
                                height={375}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}
                          <span className="text-[9px] uppercase font-bold text-primary tracking-[0.2em] block mb-1">
                            {rc.tagline}
                          </span>
                          <h3 className="font-display text-base font-bold text-stone-900 leading-snug group-hover/item:text-primary transition-colors">
                            <Link to={`/products/${rc.id}`}>
                              {rc.title}
                            </Link>
                          </h3>
                        </div>
                        <div className="pt-4 mt-4 border-t border-black/5">
                          <Link
                            to={`/products/${rc.id}`}
                            className="inline-flex w-full items-center justify-center rounded-full bg-stone-950 text-white hover:bg-primary hover:text-stone-950 py-2.5 text-[9px] font-bold uppercase tracking-widest transition-colors"
                          >
                            {rc.buttonText}
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : relatedProducts.length > 0 && (
              <div className="mt-20 pt-16 border-t border-black/5">
                <h3 className="font-display text-2xl text-stone-900 uppercase font-black mb-8 text-center md:text-left">
                  Related Machinery Solutions
                </h3>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedProducts.map((p) => (
                    <article 
                      key={p.id}
                      className="group/item hover-lift overflow-hidden rounded-[2rem] border border-black/5 bg-white p-6 shadow-soft flex flex-col justify-between transition-all duration-300"
                    >
                      <div>
                        <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-black/5 shadow-soft bg-white p-4 mb-4 flex items-center justify-center">
                          <img
                            src={p.image}
                            alt={`${p.name} industrial polishing machine`}
                            width={500}
                            height={375}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-[9px] uppercase font-bold text-primary tracking-[0.2em] block mb-1">
                          {p.usp}
                        </span>
                        <h4 className="font-display text-base font-bold text-stone-900 leading-snug group-hover/item:text-primary transition-colors">
                          <Link to={`/products/${p.id}`}>
                            {p.name}
                          </Link>
                        </h4>
                      </div>
                      <div className="pt-4 mt-4 border-t border-black/5">
                        <Link 
                          to={`/products/${p.id}`}
                          className="inline-flex w-full items-center justify-center rounded-full bg-stone-950 text-white hover:bg-primary hover:text-stone-950 py-2.5 text-[9px] font-bold uppercase tracking-widest transition-colors"
                        >
                          View Specifications
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>

        {/* Direct Product Inquiry Form */}
        <div id="inquiry-form" className="bg-white border-t border-black/5">
          <div className="container pt-16 -mb-12 text-center">
            <div className="industrial-badge mx-auto mb-4">Request Quotes</div>
            <h2 className="font-display text-4xl leading-none tracking-tight text-stone-950 uppercase font-black">
              {rich ? rich.quoteHeading : `Get Quotation for ${product.name}`}
            </h2>
            <p className="mt-4 text-sm text-stone-500 max-w-xl mx-auto font-medium">
              {rich ? rich.quoteSubtext : "Submit your production details and finish standard requirements below. Our technical sales engineers will send a custom proposal."}
            </p>
          </div>
          <Contact />
        </div>
      </SiteLayout>
    </>
  );
};

export default ProductDetailPage;
