import Image from "next/image";

export default function Card({ title, icon, description }) {
  return (
    <div className="bg-[#F5F5DC] shadow-md rounded-lg px-6 pt-6 pb-8 flex flex-col items-center justify-center text-center hover:shadow-xl transition">
      {icon && (
        <div className="mb-6 bg-white rounded-full p-4">
          <Image
            src={icon}
            alt={title}
            width={64}
            height={64}
            style={{ objectFit: "contain" }}
          />
        </div>
      )}
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      {description && <p className="text-gray-600 text-sm">{description}</p>}
    </div>
  );
}
