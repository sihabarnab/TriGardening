import Card from "../components/Card";
export default function Category() {
  const categories = [
    {
      name: "Plants",
      icon: "/icons/plants.png",
      description: "Indoor & Outdoor Plants for every space",
    },
    {
      name: "Medicine",
      icon: "/icons/medicine.png",
      description: "Natural Plant Care Solutions",
    },
    {
      name: "Equipment",
      icon: "/icons/equipment.png",
      description: "Professional Gardening Tools",
    },
    {
      name: "Fertilizers",
      icon: "/icons/fertilizers.png",
      description: "Safe & effective plant protection",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-20">
        <h2 className="text-[#2D5016] font-[var(--font-poppins)] font-semibold text-[52px] text-center mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-12">
          {categories.map((cat) => (
            <Card
              key={cat.name}
              title={cat.name}
              icon={cat.icon}
              description={cat.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
