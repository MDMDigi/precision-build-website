import { Link } from "react-router-dom";
import { Car, Gauge, Plane, Utensils, Layers, FlaskConical, Droplets, Cpu, ArrowRight } from "lucide-react";

const INDUSTRIES = [
  {
    icon: FlaskConical,
    title: "Pharma & Chemical Tanks and Dish Ends",
    desc: "Automatic ID and OD polishing for reactors, storage tanks and dish ends. Steady pneumatic pressure gives a uniform sanitary finish across shells, welds and knuckles, ready for pharma and chemical inspection.",
    links: [
      { label: "tank polishing machines", to: "/products/category/tank" },
      { label: "dish end polishing machines", to: "/products/category/dishend" }
    ]
  },
  {
    icon: Car,
    title: "Automotive Components",
    desc: "Special purpose polishing and buffing machines for parts such as shock absorber tubes and other round or formed components. Each machine is built around the component, so cycle time and finish stay consistent.",
    links: [
      { label: "special purpose polishing machines", to: "/products/category/custom" }
    ]
  },
  {
    icon: Gauge,
    title: "Hygienic Pipe ID & OD Polishing",
    desc: "Centerless and pipe polishing machines for SS tubes used in food, pharma and process piping. Continuous feed gives a bright, uniform outside finish over long lengths with minimal handling.",
    links: [
      { label: "SS pipe polishing machines", to: "/products/category/pipe" },
      { label: "centerless polishing machines", to: "/products/category/centerless" }
    ]
  },
  {
    icon: Droplets,
    title: "Dairy, Water & Beverage Equipment",
    desc: "Compact and full-size machines for milk tanks, water storage, ducts and beverage vessels. They produce smooth, cleanable product-contact surfaces that support hygienic design and easier clean-in-place routines.",
    links: [
      { label: "PIOP2000 duct polishing machine", to: "/products/piop2000-automatic-duct-polisher" }
    ]
  },
  {
    icon: Cpu,
    title: "Robotic & Special Purpose Polishing and Deburring",
    desc: "When a standard machine cannot reach the part, we engineer one that can. Robotic cells and special purpose machines handle polishing, buffing and deburring of complex shapes in repeatable cycles.",
    links: [
      { label: "custom polishing and deburring solutions", to: "/products/category/custom" }
    ]
  },
  {
    icon: Plane,
    title: "Aeronautics & Precision Components",
    desc: "Controlled finishing for precision parts where surface quality and repeatability matter. Machines are configured for the alloy, geometry and Ra target, with settings that can be recorded and repeated.",
    links: [
      { label: "surface finishes and Ra targets", to: "/finishes" }
    ]
  },
  {
    icon: Utensils,
    title: "Utensil & Cookware Polishing",
    desc: "Automatic mirror buffing for SS and aluminium pots, pans, bowls and hollowware. Multi-axis heads follow each shape, helping utensil makers raise output while keeping the shine consistent across batches.",
    links: [
      { label: "utensil polishing machines", to: "/products/category/utensil" }
    ]
  },
  {
    icon: Layers,
    title: "Sheet Metal Fabrication",
    desc: "Wide belt, wet, vacuum bed and trolley machines for No.4, hairline and mirror finishes on flat sheets. Inline heads apply several grits in one pass, cutting handling between steps.",
    links: [
      { label: "sheet polishing machines", to: "/products/category/sheet" }
    ]
  }
];

export const IndustriesServed = () => {
  return (
    <section className="section-shell bg-[#faf6ed]">
      <div className="container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="industrial-badge mx-auto mb-6">Industries We Supply</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight text-stone-950 break-words">
            Industries & Sectors We Serve
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            Our machines finish tanks, pipes, sheets, utensils and special components for these sectors.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.title}
              className="premium-panel hover-lift bg-white border-black/5 p-7 flex flex-col justify-between text-left shadow-soft"
            >
              <div>
                <div className="flex size-14 items-center justify-center rounded-full bg-amber-500/10 text-primary mb-5">
                  <industry.icon className="size-6" />
                </div>
                <h3 className="font-display text-xl text-stone-950 font-bold leading-snug">
                  {industry.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {industry.desc}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-black/5 flex flex-col gap-2">
                {industry.links.map((lnk) => (
                  <Link
                    key={lnk.label}
                    to={lnk.to}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-stone-950 transition-colors"
                  >
                    <span>{lnk.label}</span>
                    <ArrowRight className="size-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
