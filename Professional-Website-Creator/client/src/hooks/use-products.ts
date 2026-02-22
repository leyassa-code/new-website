import { useQuery } from "@tanstack/react-query";
import { api, type Product } from "@shared/routes";

export function useProducts() {
  return useQuery({
    queryKey: [api.products.list.path],
    queryFn: async () => {
      const res = await fetch(api.products.list.path);
      if (!res.ok) throw new Error("Impossible de charger les produits");
      return api.products.list.responses[200].parse(await res.json());
    },
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: [api.products.get.path, id],
    queryFn: async () => {
      // In a real app we'd use buildUrl here, but for simple ID replacement:
      const path = api.products.get.path.replace(":id", id.toString());
      const res = await fetch(path);
      if (!res.ok) throw new Error("Produit introuvable");
      return api.products.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}
