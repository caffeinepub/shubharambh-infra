import ServicePageLayout from "../ServicePageLayout";

export default function WoodWorksPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/wood-works-hero.dim_1200x600.jpg"
      heroTitle="Wood Works"
      tagline="Master Craftsmanship in Every Grain"
      overviewHeading="The Art and Science of Wood"
      overviewBody={[
        "Wood brings warmth, character, and timeless elegance to any interior. Our wood works division covers every application — from bespoke furniture and cabinetry to structural wooden elements like ceilings, partitions, and flooring — using solid hardwoods, engineered wood, and premium laminates.",
        "Every piece is crafted with precision joinery, premium finishes, and an obsessive attention to detail that reflects the quality Shubharambh Infra is known for.",
      ]}
      overviewBullets={[
        "Modular office and residential furniture",
        "Custom-built wardrobes and storage systems",
        "Solid wood and veneer wall panelling",
        "Wooden false ceilings and coffers",
        "Wooden partitions and cabin structures",
        "Staircases, handrails, and decorative elements",
      ]}
      offerings={[
        {
          title: "Modular Furniture",
          desc: "Factory-engineered modular office desks, workstations, reception counters, and storage units. Designed for ergonomic performance and delivered with precision.",
        },
        {
          title: "Custom Cabinetry",
          desc: "Bespoke kitchen cabinets, TV units, crockery units, and built-in storage solutions in solid wood, MDF, and plywood with premium laminate or veneer finishes.",
        },
        {
          title: "Wardrobes & Storage",
          desc: "Sliding, hinged, and walk-in wardrobe systems with custom internal configurations. Available in a wide range of wood tones, finishes, and hardware options.",
        },
        {
          title: "Wooden Ceilings",
          desc: "Engineered wood and solid timber ceiling panels, battens, and coffers. Adds warmth and natural texture to lobbies, restaurants, and corporate boardrooms.",
        },
        {
          title: "Wooden Partitions",
          desc: "Solid wood and MDF partition systems for cabins, meeting rooms, and decorative space dividers. Combine structural function with rich aesthetic character.",
        },
        {
          title: "Wooden Flooring",
          desc: "Solid hardwood and engineered wood plank flooring in teak, oak, walnut, and bamboo. Site-finished and pre-finished options with long-term warranties.",
        },
      ]}
      stats={[
        { value: "400+", label: "Wood Works Projects" },
        { value: "20+", label: "Wood Species & Finishes" },
        { value: "15yr", label: "Craftsmanship Warranty" },
      ]}
    />
  );
}
