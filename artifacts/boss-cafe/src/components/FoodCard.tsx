import { Plus } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

interface FoodCardProps {
  item: MenuItem;
}

export default function FoodCard({ item }: FoodCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAdd = () => {
    addToCart(item);
    toast({
      title: "Added to cart",
      description: `${item.name} added successfully`,
      duration: 2000,
    });
  };

  return (
    <div
      className="rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col"
      style={{ backgroundColor: "white", border: "1px solid rgba(0,0,0,0.06)" }}
      data-testid={`card-product-${item.id}`}
    >
      <div className="relative overflow-hidden h-44">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full"
          style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
          data-testid={`text-price-${item.id}`}
        >
          PKR {item.price.toLocaleString()}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3
          className="font-bold text-base mb-1 line-clamp-1"
          style={{ color: "var(--theme-secondary)" }}
          data-testid={`text-name-${item.id}`}
        >
          {item.name}
        </h3>
        <p
          className="text-xs leading-relaxed flex-1 line-clamp-2 mb-3"
          style={{ color: "rgba(0,0,0,0.5)" }}
          data-testid={`text-description-${item.id}`}
        >
          {item.description}
        </p>
        <button
          onClick={handleAdd}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          style={{ backgroundColor: "var(--theme-primary)" }}
          data-testid={`button-add-to-cart-${item.id}`}
        >
          <Plus size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
