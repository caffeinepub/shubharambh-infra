import ServicePageLayout from "../ServicePageLayout";

export default function LightingPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/lighting-hero.dim_1200x600.jpg"
      heroTitle="Lighting Solutions"
      tagline="Illuminate Your Space with Purpose and Style"
      overviewHeading="Light That Sets the Mood"
      overviewBody={[
        "Great lighting transforms how a space feels and functions. We design and install comprehensive lighting solutions — from energy-efficient LED panels and strip lights to architectural and decorative lighting — for offices, retail spaces, hospitality venues, and institutional buildings.",
        "Our lighting designs balance lux levels, colour temperature, and energy efficiency to create environments that enhance productivity, ambience, and well-being.",
      ]}
      overviewBullets={[
        "Energy-efficient LED panel and downlight systems",
        "Flexible LED strip lighting for coves and accents",
        "Decorative pendant and designer light fixtures",
        "Architectural and ambient lighting design",
        "Smart dimming and scene-control integration",
      ]}
      offerings={[
        {
          title: "LED Lights",
          desc: "High-efficiency LED panel lights, recessed downlights, and surface-mounted fixtures. Significant energy savings over fluorescent systems with 50,000+ hour lifespans.",
        },
        {
          title: "Strip Lights",
          desc: "Flexible LED strip lighting for cove ceilings, under-cabinet accents, staircase edges, and architectural highlights. Available in warm white, cool white, and RGB colour-changing variants.",
        },
        {
          title: "Decorative Lights",
          desc: "Designer pendant lights, chandeliers, and statement fixtures for lobbies, restaurants, and hospitality spaces. Curated collections from leading manufacturers.",
        },
        {
          title: "Ambient Lighting",
          desc: "Layered ambient, task, and accent lighting systems designed to enhance comfort and productivity. Includes smart controls, sensors, and DALI-compatible dimming solutions.",
        },
      ]}
      stats={[
        { value: "300+", label: "Lighting Projects Completed" },
        { value: "40%", label: "Average Energy Savings" },
        { value: "50k+", label: "Hours LED Lifespan" },
      ]}
    />
  );
}
