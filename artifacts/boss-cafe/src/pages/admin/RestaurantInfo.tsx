import { useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdmin, RestaurantInfo as RestaurantInfoType } from "@/context/AdminContext";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(1, "Required"),
  tagline: z.string().min(1, "Required"),
  address: z.string().min(1, "Required"),
  phone: z.string().min(1, "Required"),
  email: z.string().email("Valid email required"),
  hours: z.string().min(1, "Required"),
  facebook: z.string().url("Valid URL required").or(z.literal("")),
  instagram: z.string().url("Valid URL required").or(z.literal("")),
  twitter: z.string().url("Valid URL required").or(z.literal("")),
});

interface FieldConfig {
  key: keyof RestaurantInfoType;
  label: string;
  placeholder: string;
  type?: string;
}

const fields: FieldConfig[] = [
  { key: "name", label: "Restaurant Name", placeholder: "Boss Cafe" },
  { key: "tagline", label: "Tagline", placeholder: "Taste the Difference" },
  { key: "address", label: "Address", placeholder: "Main Boulevard, Gulberg III, Lahore" },
  { key: "phone", label: "Phone", placeholder: "+92 42 3571 0000", type: "tel" },
  { key: "email", label: "Email", placeholder: "hello@bosscafe.pk", type: "email" },
  { key: "hours", label: "Opening Hours", placeholder: "Mon–Sun: 11:00 AM – 1:00 AM" },
  { key: "facebook", label: "Facebook URL", placeholder: "https://facebook.com/bosscafe", type: "url" },
  { key: "instagram", label: "Instagram URL", placeholder: "https://instagram.com/bosscafe", type: "url" },
  { key: "twitter", label: "Twitter/X URL", placeholder: "https://twitter.com/bosscafe", type: "url" },
];

export default function RestaurantInfo() {
  const { restaurantInfo, updateRestaurantInfo } = useAdmin();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<RestaurantInfoType>({
    resolver: zodResolver(schema),
    defaultValues: restaurantInfo,
  });

  useEffect(() => {
    reset(restaurantInfo);
  }, [restaurantInfo, reset]);

  const onSubmit = (data: RestaurantInfoType) => {
    updateRestaurantInfo(data);
    toast({
      title: "Restaurant info updated",
      description: "Changes are now live across the website.",
      duration: 3000,
    });
    reset(data);
  };

  return (
    <div data-testid="page-restaurant-info">
      <div className="mb-8">
        <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Restaurant Info</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>
          Changes apply live across the entire website
        </p>
      </div>

      <motion.div
        className="rounded-2xl shadow-sm overflow-hidden max-w-2xl"
        style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>
            General Details
          </h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5" data-testid="restaurant-info-form">
          {fields.map((field) => (
            <div key={field.key}>
              <label
                className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60"
                style={{ color: "var(--theme-text)" }}
              >
                {field.label}
              </label>
              <input
                {...register(field.key)}
                type={field.type || "text"}
                placeholder={field.placeholder}
                className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                style={{
                  border: `1.5px solid ${errors[field.key] ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`,
                  backgroundColor: "white",
                  color: "var(--theme-secondary)",
                }}
                data-testid={`input-info-${field.key}`}
              />
              {errors[field.key] && (
                <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>
                  {errors[field.key]?.message}
                </p>
              )}
            </div>
          ))}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset(restaurantInfo)}
              disabled={!isDirty}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold cursor-pointer disabled:opacity-40 transition-all"
              style={{ border: "1.5px solid rgba(0,0,0,0.12)", color: "var(--theme-secondary)" }}
              data-testid="button-reset-info"
            >
              Reset
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer hover:scale-[1.02] transition-transform"
              style={{ backgroundColor: "var(--theme-primary)" }}
              data-testid="button-save-info"
            >
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
