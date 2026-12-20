import manualBeltPolisher from "@/assets/manual-belt-polisher.jpg";
import cg150DoubleHead from "@/assets/cg150-double-head.jpg";
import dishEndPolisher from "@/assets/dish-end-polisher.jpg";
import sp600wWetPolisher from "@/assets/sp600w-wet-polisher.png";
import sp1200bSheetPolisher from "@/assets/sp1200b-sheet-polisher.jpg";
import tpm2500TankPolisher from "@/assets/tpm2500-tank-polisher.png";
import tpm4500TankPolisher from "@/assets/tpm4500-tank-polisher.png";
import flatbarConveyorPolisher from "@/assets/flatbar-conveyor-polisher.png";
import flatbarConveyorPolisherComparison from "@/assets/flatbar-conveyor-polisher-comparison.jpg";
import walkBehindSheetPolisher from "@/assets/walk-behind-sheet-polisher.jpg";
import tpm1500TankPolisher from "@/assets/tpm1500-tank-polisher.png";
import tpm3000TankPolisher from "@/assets/tpm3000-tank-polisher.png";
import piop2000DuctPolisher from "@/assets/piop2000-duct-polisher.png";
import cg150bSingleHead from "@/assets/cg150b-single-head.png";
import projectPolishing from "@/assets/project-polishing.jpg";

export type Product = {
  id: string;
  category: string;
  name: string;
  usp: string;
  image: string;
  description: string;
  specs: Record<string, string>;
  consumables: string[];
  applicationLink: string;
};

export const products: Product[] = [
  // --- TANK POLISHING MACHINES ---
  {
    id: "tpm4500-sdx-automatic-tank-polishing-machine",
    category: "tank",
    name: "TPM4500-SDX Tank & Dishend Polishing Machine",
    usp: "1st company to successfully develop Tank polishing in India",
    image: tpm4500TankPolisher,
    description: "Our largest tank polishing system, built for internal and external (ID/OD) finishing of large storage tanks, process vessels and chemical reactors. A pneumatically loaded, dual-axis arm holds contact pressure steady along the shell and dish ends, giving a uniform Ra across welds and seams on heavy-wall vessels.",
    specs: {
      "Model Designation": "TPM-4500SDX (Column & Boom)",
      "Spindle Motor Power": "3.7 kW / 5 HP",
      "Spindle / Head Speed": "500 – 3,000 RPM (Variable VFD)",
      "Working Capacity (Shell OD)": "Ø 0.5 – 4.5 meters",
      "Working Capacity (Shell ID)": "Ø 1.1 – 4.5 meters",
      "Max Shell Length": "4000 mm",
      "Polishing Feed Speed": "0 – 3,000 mm/min",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Sanitary Mirror Polish)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "3000 kg Approx."
    },
    consumables: ["Cloth Abrasive belt / Flap wheels", "Sisal & Cotton buffing wheels", "Compound Bar / Liquid for shine"],
    applicationLink: "pharma"
  },
  {
    id: "tpm3000-sd-dished-end-polishing-machine",
    category: "tank",
    name: "TPM3000-SD Tank & Dishend Polishing Machine",
    usp: "Dual-axis automatic arm path tracking designed for elliptical & torispherical dish ends",
    image: tpm3000TankPolisher,
    description: "Designed around tank heads. Dual-axis path tracking follows torispherical, elliptical and flat dish end profiles, while dynamic pneumatic pressure control prevents thin spots on curved surfaces. A practical choice for fabricators who polish dish ends in volume and need the same finish from crown to knuckle.",
    specs: {
      "Model Designation": "TPM-3000SD (Dished Head Polishing)",
      "Spindle Motor Power": "3.7 kW / 5 HP",
      "Spindle / Head Speed": "500 – 3,000 RPM (Variable VFD)",
      "Working Capacity (Dish OD)": "Ø 0.5 – 3.0 meters",
      "Rotation Table Speed": "1 – 15 RPM (VFD controlled)",
      "Polishing Feed Speed": "0 – 3,000 mm/min",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Sanitary Grade Mirror)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "2000 kg Approx."
    },
    consumables: ["Cloth Abrasive belt / Flap wheels", "Sisal & Cotton buffing wheels", "Compound Bar / Liquid for shine"],
    applicationLink: "pharma"
  },
  {
    id: "tpm2500-sdx-tank-shell-polisher",
    category: "tank",
    name: "TPM1500-SD Tank & Dishend Polishing Machine",
    usp: "Medium gantry dual-axis system with HMI interface for tanks up to 1.5m diameter",
    image: tpm1500TankPolisher,
    description: "A medium gantry machine with HMI control and dual-axis movement, sized for tanks and vessels up to 1.5 m diameter. Operators set polishing parameters on the touch panel and repeat them batch after batch, which suits growing tank fabricators handling mid-size ID and OD work.",
    specs: {
      "Model Designation": "TPM-1500SD (Gantry Boom)",
      "Spindle Motor Power": "2.2 kW / 3 HP",
      "Spindle / Head Speed": "500 – 2,800 RPM",
      "Working Capacity (Shell OD)": "Ø 0.5 – 1.5 meters",
      "Working Capacity (Shell ID)": "Ø 0.5 – 1.5 meters",
      "Max Shell Length": "1.5 meters",
      "Polishing Feed Speed": "0 – 3,000 mm/min",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Matt, Mirror)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "1500 kg Approx."
    },
    consumables: ["Cloth Abrasive belt / Flap wheels", "Sisal & Cotton buffing wheels", "Compound Bar / Liquid for shine"],
    applicationLink: "pharma"
  },
  {
    id: "piop2000-automatic-duct-polisher",
    category: "tank",
    name: "PIOP2000 Duct Polishing Machine",
    usp: "Compact beauty to finish the small tanks in ID & OD applications",
    image: piop2000DuctPolisher,
    description: "A compact ID and OD polisher for small tanks, ducts and short vessels where a large gantry will not fit. Widely used on dairy, beverage and pharma equipment, it gives matt or mirror finishes on inside and outside surfaces while taking up very little floor space.",
    specs: {
      "Model Designation": "PIOP2000",
      "Spindle Motor Power": "5.5 kW / 7.5 HP",
      "Spindle / Head Speed": "500 – 3,000 RPM (Variable VFD)",
      "Working Capacity (Shell OD)": "Ø 200 – 1000 mm",
      "Working Capacity (Shell ID)": "Ø 200 – 1000 mm",
      "Max Shell Length": "2000 mm",
      "Polishing Feed Speed": "5 to 50 mm/min",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Sanitary Mirror Polish)",
      "Total Machine Weight": "1450 kg"
    },
    consumables: ["Hard-stitched Sisal Buffing Wheels", "Chromium Oxide Green Cutting Compound Bar", "Non-woven Abrasive Rollers"],
    applicationLink: "dairy"
  },
  // --- PIPE & TUBE POLISHING MACHINES ---
  {
    id: "cg150b-single-head-round-pipe-polishing-machine",
    category: "pipe",
    name: "CG150B Centerless Round Pipe Polishing Machine",
    usp: "Simultaneous single-stage grinding and polishing for rapid, mirror-grade round pipes",
    image: cg150bSingleHead,
    description: "A single-head centerless machine for continuous OD grinding and polishing of round tubes, pipes and bars. Workpieces feed straight through without centres or chucking, so long lengths move quickly from a rough surface to a bright or mirror finish. Well suited to SS pipe and tube producers.",
    specs: {
      "Model Designation": "CG-150B-L1 (Single Head Centerless)",
      "Spindle Motor Power": "3.7 kW / 5 HP",
      "Spindle / Head Speed": "1,440 – 2,800 RPM",
      "Working Capacity (OD)": "Ø 10 mm – Ø 150 mm round pipes & bars",
      "Through-feed Speed Rate": "0.5 – 6.0 m/min (VFD continuous auto-feed)",
      "Polishing Consumables": "Abrasive Belt & Flap Wheel (150 mm width)",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Matt, Mirror)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "Approx. 400 kg"
    },
    consumables: ["Heavy abrasive flap wheels (Grit 80-220)", "High-gloss cotton buffing wheels", "Liquid buffing compound / paste"],
    applicationLink: "dairy"
  },
  {
    id: "cg150w-double-head-pipe-polisher",
    category: "pipe",
    name: "CG150W-2H Centerless Round Pipe Polishing Machine",
    usp: "Simultaneous dual-stage grinding and polishing for rapid, mirror-grade round pipes",
    image: cg150DoubleHead,
    description: "The double-head version of our centerless pipe polisher. Two stations with independent motor control work in sequence: the first removes surface defects, the second produces the mirror finish. Rough-cut and final polish happen in a single pass, cutting handling time on high-volume tube lines.",
    specs: {
      "Model Designation": "CG-150W-2H (Double Head Centerless)",
      "Spindle Motor Power": "3.7 kW / 5 HP",
      "Spindle / Head Speed": "1,440 – 2,800 RPM",
      "Working Capacity (OD)": "Ø 10 mm – Ø 150 mm round pipes & bars",
      "Through-feed Speed Rate": "0.5 – 6.0 m/min (VFD continuous auto-feed)",
      "Polishing Consumables": "Abrasive Belt & Flap Wheel (150 mm width)",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Matt, Mirror)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "Approx. 700 kg"
    },
    consumables: ["Heavy abrasive flap wheels (Grit 80-220)", "High-gloss cotton buffing wheels", "Liquid buffing compound / paste"],
    applicationLink: "dairy"
  },
  // --- SHEET & FLAT SURFACE POLISHING MACHINES ---
  {
    id: "sp1500b-heavy-duty-sheet-polisher",
    category: "sheet",
    name: "SP1500B Sheet Polishing Machine",
    usp: "Wide belt sander for large sheets of SS, M.S., Aluminium & copper",
    image: projectPolishing,
    description: "A heavy-duty wide belt polishing machine for sheets up to 1500 mm wide. Configurable with 2 to 6 inline heads, it produces No.4 satin and hairline finishes on stainless steel, brass and aluminium sheets in one continuous feed, making it a fit for service centres and large sheet fabricators.",
    specs: {
      "Model Designation": "SP1500B",
      "Spindle Motor Power": "25 kW / 30 HP (Total power)",
      "Spindle / Head Speed": "1,500 RPM (With oscillating head)",
      "Working Capacity (Width)": "Upto 1550mm",
      "Working Capacity (Thickness)": "1 to 100 mm",
      "Conveyor Feed Speed": "0.5 – 6.0 m/min (Variable VFD through-feed)",
      "Polishing Consumables": "Wide belt emery, Flap wheel, Buffing wheels",
      "Achievable Surface Ra": "Ra ≤ 0.4 µm (Satin No.4)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "1450 kg Approx."
    },
    consumables: ["Wide Emery Belts (Grit 120, 240, 320, 400)", "Scotch-Brite Satin Finishing Drums"],
    applicationLink: "dairy"
  },
  {
    id: "sp1200b-automatic-sheet-buffing-machine",
    category: "sheet",
    name: "SP1200 Heavy-Duty Sheet Polishing Machine",
    usp: "Wide belt sander for large sheets of SS, M.S., Aluminium & copper",
    image: sp1200bSheetPolisher,
    description: "An industrial buffing machine and satin finisher for sheets up to 1200 mm wide, running both operations in one continuous inline pass. Its heavy-duty frame is built for long production runs, so appliance, panel and kitchen equipment makers working in mid-width sheet get a steady, repeatable finish.",
    specs: {
      "Model Designation": "SP1200",
      "Spindle Motor Power": "15 kW / 20 HP (Total power)",
      "Spindle / Head Speed": "1,500 RPM (With oscillating head)",
      "Working Capacity (Width)": "Upto 1250mm",
      "Working Capacity (Thickness)": "1 to 100 mm",
      "Conveyor Feed Speed": "0.5 – 6.0 m/min (Variable VFD through-feed)",
      "Polishing Consumables": "Wide belt emery, Flap wheel, Buffing wheels",
      "Achievable Surface Ra": "Ra ≤ 0.4 µm (Satin No.4)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "1200 kg Approx."
    },
    consumables: ["Wide Emery Belts (Grit 120, 240, 320, 400)", "Scotch-Brite Satin Finishing Drums"],
    applicationLink: "dairy"
  },
  {
    id: "sp600b-compact-sheet-polisher",
    category: "sheet",
    name: "SP600B Compact Sheet Polishing Machine",
    usp: "Compact wide belt sheet polisher for smaller workshops, job shops and precision batches",
    image: sp600wWetPolisher,
    description: "A compact wide belt sheet polisher made for smaller workshops, job shops and precision batches. It needs far less floor space than a full-size line yet keeps the consistent, inline finish of a belt machine. A sensible first step for units moving from hand polishing to machine finishing.",
    specs: {
      "Model Designation": "SP600B",
      "Spindle Motor Power": "7.5 kW / 10 HP (Total power)",
      "Spindle / Head Speed": "1,500 RPM",
      "Working Capacity (Width)": "Up to 600 mm",
      "Working Capacity (Thickness)": "1 to 100 mm",
      "Conveyor Feed Speed": "0.5 – 6.0 m/min",
      "Polishing Consumables": "Wide belt emery, Flap wheel, Buffing wheels",
      "Achievable Surface Ra": "Ra ≤ 0.4 µm (Grit 120 to Satin No.4)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "800 kg Approx."
    },
    consumables: ["Wide emery belts (Grit 60 to 1200)", "Non woven / Flap wheel rollers", "Buffing wheels"],
    applicationLink: "dairy"
  },
  {
    id: "manual-belt-trolley-polishing-machine",
    category: "sheet",
    name: "TBP300-2H Trolley Type Polishing Machine",
    usp: "Double-head trolley system for heavy sheet metal & flat plates",
    image: walkBehindSheetPolisher,
    description: "A manually guided, double-head trolley polisher for heavy plates, flats, MS sheets and aluminium sections. Pneumatic belt pressure keeps contact force even while the operator moves the trolley across the workpiece, so large or awkward parts get a uniform finish without a conveyor line.",
    specs: {
      "Model Designation": "TBP300-2H (Double Head Trolley)",
      "Spindle Motor Power": "8.5 kW / 11.5 HP",
      "Spindle / Head Speed": "2,200 RPM",
      "Working Capacity (Width)": "Up to 300 mm",
      "Working Capacity (Thickness)": "1 to 80 mm",
      "Trolley Feed Speed": "0.5 to 6 m/min (Manual trolley guidance)",
      "Polishing Heads": "2 (Buff / Flap wheel combination)",
      "Achievable Surface Ra": "Ra ≤ 0.8 µm (Satin/Hairline)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "Approx 850 kg"
    },
    consumables: ["Zirconia heavy-duty emery belts (Grit 36-120)", "Nylon non-woven surface conditioning belts", "Liquid grinding lubricants"],
    applicationLink: "dairy"
  },
  // --- SPECIAL PURPOSE / CUSTOM MACHINES ---
  {
    id: "sp300b-wet-sheet-polisher",
    category: "sheet",
    name: "SP300B Wet Sheet Polishing Machine",
    usp: "Enclosed wet-grinding belt polisher for dust-free, cool-running sheet finishing",
    image: flatbarConveyorPolisher,
    description: "An enclosed wet-grinding belt polisher. Coolant flows over the belt while it works, holding dust at the source and keeping the sheet cool, which limits heat marks and distortion on stainless steel. A good choice where shop-floor dust control and a clean, cool-running finish both matter.",
    specs: {
      "Model Designation": "SP300",
      "Spindle Motor Power": "5.5 kW / 7.5 HP",
      "Spindle / Head Speed": "Upto 2800 rpm (With oscillating head)",
      "Working Capacity (Width)": "Upto 300mm",
      "Working Capacity (Thickness)": "1 to 100 mm",
      "Conveyor Feed Speed": "0.5 – 6.0 m/min (variable VFD through-feed)",
      "Polishing Consumables": "Belt, Flap Wheel, buff wheel",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Matt, Mirror)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "Approx. 700 kg"
    },
    consumables: ["Wide emery belts (Grit 60 to 1200)", "Non woven / Flap wheel rollers", "Buffing wheels"],
    applicationLink: "dairy"
  },
  {
    id: "vb150-vacuum-bed-sheet-polisher",
    category: "sheet",
    name: "VB150 Vacuum Bed Sheet Polishing Machine",
    usp: "Inline multi-head sheet polisher with vacuum bed for thin sheets",
    image: flatbarConveyorPolisherComparison,
    description: "An inline multi-head sheet polisher with a vacuum bed that holds thin sheets flat during polishing. Because the sheet cannot lift or ripple under the belts, thin stainless and aluminium sheets come out with an even finish, free of warping, edge marks and costly rework.",
    specs: {
      "Model Designation": "SP100",
      "Spindle Motor Power": "3.7 kW / 5 HP",
      "Spindle / Head Speed": "Upto 2800 rpm (With oscillating head)",
      "Working Capacity (Width)": "Upto 150mm",
      "Working Capacity (Thickness)": "1 to 100 mm",
      "Conveyor Feed Speed": "0.5 – 6.0 m/min (variable VFD through-feed)",
      "Polishing Consumables": "Belt, Flap Wheel, buff wheel",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Matt, Mirror)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "Approx. 550 kg"
    },
    consumables: ["Wide emery belts (Grit 60 to 1200)", "Non woven / Flap wheel rollers", "Buffing wheels"],
    applicationLink: "dairy"
  },
  // --- UTENSIL POLISHING SOLUTIONS ---
  {
    id: "automatic-utensil-buffing-machine",
    category: "utensil",
    name: "UPM-120B Automatic Utensil Polishing Machine",
    usp: "High-efficiency automated polishing for kitchenware, cookware and utensils",
    image: manualBeltPolisher,
    description: "An automatic SS buffing machine with multi-axis head movement for mirror polishing SS and aluminium cookware. It handles pots, pans, bowls and hollowware along repeatable buffing paths, helping utensil manufacturers raise output and keep the mirror finish consistent on every piece in a batch.",
    specs: {
      "Model Designation": "UPM-120B (Automatic Utensil)",
      "Spindle Motor Power": "5.5 kW / 7.5 HP",
      "Spindle / Head Speed": "500 – 2,800 RPM (Variable VFD)",
      "Working Capacity": "Ø 50 mm – Ø 400 mm utensils & cookware",
      "Rotation Table Speed": "1 – 20 RPM",
      "Achievable Surface Ra": "Ra ≤ 0.2 µm (Sanitary Mirror Polish)",
      "CE Marking status": "CE-Ready / CE-Certifiable",
      "Total Machine Weight": "Approx 1,100 kg"
    },
    consumables: ["Sisal buffing wheels", "Cotton buffing wheels", "Animal-fat-free buffing cake"],
    applicationLink: "utensils"
  }
];

export const galleryItems = products.slice(0, 6).map((product, index) => ({
  ...product,
  category: [
    "Machine Gallery",
    "Industrial Finish",
    "Surface Quality",
    "Flat & Sheet Finish",
    "Production Setup",
    "Custom Machine",
  ][index],
  span: index === 0 ? "lg:col-span-2 lg:row-span-2" : index === 5 ? "lg:col-span-2" : "",
}));

export const companyStats = [
  { value: "35+", label: "Years Experience" },
  { value: "50+", label: "Team Members" },
  { value: "80+", label: "Happy Clients" },
  { value: "200+", label: "Projects Done" },
];
