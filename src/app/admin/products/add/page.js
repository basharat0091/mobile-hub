import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import fs from "fs/promises";
import path from "path";

export default function AddProductPage() {
  
  async function addProduct(formData) {
    "use server";
    
    // Basic Details
    const name = formData.get("name");
    const brand = formData.get("brand");
    const description = formData.get("description") || null;
    const imageFile = formData.get("imageFile");
    
    // Variant Details
    const price = parseFloat(formData.get("price")) || 0;
    const stock = parseInt(formData.get("stock")) || 0;
    const ram = formData.get("ram") || "Unknown";
    const storage = formData.get("storage") || "Unknown";
    const color = formData.get("color") || "Default";

    // Specifications
    const processor = formData.get("processor") || "Not Specified";
    const display = formData.get("display") || "Not Specified";
    const mainCamera = formData.get("mainCamera") || "Not Specified";
    const frontCamera = formData.get("frontCamera") || "Not Specified";
    const battery = formData.get("battery") || "Not Specified";
    const os = formData.get("os") || "Not Specified";
    const weight = formData.get("weight") || "Not Specified";

    // Image Upload Logic
    let imagePath = "/placeholder.jpg"; 
    if (imageFile && imageFile.size > 0) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const uniqueName = `${Date.now()}-${imageFile.name.replace(/\s/g, '-')}`;
      const uploadDir = path.join(process.cwd(), "public/uploads");
      const filePath = path.join(uploadDir, uniqueName);

      await fs.writeFile(filePath, buffer);
      imagePath = `/uploads/${uniqueName}`; 
    }

    // Database mein save karo
    await prisma.product.create({
      data: {
        name: name,
        brand: brand,
        description: description,
        images: [imagePath],
        
        // NAYI SPECS
        processor: processor,
        display: display,
        mainCamera: mainCamera,
        frontCamera: frontCamera,
        battery: battery,
        os: os,
        weight: weight,

        // VARIANTS
        variants: {
          create: {
            price: price,
            stock: stock,
            ram: ram,
            storage: storage,
            color: color,
          }
        }
      }
    });

    revalidatePath("/admin/products");
    revalidatePath("/"); 
    redirect("/admin/products");
  }

  return (
    <div className="max-w-2xl">
      <Link href="/admin/products" className="text-gray-400 hover:text-white">⬅ Back to Products</Link>
      <h1 className="text-3xl font-bold my-6 text-white">Add New Mobile</h1>

      <form action={addProduct} className="bg-[#111827] border border-gray-800 p-6 rounded-2xl space-y-5">
        
        {/* BASIC DETAILS */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Product Name</label>
            <input type="text" name="name" required placeholder="e.g. iPhone 15" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Brand</label>
            <input type="text" name="brand" required placeholder="e.g. Apple" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Price (PKR)</label>
            <input type="number" name="price" required placeholder="e.g. 250000" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Stock</label>
            <input type="number" name="stock" required placeholder="e.g. 5" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
        </div>

        {/* VARIANT DETAILS */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">RAM</label>
            <input type="text" name="ram" defaultValue="8GB" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Storage</label>
            <input type="text" name="storage" defaultValue="128GB" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Color</label>
            <input type="text" name="color" defaultValue="Black" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Description (Optional)</label>
          <textarea name="description" rows="2" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none resize-none"></textarea>
        </div>

        {/* SPECIFICATIONS */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Processor</label>
            <input type="text" name="processor" placeholder="e.g. Snapdragon 8 Gen 2" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Display</label>
            <input type="text" name="display" placeholder="e.g. 6.1 inch AMOLED" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Main Camera</label>
            <input type="text" name="mainCamera" placeholder="e.g. 50MP" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Front Camera</label>
            <input type="text" name="frontCamera" placeholder="e.g. 12MP" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Battery</label>
            <input type="text" name="battery" placeholder="e.g. 5000 mAh" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Operating System</label>
            <input type="text" name="os" placeholder="e.g. Android 14" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Weight</label>
          <input type="text" name="weight" placeholder="e.g. 180g" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none" />
        </div>

        {/* IMAGE UPLOAD */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Upload Image</label>
          <input type="file" name="imageFile" accept="image/*" className="w-full bg-[#0B1120] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none file:bg-purple-600 file:text-white file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4" />
        </div>

        <button className="w-full bg-purple-600 hover:bg-purple-700 font-bold py-3 rounded-lg text-white transition">Save Product</button>
      </form>
    </div>
  );
}