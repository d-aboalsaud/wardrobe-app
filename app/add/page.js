import { createItem } from "./actions";

export default function AddItemPage() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add an item</h1>
      <form action={createItem} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          <span className="font-medium">Photo *</span>
          <input type="file" name="photo" accept="image/*" required />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Type *</span>
          <input
            type="text"
            name="type"
            placeholder="e.g. T-shirt, trousers, thobe"
            required
            className="border rounded px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Color</span>
          <input type="text" name="color" className="border rounded px-3 py-2" />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Brand</span>
          <input type="text" name="brand" className="border rounded px-3 py-2" />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Occasion tags</span>
          <input
            type="text"
            name="occasionTags"
            placeholder="e.g. casual, work, mosque"
            className="border rounded px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Status</span>
          <select name="status" defaultValue="AVAILABLE" className="border rounded px-3 py-2">
            <option value="AVAILABLE">Available</option>
            <option value="IN_WASH">In the wash</option>
            <option value="PACKED">Packed</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Warmth / breathability</span>
          <select name="warmthLevel" defaultValue="" className="border rounded px-3 py-2">
            <option value="">Not sure / skip</option>
            <option value="1">1 - Lightest, most breathable</option>
            <option value="2">2 - Light</option>
            <option value="3">3 - Medium</option>
            <option value="4">4 - Heavy</option>
            <option value="5">5 - Heaviest, hottest to wear</option>
          </select>
        </label>

        <label className="flex items-center gap-2">
          <input type="checkbox" name="standalone" />
          <span>This is a complete outfit on its own (e.g. thobe, dress, abaya)</span>
        </label>

        <button
          type="submit"
          className="bg-black text-white rounded px-4 py-2 mt-2"
        >
          Save item
        </button>
      </form>
    </div>
  );
}
