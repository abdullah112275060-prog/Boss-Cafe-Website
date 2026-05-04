import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Image } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdmin } from "@/context/AdminContext";
import { MenuItem, Category } from "@/data/menuData";

const categories: Category[] = ["Burgers", "Drinks", "Deals", "Desserts", "Sides"];

const schema = z.object({
  name: z.string().min(2, "Name required"),
  description: z.string().min(5, "Description required"),
  price: z.number({ invalid_type_error: "Enter a valid price" }).positive("Price must be positive"),
  category: z.enum(["Burgers", "Drinks", "Deals", "Desserts", "Sides"]),
  imageUrl: z.string().url("Enter a valid image URL"),
});
type FormData = z.infer<typeof schema>;

export default function MenuManager() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useAdmin();
  const [filterCat, setFilterCat] = useState<Category | "All">("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | number | null>(null);

  const filtered = filterCat === "All" ? menuItems : menuItems.filter((i) => i.category === filterCat);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { category: "Burgers" },
  });

  const openAdd = () => {
    setEditItem(null);
    reset({ name: "", description: "", price: undefined, category: "Burgers", imageUrl: "" });
    setModalOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    reset({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      imageUrl: item.imageUrl,
    });
    setValue("category", item.category);
    setModalOpen(true);
  };

  const onSubmit = (data: FormData) => {
    if (editItem) {
      updateMenuItem({ ...editItem, ...data });
    } else {
      addMenuItem(data);
    }
    setModalOpen(false);
    reset();
  };

  const confirmDelete = (id: string | number) => {
    deleteMenuItem(id);
    setDeleteConfirm(null);
  };

  return (
    <div data-testid="page-menu-manager">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Menu Manager</h1>
          <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>{menuItems.length} total items</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer hover:scale-105 transition-transform"
          style={{ backgroundColor: "var(--theme-primary)" }}
          data-testid="button-add-menu-item"
        >
          <Plus size={16} /> Add New Item
        </button>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-5" data-testid="menu-manager-filter">
        {(["All", ...categories] as (Category | "All")[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className="px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
            style={{
              backgroundColor: filterCat === cat ? "var(--theme-primary)" : "transparent",
              color: filterCat === cat ? "white" : "var(--theme-text)",
              border: `1.5px solid ${filterCat === cat ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`,
            }}
            data-testid={`button-filter-${cat.toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      <div
        className="rounded-2xl shadow-sm overflow-hidden"
        style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="menu-items-table">
            <thead>
              <tr style={{ backgroundColor: "rgba(0,0,0,0.02)", borderBottom: "1.5px solid rgba(0,0,0,0.06)" }}>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide opacity-50" style={{ color: "var(--theme-text)" }}>Item</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wide opacity-50" style={{ color: "var(--theme-text)" }}>Category</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wide opacity-50" style={{ color: "var(--theme-text)" }}>Price</th>
                <th className="text-right px-5 py-3 text-xs font-bold uppercase tracking-wide opacity-50" style={{ color: "var(--theme-text)" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b last:border-b-0"
                  style={{ borderColor: "rgba(0,0,0,0.05)" }}
                  data-testid={`menu-row-${item.id}`}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                      />
                      <div>
                        <div className="font-semibold" style={{ color: "var(--theme-secondary)" }}>{item.name}</div>
                        <div className="text-xs opacity-40 line-clamp-1 max-w-[200px]" style={{ color: "var(--theme-text)" }}>{item.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: "var(--theme-primary)" + "15", color: "var(--theme-primary)" }}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-black text-sm" style={{ color: "var(--theme-secondary)" }}>
                    PKR {item.price.toLocaleString()}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(item)}
                        className="p-1.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: "var(--theme-accent)" + "20", color: "var(--theme-secondary)" }}
                        data-testid={`button-edit-${item.id}`}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(item.id)}
                        className="p-1.5 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: "rgba(230,57,70,0.1)", color: "var(--theme-primary)" }}
                        data-testid={`button-delete-${item.id}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-testid="modal-menu-item"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setModalOpen(false)} />
            <motion.div
              className="relative w-full max-w-md rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]"
              style={{ backgroundColor: "white" }}
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
                <h2 className="font-black" style={{ color: "var(--theme-secondary)" }}>
                  {editItem ? "Edit Item" : "Add New Item"}
                </h2>
                <button onClick={() => setModalOpen(false)} className="opacity-40 hover:opacity-70 cursor-pointer" data-testid="button-close-modal">
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Name</label>
                  <input
                    {...register("name")}
                    className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                    style={{ border: `1.5px solid ${errors.name ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)" }}
                    data-testid="input-item-name"
                  />
                  {errors.name && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Description</label>
                  <textarea
                    {...register("description")}
                    rows={2}
                    className="w-full px-3 py-2.5 rounded-xl text-sm outline-none resize-none"
                    style={{ border: `1.5px solid ${errors.description ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)" }}
                    data-testid="input-item-description"
                  />
                  {errors.description && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.description.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Price (PKR)</label>
                    <input
                      {...register("price", { valueAsNumber: true })}
                      type="number"
                      className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                      style={{ border: `1.5px solid ${errors.price ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)" }}
                      data-testid="input-item-price"
                    />
                    {errors.price && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.price.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Category</label>
                    <select
                      {...register("category")}
                      className="w-full px-3 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
                      style={{ border: "1.5px solid rgba(0,0,0,0.12)", color: "var(--theme-secondary)", backgroundColor: "white" }}
                      data-testid="select-item-category"
                    >
                      {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>
                    <Image size={12} className="inline mr-1" />Image URL
                  </label>
                  <input
                    {...register("imageUrl")}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                    style={{ border: `1.5px solid ${errors.imageUrl ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)" }}
                    data-testid="input-item-image"
                  />
                  {errors.imageUrl && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.imageUrl.message}</p>}
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                    style={{ border: "1.5px solid rgba(0,0,0,0.12)", color: "var(--theme-secondary)" }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
                    style={{ backgroundColor: "var(--theme-primary)" }}
                    data-testid="button-save-item"
                  >
                    {editItem ? "Save Changes" : "Add Item"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-testid="modal-delete-confirm"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setDeleteConfirm(null)} />
            <motion.div
              className="relative w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center"
              style={{ backgroundColor: "white" }}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "rgba(230,57,70,0.1)" }}
              >
                <Trash2 size={22} style={{ color: "var(--theme-primary)" }} />
              </div>
              <h3 className="font-black text-lg mb-2" style={{ color: "var(--theme-secondary)" }}>Delete Item?</h3>
              <p className="text-sm opacity-60 mb-6" style={{ color: "var(--theme-text)" }}>This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                  style={{ border: "1.5px solid rgba(0,0,0,0.12)", color: "var(--theme-secondary)" }}
                  data-testid="button-cancel-delete"
                >
                  Cancel
                </button>
                <button
                  onClick={() => confirmDelete(deleteConfirm)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  data-testid="button-confirm-delete"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
