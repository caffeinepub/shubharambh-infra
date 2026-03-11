import ServicePageLayout from "../ServicePageLayout";

export default function PartitionsPage() {
  return (
    <ServicePageLayout
      heroImage="/assets/generated/partitions-hero.dim_1200x600.jpg"
      heroTitle="Partition Systems"
      tagline="Define Spaces with Elegance and Function"
      overviewHeading="Smart Space Division"
      overviewBody={[
        "Effective space planning is the foundation of a productive workplace. Our glass and aluminium partition systems allow you to divide open floors into functional zones — offices, meeting rooms, cabins, and collaborative areas — without permanent construction.",
        "We deliver demountable, relocatable, and fixed partition solutions tailored to your layout, acoustic, and aesthetic requirements.",
      ]}
      overviewBullets={[
        "Frameless and framed glass partition systems",
        "Powder-coated aluminium frame configurations",
        "Demountable partitions for flexible floor plans",
        "High-STC acoustic glass options available",
        "Integrated door and glazing solutions",
      ]}
      offerings={[
        {
          title: "Glass Partitions",
          desc: "Frameless and aluminium-framed glass partition systems for modern offices. Single and double-glazed options with switchable privacy glass available for meeting rooms.",
        },
        {
          title: "Aluminium Partitions",
          desc: "Robust powder-coated aluminium stud partition systems with gypsum or solid infill panels. Cost-effective, fire-rated, and ideal for server rooms, HR cabins, and back-of-house areas.",
        },
        {
          title: "Demountable Partitions",
          desc: "Fully relocatable partition systems that can be disassembled and reconfigured as your business grows. Minimises construction waste and future refurbishment costs.",
        },
        {
          title: "Sliding Partitions",
          desc: "Operable and sliding folding partition walls for divisible conference rooms, training halls, and banquet spaces. Full-height acoustic panels up to 55 dB STC.",
        },
      ]}
      stats={[
        { value: "250+", label: "Partition Projects Delivered" },
        { value: "55dB", label: "Max STC Acoustic Rating" },
        { value: "48hr", label: "Typical Installation Time" },
      ]}
    />
  );
}
