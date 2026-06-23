import Link from "next/link";
import { prisma } from "../../lib/prisma.js";

const STATUS_LABELS = {
  AVAILABLE: "Available",
  IN_WASH: "In the wash",
  PACKED: "Packed",
};

export default async function WardrobePage() {
  const items = await prisma.clothingItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your wardrobe ({items.length})</h1>
        <Link href="/add" className="bg-black text-white rounded px-4 py-2">
          + Add item
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-600">
          No items yet.{" "}
          <Link href="/add" className="underline">
            Add your first item
          </Link>
          .
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className="border rounded overflow-hidden">
              <img
                src={item.photo}
                alt={item.type}
                className="w-full h-40 object-cover"
              />
              <div className="p-3">
                <div className="font-semibold">{item.type}</div>
                <div className="text-sm text-gray-600">
                  {[item.color, item.brand].filter(Boolean).join(", ")}
                </div>
                <div className="text-xs mt-1 inline-block bg-gray-100 rounded px-2 py-0.5">
                  {STATUS_LABELS[item.status]}
                </div>
                {item.standalone && (
                  <div className="text-xs mt-1 text-gray-500">
                    Standalone outfit
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
