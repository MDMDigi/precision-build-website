import React from "react";

// Import the 38 customer logo images (clean WebP/SVG filenames)
import acgLogo from "@/assets/clients/acg-logo.webp";
import alCanExportsLogo from "@/assets/clients/al-can-exports-logo.webp";
import bioaspireLogo from "@/assets/clients/bioaspire-logo.webp";
import cybernetikLogo from "@/assets/clients/cybernetik-logo.webp";
import diamDisplayLogo from "@/assets/clients/diam-display-logo.webp";
import difactoLogo from "@/assets/clients/difacto-logo.webp";
import gmmPfaudlerLogo from "@/assets/clients/gmm-pfaudler-logo.webp";
import gansonsLogo from "@/assets/clients/gansons-logo.webp";
import gopalanAerospaceLogo from "@/assets/clients/gopalan-aerospace-logo.webp";
import griffynLogo from "@/assets/clients/griffyn-logo.webp";
import gurukrupaBellowsLogo from "@/assets/clients/gurukrupa-bellows-logo.webp";
import indianOilLogo from "@/assets/clients/indian-oil-logo.webp";
import indoMimLogo from "@/assets/clients/indo-mim-logo.webp";
import jkIndustriesLogo from "@/assets/clients/jk-industries-logo.webp";
import kgnIndustriesLogo from "@/assets/clients/kgn-industries-logo.webp";
import kspgLogo from "@/assets/clients/kspg-logo.svg";
import ltLogo from "@/assets/clients/lt-logo.webp";
import metalFormsLogo from "@/assets/clients/metal-forms-logo.webp";
import newBioScientificLogo from "@/assets/clients/new-bio-scientific-logo.webp";
import nutechLogo from "@/assets/clients/nutech-logo.webp";
import primesolLogo from "@/assets/clients/primesol-logo.webp";
import reliableLogo from "@/assets/clients/reliable-logo.webp";
import s2EnggLogo from "@/assets/clients/s2-engg-logo.webp";
import skPharmaLogo from "@/assets/clients/sk-pharma-logo.webp";
import scutesIndiaLogo from "@/assets/clients/scutes-india-logo.webp";
import standardGlassLogo from "@/assets/clients/standard-glass-logo.webp";
import sudhirAutoLogo from "@/assets/clients/sudhir-auto-logo.webp";
import suryaLogo from "@/assets/clients/surya-logo.webp";
import vulkanLogo from "@/assets/clients/vulkan-logo.webp";
import watermassLogo from "@/assets/clients/watermass-logo.webp";
import cnWaterLogo from "@/assets/clients/cn-water-logo.webp";
import eliteScreensLogo from "@/assets/clients/elite-screens-logo.webp";
import essemIndustriesLogo from "@/assets/clients/essem-industries-logo.webp";
import fermexSolutionsLogo from "@/assets/clients/fermex-solutions-logo.webp";
import magtechLogo from "@/assets/clients/magtech-logo.webp";
import mapsonsProcessEquipmentLogo from "@/assets/clients/mapsons-process-equipment-logo.webp";
import quadraLogo from "@/assets/clients/quadra-logo.webp";
import saanEngineersLogo from "@/assets/clients/saan-engineers-logo.webp";

// Row 1 Logos (19 items) - Scrolling Right-to-Left
const ROW1_LOGOS = [
  { name: "ACG", src: acgLogo, alt: "ACG logo, client of M.B. Finishing Technologies" },
  { name: "Al-Can Exports", src: alCanExportsLogo, alt: "Al-Can Exports logo, polishing machine client" },
  { name: "BioAspire", src: bioaspireLogo, alt: "BioAspire logo, polishing machine client" },
  { name: "Cybernetik", src: cybernetikLogo, alt: "Cybernetik logo, client of M.B. Finishing Technologies" },
  { name: "Diam Display", src: diamDisplayLogo, alt: "Diam Display logo, polishing machine client" },
  { name: "Difacto", src: difactoLogo, alt: "Difacto logo, polishing machine client" },
  { name: "GMM Pfaudler", src: gmmPfaudlerLogo, alt: "GMM Pfaudler logo, polishing machine client" },
  { name: "Gansons", src: gansonsLogo, alt: "Gansons logo, polishing machine client" },
  { name: "Gopalan Aerospace", src: gopalanAerospaceLogo, alt: "Gopalan Aerospace logo, polishing machine client" },
  { name: "Griffyn", src: griffynLogo, alt: "Griffyn logo, polishing machine client" },
  { name: "Gurukrupa Bellows", src: gurukrupaBellowsLogo, alt: "Gurukrupa Bellows logo, polishing machine client" },
  { name: "Indian Oil", src: indianOilLogo, alt: "Indian Oil logo, polishing machine client" },
  { name: "Indo MIM", src: indoMimLogo, alt: "Indo MIM logo, polishing machine client" },
  { name: "J.K. Industries", src: jkIndustriesLogo, alt: "J.K. Industries logo, polishing machine client" },
  { name: "KGN Industries", src: kgnIndustriesLogo, alt: "KGN Industries logo, polishing machine client" },
  { name: "KSPG", src: kspgLogo, alt: "KSPG logo, polishing machine client" },
  { name: "L&T", src: ltLogo, alt: "L&T logo, polishing machine client" },
  { name: "Metal Forms", src: metalFormsLogo, alt: "Metal Forms logo, polishing machine client" },
  { name: "New Bio Scientific", src: newBioScientificLogo, alt: "New Bio Scientific logo, polishing machine client" },
];

// Row 2 Logos (19 items) - Scrolling Left-to-Right
const ROW2_LOGOS = [
  { name: "Nutech", src: nutechLogo, alt: "Nutech logo, polishing machine client" },
  { name: "Primesol", src: primesolLogo, alt: "Primesol logo, polishing machine client" },
  { name: "Reliable", src: reliableLogo, alt: "Reliable logo, client of M.B. Finishing Technologies" },
  { name: "S2 Engg", src: s2EnggLogo, alt: "S2 Engg logo, polishing machine client" },
  { name: "SK Pharma", src: skPharmaLogo, alt: "SK Pharma logo, polishing machine client" },
  { name: "Scutes India", src: scutesIndiaLogo, alt: "Scutes India logo, polishing machine client" },
  { name: "Standard Glass", src: standardGlassLogo, alt: "Standard Glass logo, polishing machine client" },
  { name: "Sudhir Auto", src: sudhirAutoLogo, alt: "Sudhir Auto logo, polishing machine client" },
  { name: "Surya", src: suryaLogo, alt: "Surya logo, polishing machine client" },
  { name: "Vulkan", src: vulkanLogo, alt: "Vulkan logo, polishing machine client" },
  { name: "Watermass", src: watermassLogo, alt: "Watermass logo, polishing machine client" },
  { name: "CN Water", src: cnWaterLogo, alt: "CN Water logo, polishing machine client" },
  { name: "Elite Screens", src: eliteScreensLogo, alt: "Elite Screens logo, polishing machine client" },
  { name: "Essem Industries", src: essemIndustriesLogo, alt: "Essem Industries logo, polishing machine client" },
  { name: "Fermex Solutions", src: fermexSolutionsLogo, alt: "Fermex Solutions logo, polishing machine client" },
  { name: "Magtech", src: magtechLogo, alt: "Magtech logo, polishing machine client" },
  { name: "Mapsons Process Equipment", src: mapsonsProcessEquipmentLogo, alt: "Mapsons Process Equipment logo, polishing machine client" },
  { name: "Quadra", src: quadraLogo, alt: "Quadra logo, polishing machine client" },
  { name: "Saan Engineers", src: saanEngineersLogo, alt: "Saan Engineers logo, polishing machine client" },
];

export const CustomerSlider = () => {
  const duplicatedRow1 = [...ROW1_LOGOS, ...ROW1_LOGOS];
  const duplicatedRow2 = [...ROW2_LOGOS, ...ROW2_LOGOS];

  return (
    <section className="section-shell bg-white py-20 border-t border-black/5">
      <div className="container">
        {/* Section Title */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-display text-3xl md:text-4xl uppercase font-black text-stone-950 tracking-tight">
            Our Valued Clients
          </h2>
          <p className="mt-4 text-sm sm:text-base text-stone-600 font-medium">
            A few of the MB Finish Tech clients who run our polishing and buffing machines in their plants.
          </p>
          <div className="gold-line mt-4 mx-auto w-24" />
        </div>

        {/* Logo Marquee Container */}
        <div className="relative overflow-hidden w-full bg-stone-50/50 py-12 rounded-[2.5rem] border border-black/5 flex flex-col gap-8">
          {/* Gradient masks for smooth fading edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-stone-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-stone-50 to-transparent z-10 pointer-events-none" />

          {/* Row 1: Scrolling Right to Left */}
          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee flex items-center gap-12 md:gap-16">
              {duplicatedRow1.map((item, idx) => (
                <div
                  key={`row1-${item.name}-${idx}`}
                  className="flex h-28 w-60 items-center justify-center shrink-0 px-6 py-3 bg-white rounded-2xl border border-black/[0.03] shadow-sm hover:scale-105 hover:border-amber-500/30 hover:shadow-md transition-all duration-300 pointer-events-auto"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    title={item.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Scrolling Left to Right */}
          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee-reverse flex items-center gap-12 md:gap-16">
              {duplicatedRow2.map((item, idx) => (
                <div
                  key={`row2-${item.name}-${idx}`}
                  className="flex h-28 w-60 items-center justify-center shrink-0 px-6 py-3 bg-white rounded-2xl border border-black/[0.03] shadow-sm hover:scale-105 hover:border-amber-500/30 hover:shadow-md transition-all duration-300 pointer-events-auto"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    title={item.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
