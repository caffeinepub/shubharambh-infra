import ServicePageLayout from "../ServicePageLayout";

export default function AcousticsPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/acoustics-hero.dim_1200x600.jpg"
      heroTitle="Acoustic Solutions"
      tagline="Precision Sound Engineering for Every Space"
      overviewHeading="Transforming Sound Environments"
      overviewBody={[
        "Every great space deserves great acoustics. We design and install precision acoustic solutions for offices, auditoriums, conference rooms, schools, and healthcare facilities — ensuring clarity, comfort, and focus.",
        "Our acoustic specialists analyse your space and recommend the optimal combination of baffles, panels, and ceiling systems to achieve the ideal sonic environment.",
      ]}
      overviewBullets={[
        "Hanging acoustic baffles for open offices and atriums",
        "Eco-friendly PET panels in vibrant custom colours",
        "High-density glass wool for superior sound absorption",
        "Perforated mesh ceilings with acoustic backing",
        "NRC-tested materials and certified installations",
      ]}
      offerings={[
        {
          title: "Baffles",
          desc: "Vertical and horizontal hanging acoustic baffles for open-plan offices, auditoriums, and industrial spaces — reduce reverberation without covering the ceiling.",
        },
        {
          title: "PET Panels",
          desc: "Eco-friendly polyester fibre (PET) acoustic panels manufactured from recycled materials. Available in 50+ vibrant colours with high NRC ratings.",
        },
        {
          title: "Glass Wool",
          desc: "High-density glass wool insulation boards and rolls for superior sound absorption in walls, ceilings, and partitions. Ideal for recording studios and boardrooms.",
        },
        {
          title: "Mesh Ceilings",
          desc: "Perforated metal mesh ceiling systems with acoustic mineral wool backing. Combines contemporary aesthetics with excellent noise control.",
        },
      ]}
      stats={[
        { value: "200+", label: "Acoustic Projects Delivered" },
        { value: "0.95", label: "NRC Rating Achieved" },
        { value: "50+", label: "Panel Variants Available" },
      ]}
    />
  );
}
