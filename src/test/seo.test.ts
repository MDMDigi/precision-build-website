import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

// Table of 42 URLs and expected metadata
export const SEO_EXPECTATIONS = [
  {
    "url": "https://www.mbfinishtech.com/",
    "title": "Metal Polishing & Buffing Machines India | MB Finish Tech",
    "description": "Source heavy-duty metal polishing and buffing machines engineered in India. Automate your plant finishing lines with custom systems from MB Finishing today."
  },
  {
    "url": "https://www.mbfinishtech.com/about",
    "title": "Industrial Polishing Machine Manufacturer Pune Maharashtra",
    "description": "Partner with an ISO 9001:2015 certified metal finishing and buffing machine manufacturer in Pune, India, engineering custom surface systems for your shop line."
  },
  {
    "url": "https://www.mbfinishtech.com/products",
    "title": "Stainless Steel Polishing Machines | MB Finishing",
    "description": "Automatic stainless steel polishing machines for tanks, dish ends, pipes, sheets and utensils. No.4, hairline and mirror finishes, made in Pune, India."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/tank",
    "title": "Stainless Steel Tank & Dish End Polishing Machine India",
    "description": "Finish chemical and pharmaceutical stainless steel storage vessels to mirror standards. Source automatic tank buffing machines engineered for your factory line."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/dishend",
    "title": "Automatic Dish End & Tank Head Polishing Machine India",
    "description": "Polish torispherical, elliptical, and flat dishends uniformly. Source heavy-duty tank head buffing machinery engineered in India by MB Finishing Technologies."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/centerless",
    "title": "Centerless Tube & Pipe Polishing Machines | MB Finish Tech",
    "description": "Finish round tubes and cylindrical rods with continuous centerless polishing machinery built in India. Boost throughput across your automated production line."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/sheet",
    "title": "Automatic Stainless Steel Sheet Polishing Machines India",
    "description": "Deliver consistent No.4, hairline, and mirror finishes on stainless steel, brass, and aluminium plates with wide belt sheet buffing systems made in India."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/utensil",
    "title": "Automatic SS Utensil Polishing Machines | MB Finish Tech",
    "description": "Scale your cookware output with automatic kitchenware, pot, and pan polishing systems made in India. Cut manual buffing bottlenecks across your factory floor."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/pipe",
    "title": "Stainless Steel Pipe & Tube Polishing Machines | MB Tech",
    "description": "Deliver high-precision mirror finishes on stainless steel round tubes and industrial pipes. Source automatic pipe buffing machinery made in India for your plant."
  },
  {
    "url": "https://www.mbfinishtech.com/products/category/custom",
    "title": "Special Purpose Metal Polishing Machines | MB Finish Tech",
    "description": "Cut finishing bottlenecks on irregular parts with special purpose polishing and buffing machines engineered in India to match your plant build"
  },
  {
    "url": "https://www.mbfinishtech.com/catalogue",
    "title": "Industrial Polishing Machine Catalogue PDF | MB Finish Tech",
    "description": "Download our technical metal polishing machine catalogue PDF. Review engineering specs for automatic tube, sheet, and dishend buffing systems built in India."
  },
  {
    "url": "https://www.mbfinishtech.com/clients",
    "title": "MB Finish Tech Clients | Trusted Polishing Machines",
    "description": "See the manufacturers who trust MB Finish Tech for tank, pipe, sheet and utensil polishing machines. 35+ years, 200+ projects and ISO 9001:2015 quality."
  },
  {
    "url": "https://www.mbfinishtech.com/application",
    "title": "Industrial Surface Finishing Applications | MB Finish Tech",
    "description": "Deliver precision surface finishes across pharma vessels, dairy tanks, and automotive parts with automated polishing machinery engineered for your plant line."
  },
  {
    "url": "https://www.mbfinishtech.com/services",
    "title": "Industrial Polishing Machine Maintenance and Spare Parts",
    "description": "Keep your production running with on-site polishing machine maintenance, precision commissioning, and genuine spare parts across industrial plants in India."
  },
  {
    "url": "https://www.mbfinishtech.com/contact",
    "title": "Polishing Machine Manufacturer Pune | Contact MB Tech India",
    "description": "Connect with an industrial polishing machine manufacturer in Bhosari MIDC, Pune. Talk to our machinery team to discuss custom surface finishing build quotes."
  },
  {
    "url": "https://www.mbfinishtech.com/finishes",
    "title": "Ra Surface Roughness Values Explained | MB Finishing Tech",
    "description": "Achieve precise Ra 0.40 \u00b5m pharma sanitary standards, No.4 satin, and No.8 mirror polishes on stainless steel using automated machinery built for your plant."
  },
  {
    "url": "https://www.mbfinishtech.com/career",
    "title": "SPM Machine Manufacturing Jobs in Pune | MB Finish Tech",
    "description": "Grow your engineering career in Bhosari MIDC, Pune. We hire machine design engineers, assembly technicians, and fabrication specialists for industrial SPM lines."
  },
  {
    "url": "https://www.mbfinishtech.com/gallery",
    "title": "Industrial Polishing Machine Working Videos | MB Finish",
    "description": "Watch automatic tank, sheet, and centerless pipe buffing machines operate on factory floors. See actual surface finishing results on industrial metal parts."
  },
  {
    "url": "https://www.mbfinishtech.com/products/tpm4500-sdx-automatic-tank-polishing-machine",
    "title": "TPM4500-SDX Automatic Tank & Dish End Polishing Machine",
    "description": "Automate internal ID and external OD polishing on chemical reactors and large storage tanks with the TPM4500-SDX system. Built for heavy manufacturing plants."
  },
  {
    "url": "https://www.mbfinishtech.com/products/tpm3000-sd-dished-end-polishing-machine",
    "title": "TPM3000-SD Dish End Polishing Machine | MB Finish Tech",
    "description": "Polish torispherical, elliptical, and flat vessel heads with the TPM3000-SD automatic dishend buffing machine. Built in India for industrial fabricators."
  },
  {
    "url": "https://www.mbfinishtech.com/products/tpm2500-sdx-tank-shell-polisher",
    "title": "TPM2500-SDX Automatic Tank Shell Polishing Machine | MB",
    "description": "Achieve mirror finishes on medium stainless steel tank shells and chemical vessels with the TPM2500-SDX internal and external surface finishing polisher."
  },
  {
    "url": "https://www.mbfinishtech.com/products/piop2000-automatic-duct-polisher",
    "title": "PIOP2000 Automatic Duct Polishing Machine | MB Finish Tech",
    "description": "Polish stainless steel ducting, small vessels, and pharma equipment to mirror finishes. Source the PIOP2000 automatic duct polisher built for factory lines."
  },
  {
    "url": "https://www.mbfinishtech.com/products/cg150b-single-head-round-pipe-polishing-machine",
    "title": "CG150B Centerless Round Pipe Polishing Machine | MB Tech",
    "description": "Finish round tubes continuously with the CG150B single-head centerless pipe polishing machine. Achieve uniform mirror finishes across stainless steel lines."
  },
  {
    "url": "https://www.mbfinishtech.com/products/cg150w-double-head-pipe-polisher",
    "title": "CG150W-2H Dual Head Centerless Pipe Polishing Machine",
    "description": "Cut cycle times with two-stage grinding and polishing on stainless steel tubes. Equip your workshop with the CG150W-2H dual-head centerless machine today."
  },
  {
    "url": "https://www.mbfinishtech.com/products/sp1500b-heavy-duty-sheet-polisher",
    "title": "SP1500B Heavy Duty Stainless Steel Sheet Polishing Machine",
    "description": "SP1500B heavy duty sheet polishing machine for No.4 satin & hairline finish on SS sheets up to 1550 mm wide. 25 kW, 2–6 heads. Made in Pune. Get a quote."
  },
  {
    "url": "https://www.mbfinishtech.com/products/sp1200b-automatic-sheet-buffing-machine",
    "title": "SP1200B Automatic Sheet Buffing Machine for SS & Aluminium",
    "description": "SP1200B automatic buffing machine for SS & aluminium sheets up to 1250 mm wide. 15 kW, 2–6 heads, VFD feed, Ra ≤ 0.4 µm. Made in Pune by MB Finish Tech."
  },
  {
    "url": "https://www.mbfinishtech.com/products/sp600b-compact-sheet-polisher",
    "title": "SP600B Compact Sheet Polishing Machine – Dust-Free, 600mm",
    "description": "SP600B compact, fully enclosed sheet polishing machine for SS & alloy sheets up to 600 mm. Dust-free wet grinding, 7.5 kW, 2–6 heads. Made in India."
  },
  {
    "url": "https://www.mbfinishtech.com/products/manual-belt-trolley-polishing-machine",
    "title": "TBP300-2H Trolley Type Manual Belt Polishing Machine",
    "description": "TBP300-2H double head trolley belt polishing machine for MS & SS flat plates, sheets and aluminium sections. 8.5 kW, pneumatic belt pressure. Made in Pune."
  },
  {
    "url": "https://www.mbfinishtech.com/products/sp300b-wet-sheet-polisher",
    "title": "SP300B Wet Sheet Polishing Machine | MB Finish Tech India",
    "description": "Eliminate factory dust and heat warp with the SP300B enclosed wet sheet polishing machine. Engineered in India for high-precision stainless steel finishing."
  },
  {
    "url": "https://www.mbfinishtech.com/products/vb150-vacuum-bed-sheet-polisher",
    "title": "VB150 Vacuum Bed Automatic Sheet Polishing Machine | MB",
    "description": "Secure thin metal plates firmly during high-speed finishing. The VB150 vacuum bed sheet polisher delivers uniform No.4 and hairline textures without slip."
  },
  {
    "url": "https://www.mbfinishtech.com/products/automatic-utensil-buffing-machine",
    "title": "UPM-120B Automatic Utensil Polishing Machine | MB Tech",
    "description": "Automate mirror polishing on cookware, pots, and hollowware. The UPM-120B automatic utensil buffing machine eliminates manual finishing steps on your shop line."
  },
  {
    "url": "https://www.mbfinishtech.com/blog",
    "title": "Industrial Metal Finishing Blog | MB Finishing Technologies",
    "description": "Read practical engineering guides on industrial polishing techniques, buffing wheel setups, and surface roughness control for heavy manufacturing production lines."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/how-to-achieve-mirror-polish-on-vessels-and-tanks",
    "title": "How to Achieve Mirror Polish on Metal Vessels & Tanks | MB",
    "description": "Master step-by-step techniques to achieve sanitary Ra mirror finishes on stainless steel vessels and storage tanks using automated buffing setups on your line."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/manual-vs-automated-sheet-polishing-conveyor-machines",
    "title": "Manual vs Automated Sheet Polishing Conveyor Machines | MB",
    "description": "Compare cycle speed, labour costs, and finish quality between manual buffing and automated conveyor sheet polishing machines for your industrial workshop."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/what-is-a-tank-polishing-machine-and-how-does-it-work",
    "title": "What Is a Tank Polishing Machine & How It Works",
    "description": "A tank polishing machine automates surface finishing on tanks and vessels. Know how it works, its components, and why industries rely on it daily."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/how-to-choose-the-right-tank-polishing-machine-for-stainless-steel-tanks",
    "title": "How to Choose the Right Tank Polishing Machine",
    "description": "Choosing the right tank polishing machine for stainless steel tanks depends on size, finish grade, and volume. This guide covers every factor you need."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/tank-polishing-vs-manual-polishing",
    "title": "Tank Polishing vs Manual Polishing: Key Differences",
    "description": "Tank polishing vs manual polishing compared on finish quality, speed, cost, and safety. See which method fits your stainless steel production needs."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/what-is-dish-end-polishing",
    "title": "What Is Dish End Polishing? Process & Machines",
    "description": "Dish end polishing removes surface defects from curved tank caps using abrasive and buffing stages. Know the process, machine types, and applications."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/torispherical-vs-elliptical-dish-end-polishing",
    "title": "Torispherical vs Elliptical Dish End Polishing Guide",
    "description": "Compare torispherical and elliptical dish end polishing methods, surface finishes, machine setup, and industry applications for pressure vessels."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/how-to-achieve-mirror-finish-on-stainless-steel-tanks",
    "title": "How to Achieve Mirror Finish on Stainless Steel Tanks",
    "description": "Step-by-step guide to achieving a mirror finish on stainless steel tanks, including abrasive stages, equipment choice, and quality checks."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/what-is-a-centerless-pipe-polishing-machine",
    "title": "What Is a Centerless Pipe Polishing Machine? Full Guide",
    "description": "Understand centerless pipe polishing machines, their working principle, advantages, applications, and how they achieve consistent surface finishes."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/centerless-vs-conventional-pipe-polishing-machines",
    "title": "Centerless vs Conventional Pipe Polishing Machines",
    "description": "Compare centerless and conventional pipe polishing machines on throughput, cost, finish quality, and application fit to choose the right system."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/surface-roughness-ra-grit-stainless-steel-finishes",
    "title": "Surface Roughness Ra Explained: Grit & SS Finish Chart",
    "description": "What surface roughness Ra means, how grit numbers map to No. 4, hairline and mirror finishes, and which Ra values food and pharma equipment need."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/electropolishing-vs-mechanical-polishing",
    "title": "Electropolishing vs Mechanical Polishing for SS Equipment",
    "description": "Electropolishing vs mechanical polishing compared: how each works, what each removes, ASME BPE needs and which suits your stainless steel equipment."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/pharma-dairy-tank-finishing-standards",
    "title": "Pharma & Dairy Tank Finishing: 3-A and ASME BPE Guide",
    "description": "Ra limits under 3-A, EHEDG and ASME BPE for pharma and dairy tanks, where tanks fail inspection, a finishing workflow and what a polishing machine needs."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/polishing-machine-roi-automation-payback",
    "title": "Automatic Polishing Machine Payback: Worked Example",
    "description": "Work out the payback of an automatic polishing machine with a simple formula, a worked example and an ROI worksheet built from your own shop numbers."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/failed-ra-inspection-stainless-steel-polishing-causes",
    "title": "Failed Ra Inspection? 9 Causes of High Roughness on SS",
    "description": "Why stainless steel parts fail an Ra inspection: skipped grits, worn belts, uneven pressure, welds and measurement errors, with a troubleshooting routine."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/electropolishing-stainless-steel-process-defects-checklist",
    "title": "Electropolishing Stainless Steel: Steps, Defects, Checklist",
    "description": "How electropolishing stainless steel works, what causes frosting, gas streaks, pits and burns, and 12 questions to ask your electropolishing vendor."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/repolishing-dairy-pharma-tanks-refinishing",
    "title": "Re-Polishing Dairy & Pharma Tanks: When and How to Refinish",
    "description": "Signs a dairy or pharma tank needs re-polishing, how to handle rouge and pitting, options from repassivation to full re-polish, and how to requalify it."
  },
  {
    "url": "https://www.mbfinishtech.com/blog/manual-to-automatic-polishing-rollout-plan",
    "title": "Manual to Automatic Polishing: A 90-Day Rollout Plan",
    "description": "A practical 90-day plan to move from manual to automatic polishing: site prep, commissioning, recipes, operator training, ramp-up and the KPIs to track."
  }
];

describe("SEO Expectations Verification", () => {
  it("should have exactly 50 target URLs", () => {
    expect(SEO_EXPECTATIONS.length).toBe(50);
  });

  it("should find every expected title and meta description present in codebase files", () => {
    const srcDir = path.resolve(__dirname, "..");
    const allFiles: string[] = [];

    function walkDir(dir: string) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory() && entry.name !== "test") {
          walkDir(fullPath);
        } else if (entry.isFile() && (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts"))) {
          allFiles.push(fullPath);
        }
      }
    }

    walkDir(srcDir);
    const combinedCode = allFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");

    for (const item of SEO_EXPECTATIONS) {
      expect(
        combinedCode.includes(item.title),
        `Expected title not found in codebase: "${item.title}" for URL ${item.url}`
      ).toBe(true);

      expect(
        combinedCode.includes(item.description),
        `Expected description not found in codebase: "${item.description}" for URL ${item.url}`
      ).toBe(true);
    }
  });
});
