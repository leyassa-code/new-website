import { useQuery } from "@tanstack/react-query";
import { api, type GalleryItem } from "@shared/routes";

export function useGallery() {
  return useQuery({
    queryKey: [api.gallery.list.path],
    queryFn: async () => {
      const res = await fetch(api.gallery.list.path);
      if (!res.ok) throw new Error("Impossible de charger la galerie");
      return api.gallery.list.responses[200].parse(await res.json());
    },
  });
}
