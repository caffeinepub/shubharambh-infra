import ServicePageLayout from "../ServicePageLayout";

export default function FloordingsPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/flooring-hero.dim_1200x600.jpg"
      heroTitle="Flooring Solutions"
      tagline="Grounding Excellence Underfoot"
      overviewHeading="Floors That Perform and Impress"
      overviewBody={[
        "The right flooring sets the tone for your entire space. We supply and install premium carpet and wooden plank flooring for commercial and institutional environments across South India.",
        "Every installation is backed by professional site preparation, precision fitting, and long-term maintenance support.",
      ]}
      overviewBullets={[
        "Wall-to-wall and modular carpet tile systems",
        "Solid and engineered hardwood plank flooring",
        "Scratch-resistant and moisture-protected finishes",
        "Anti-static options for IT and data centre floors",
        "Fast turnaround with minimal business disruption",
      ]}
      offerings={[
        {
          title: "Carpet Flooring",
          desc: "Wall-to-wall broadloom carpets and modular carpet tiles for offices, hotels, and educational institutions. Available in hundreds of patterns, textures, and pile heights.",
        },
        {
          title: "Wooden Planks",
          desc: "Solid and engineered hardwood plank flooring in oak, teak, walnut, and maple finishes. Click-lock and glue-down installation options available for any subfloor type.",
        },
      ]}
      stats={[
        { value: "500k+", label: "Sq. Ft. Flooring Installed" },
        { value: "40+", label: "Flooring Collections" },
        { value: "10yr", label: "Product Warranty" },
      ]}
    />
  );
}
