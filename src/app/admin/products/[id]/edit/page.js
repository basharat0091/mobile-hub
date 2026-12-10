import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";

export default async function EditProductPage({ params }) {
  // Next.js 15/16 mein params ko await karna zaroori hai
  const { id } = await params;

  // Database se Product aur uske Variants fetch karein
  const product = await prisma.product.findUnique({
    where: { id: id },
    include: { variants: true },
  });

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-white p-8">
        <p>Product nahi mila!</p>
        <Link href="/admin/products" className="text-purple-400 underline mt-4 block">
          Go Back
        </Link>
      </div>
    );
  }

  // Pehla variant le lo (defaults ke liye)
  const defaultVariant = product.variants[0] || {};

  // Form Submit Server Action
  async function updateProductAction(formData) {
    "use server";

    const name = formData.get("name");
    const brand = formData.get("brand");
    const description = formData.get("description");
    const imageUrl = formData.get("imageUrl");

    const price = parseFloat(formData.get("price")) || 0;
    const stock = parseInt(formData.get("stock")) || 0;
    const ram = formData.get("ram") || "";
    const storage = formData.get("storage") || "";
    const color = formData.get("color") || "";
    const variantId = formData.get("variantId");

    // 1. Pehle sirf Product table update karein (Isme price/stock nahi jayega)
    await prisma.product.update({
      where: { id: id },
      data: {
        name: name,
        brand: brand,
        description: description,
        images: imageUrl ? [imageUrl] : product.images,
      },
    });

    // 2. Phir Variant table alag se update karein (Price aur Stock yahan update honge)
    if (variantId) {
      await prisma.variant.update({
        where: { id: variantId },
        data: {
          price: price,
          stock: stock,
          ram: ram,
          storage: storage,
          color: color,
        },
      });
    } else {
      // Agar pehle variant nahi tha to create karein
      await prisma.variant.create({
        data: {
          productId: id,
          price: price,
          stock: stock,
          ram: ram,
          storage: storage,
          color: color,
        },
      });
    }

    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${id}/edit`);
    redirect("/admin/products");
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/admin/products"
          className="text-gray-400 hover:text-purple-400 text-sm mb-6 inline-block"
        >
          ← Back to Products
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
          Edit: {product.name}
        </h1>

        <form
          action={updateProductAction}
          className="bg-[#131C31] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl"
        >
          {/* Hidden Variant ID */}
          <input type="hidden" name="variantId" value={defaultVariant.id || ""} />

          {/* Image Preview & URL */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Image URL
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 relative bg-[#0B1120] border border-gray-800 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt="Preview"
                    className="w-full h-full object-contain p-1"
                  />
                ) : (
                  <span className="text-xs text-gray-500">No Image</span>
                )}
              </div>
              <input
                type="text"
                name="imageUrl"
                defaultValue={product.images?.[0] || ""}
                placeholder="https://..."
                className="flex-1 bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
          </div>

          {/* Row 1: Name & Brand */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                defaultValue={product.name}
                required
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Brand
              </label>
              <input
                type="text"
                name="brand"
                defaultValue={product.brand}
                required
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
          </div>

          {/* Row 2: Price & Stock */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Price (PKR)
              </label>
              <input
                type="number"
                step="any"
                name="price"
                defaultValue={defaultVariant.price || ""}
                required
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Stock
              </label>
              <input
                type="number"
                name="stock"
                defaultValue={defaultVariant.stock || 0}
                required
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
          </div>

          {/* Row 3: RAM, Storage & Color */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                RAM
              </label>
              <input
                type="text"
                name="ram"
                defaultValue={defaultVariant.ram || ""}
                placeholder="e.g. 8GB"
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Storage
              </label>
              <input
                type="text"
                name="storage"
                defaultValue={defaultVariant.storage || ""}
                placeholder="e.g. 256GB"
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Color
              </label>
              <input
                type="text"
                name="color"
                defaultValue={defaultVariant.color || ""}
                placeholder="e.g. Natural Titanium"
                className="w-full bg-[#0B1120] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows="4"
              defaultValue={product.description || ""}
              className="w-full bg-[#0B1120] border border-gray-800 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 text-sm"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-2.5 rounded-xl transition duration-200 cursor-pointer shadow-lg shadow-purple-600/30"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}