import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CheckCircle2, Shield, Sparkles, Zap, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { IndustriesServed } from "@/components/site/IndustriesServed";
import { CustomerSlider } from "@/components/site/CustomerSlider";

const CLIENT_STATS = [
  {
    value: "35+",
    label: "Years of engineering experience (since 1990, through M.B. Tools Pvt. Ltd.)"
  },
  {
    value: "50+",
    label: "Team members"
  },
  {
    value: "80+",
    label: "Happy clients"
  },
  {
    value: "200+",
    label: "Projects delivered"
  }
];

const CLIENT_STRENGTHS = [
  {
    icon: Sparkles,
    title: "High-Quality Finish",
    text: "Pneumatic or PLC-controlled head pressure keeps Ra uniform across the whole part, from flat panels to curved dish ends and welded seams."
  },
  {
    icon: Shield,
    title: "Robust & Durable",
    text: "Heavy-duty frames and industrial drives are built for continuous production, so machines hold their settings through long runs and multiple shifts."
  },
  {
    icon: Zap,
    title: "Fast & Efficient",
    text: "Inline multi-head layouts and automatic traverse finish parts in fewer passes, freeing skilled operators for hand-finishing small features."
  },
  {
    icon: CheckCircle2,
    title: "Customizable Solutions",
    text: "When a standard model does not fit, our engineers design special purpose machines around your part size, shape and output target."
  }
];

const ClientsPage = () => {
  return (
    <>
      <Helmet>
        <title>MB Finish Tech Clients | Trusted Polishing Machines</title>
        <meta
          name="description"
          content="See the manufacturers who trust MB Finish Tech for tank, pipe, sheet and utensil polishing machines. 35+ years, 200+ projects and ISO 9001:2015 quality."
        />
        <link rel="canonical" href="https://www.mbfinishtech.com/clients" />
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="M.B. Finishing Technologies" />
        <meta property="og:title" content="MB Finish Tech Clients | Trusted Polishing Machines" />
        <meta property="og:description" content="See the manufacturers who trust MB Finish Tech for tank, pipe, sheet and utensil polishing machines. 35+ years, 200+ projects and ISO 9001:2015 quality." />
        <meta property="og:url" content="https://www.mbfinishtech.com/clients" />
        <meta property="og:image" content="https://www.mbfinishtech.com/og-image.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MB Finish Tech Clients | Trusted Polishing Machines" />
        <meta name="twitter:description" content="See the manufacturers who trust MB Finish Tech for tank, pipe, sheet and utensil polishing machines. 35+ years, 200+ projects and ISO 9001:2015 quality." />
        <meta name="twitter:image" content="https://www.mbfinishtech.com/og-image.jpg" />
      </Helmet>

      <SiteLayout>
        {/* Hero Section */}
        <section className="pt-32 md:pt-40 pb-16 bg-[#faf6ed]">
          <div className="container max-w-4xl text-center">
            <div className="industrial-badge mx-auto mb-5">Our Clients</div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-stone-950 leading-[1.08]">
              MB Finish Tech Clients: Manufacturers Who Trust Our Polishing Machines
            </h1>
            <p className="mt-6 text-sm sm:text-base text-stone-600 font-medium leading-relaxed max-w-3xl mx-auto">
              Pharma tank fabricators, pipe mills, sheet processors and cookware makers choose us for one reason: the same finish on the last part as on the first. M.B. Finishing Technologies designs and builds automatic polishing and buffing machines in Pune, backed by more than 35 years of engineering experience through our parent company, M.B. Tools Pvt. Ltd. Our machines run in plants across India, including companies that supply export markets, producing No.4, hairline and mirror finishes to agreed Ra values.
            </p>
          </div>
        </section>

        {/* Client Logos Marquee */}
        <CustomerSlider />

        {/* Industries & Sectors We Serve */}
        <IndustriesServed />

        {/* Why Industry Leaders Choose Us */}
        <section className="section-shell bg-white">
          <div className="container">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <div className="industrial-badge mx-auto mb-6">Why Choose Us</div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight text-stone-950 break-words">
                Why Industry Leaders Choose M.B. Finishing Technologies
              </h2>
              <p className="mt-4 text-sm sm:text-base text-stone-600 font-medium">
                Numbers tell part of the story. The rest comes from machines that keep working, shift after shift, in the plants of our clients.
              </p>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CLIENT_STATS.map((stat, index) => (
                <div
                  key={stat.value}
                  className={`rounded-[1.8rem] border p-8 md:p-10 ${
                    index === 0
                      ? "bg-stone-950 text-white border-primary/20"
                      : "bg-[#f7f2e8] border-black/5"
                  }`}
                >
                  <div
                    className={`font-display text-5xl sm:text-6xl leading-none ${
                      index === 0 ? "text-primary" : "text-stone-950"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className={`mt-3 text-xs font-semibold tracking-wide leading-snug ${
                      index === 0 ? "text-white/80" : "text-muted-foreground"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {CLIENT_STRENGTHS.map((reason) => (
                <div
                  key={reason.title}
                  className="metal-card hover-lift p-6"
                >
                  <reason.icon className="size-8 text-primary" />
                  <h3 className="mt-6 font-display text-2xl leading-none text-stone-950">
                    {reason.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {reason.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-10 text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-700">
              ISO 9001:2015 certified manufacturing · Pan-India installation and spare parts support
            </p>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="py-16 bg-[#faf6ed] border-t border-black/5">
          <div className="container">
            <div className="rounded-[2.5rem] bg-stone-950 text-white p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                  Talk to the Team Behind 200+ Polishing Projects
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                  Whether you run a pharma tank shop, a pipe mill or a cookware line, send us your part drawing, material and target finish. Our engineers will recommend a machine configuration and, where possible, arrange a sample trial on your own parts before you commit. As a stainless steel polishing machine supplier and automatic polishing machine manufacturer in India, we give procurement managers a clear quotation and plant engineers a finish they can measure.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-stone-950 hover:bg-white px-7 py-4 text-xs font-bold uppercase tracking-wider transition-all shadow-lg"
                >
                  <span>Request a Machine Consultation</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SiteLayout>
    </>
  );
};

export default ClientsPage;
