import ServicePageLayout from "../ServicePageLayout";

export default function CeilingsPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/ceilings-hero.dim_1200x600.jpg"
      heroTitle="Ceiling Solutions"
      tagline="Elegant Overhead Transformations for Every Space"
      overviewHeading="Ceilings That Define the Room"
      overviewBody={[
        "A well-designed ceiling transforms the atmosphere of any commercial or institutional space. We specialise in gypsum, POP, and wood ceiling systems that combine structural integrity with stunning visual impact.",
        "From minimalist flat ceilings to intricate coffered designs, our team delivers flawless finishes on time and within budget.",
      ]}
      overviewBullets={[
        "Smooth and decorative gypsum board false ceilings",
        "Ornate plaster of Paris (POP) designs and cornices",
        "Natural and engineered wood panel ceiling systems",
        "Grid, tile, and open-cell ceiling configurations",
        "Fire-rated and moisture-resistant ceiling options",
      ]}
      offerings={[
        {
          title: "Gypsum Ceilings",
          desc: "Lightweight gypsum board false ceiling systems — smooth, paintable, and ideal for offices, hospitals, and retail spaces. Supports recessed lighting and HVAC integration.",
        },
        {
          title: "POP Ceilings",
          desc: "Plaster of Paris ceilings crafted with intricate mouldings, coves, domes, and cornices. Perfect for hospitality venues, boardrooms, and premium residences.",
        },
        {
          title: "Wood Ceilings",
          desc: "Solid and engineered wood panel ceilings in a wide range of species and finishes. Adds warmth and biophilic character to lobbies, restaurants, and corporate offices.",
        },
      ]}
      stats={[
        { value: "350+", label: "Ceiling Projects Completed" },
        { value: "15+", label: "Years of Expertise" },
        { value: "100%", label: "Client Satisfaction" },
      ]}
    />
  );
}
