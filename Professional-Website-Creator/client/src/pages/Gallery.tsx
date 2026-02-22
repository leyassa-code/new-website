import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useGallery } from "@/hooks/use-gallery";
import { Play } from "lucide-react";

export default function Gallery() {
  const { data: items, isLoading } = useGallery();

  // Fallback data if API returns empty during dev
  const galleryItems = items && items.length > 0 ? items : [
    { id: 1, type: 'image', url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200", title: "Atelier Principal" },
    { id: 2, type: 'image', url: "https://images.unsplash.com/photo-1532581140115-cae320c40135?w=1200", title: "Diagnostic Moteur" },
    { id: 3, type: 'image', url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200", title: "Stock de Pièces" },
    { id: 4, type: 'image', url: "https://images.unsplash.com/photo-1507767980911-0a6934c54091?w=1200", title: "Service Pneu" },
    { id: 5, type: 'image', url: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=1200", title: "Réparation Rapide" },
    { id: 6, type: 'image', url: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200", title: "Service Premium" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-12 bg-card border-b border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-black italic text-white mb-4">GALERIE</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Plongez au cœur de notre atelier et découvrez notre expertise en action.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-video bg-card/50 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item: any) => (
              <div key={item.id} className="group relative rounded-xl overflow-hidden cursor-pointer border border-border/50">
                <div className="aspect-video">
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 ml-1" />
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-0 left-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <span className="text-primary text-sm uppercase font-bold tracking-wider">
                    {item.type === 'video' ? 'Vidéo' : 'Photo'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
