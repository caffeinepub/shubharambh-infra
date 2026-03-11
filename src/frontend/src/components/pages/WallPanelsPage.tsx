import ServicePageLayout from "../ServicePageLayout";

export default function WallPanelsPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/wall-panels-hero.dim_1200x600.jpg"
      heroTitle="Wall Panel Solutions"
      tagline="Creative Surfaces That Define Your Space"
      overviewHeading="Walls That Tell a Story"
      overviewBody={[
        "Wall panels are the most impactful way to elevate the aesthetics of any interior. We design and install creative wall panel solutions for commercial spaces, corporate offices, hospitality venues, and institutional buildings across South India.",
        "From textured feature walls to full-room panel systems, our team combines design expertise with precision craftsmanship to deliver surfaces that impress at every glance.",
      ]}
      overviewBullets={[
        "Decorative 3D and textured panel designs",
        "Feature wall installations for lobbies and boardrooms",
        "Custom colour, finish, and pattern options",
        "Moisture and impact-resistant panel materials",
        "Fast installation with minimal disruption",
      ]}
      offerings={[
        {
          title: "Creative Panels",
          desc: "Uniquely designed decorative wall panels featuring geometric reliefs, organic textures, and artistic patterns. Transform any plain wall into a signature design statement.",
        },
        {
          title: "Textured Wall Panels",
          desc: "Premium textured surface panels in stone, wood grain, concrete, and abstract finishes. Durable, easy to clean, and available in standard and custom sizes.",
        },
        {
          title: "Feature Walls",
          desc: "Statement feature wall installations for reception areas, boardrooms, restaurants, and hotels. Combines multiple materials for layered depth and visual drama.",
        },
        {
          title: "Acoustic Wall Panels",
          desc: "Fabric-wrapped and foam-core panels that combine sound absorption with stunning visual design. Ideal for conference rooms, auditoriums, and open offices.",
        },
      ]}
      stats={[
        { value: "180+", label: "Wall Panel Projects" },
        { value: "60+", label: "Design Patterns Available" },
        { value: "15yr", label: "Durability Guarantee" },
      ]}
    />
  );
}
