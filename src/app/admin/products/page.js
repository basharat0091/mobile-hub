import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteButton from "./DeleteButton"; // Import kiya

export default async function AdminProducts() {
  const products = await prisma.product.findMany();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Products</h1>
        <Link href="/admin/products/add" className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium">
          ➕ Add New Product
        </Link>
      </div>
      
      <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#1F2937] text-gray-300">
              <th className="p-4">Product Name</th>
              <th className="p-4">Price</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-gray-800">
                <td className="p-4">{product.name}</td>
                <td className="p-4">PKR {product.price}</td>
                <td className="p-4 flex gap-2">
                  <Link href={`/admin/products/${product.id}/edit`} className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm">
                    Edit
                  </Link>
                  <DeleteButton id={product.id} /> {/* Delete button */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}