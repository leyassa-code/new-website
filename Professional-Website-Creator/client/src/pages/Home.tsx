import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Wrench, Zap, ThumbsUp } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { useGallery } from "@/hooks/use-gallery";
import { Button } from "@/components/ui/button";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: gallery, isLoading: galleryLoading } = useGallery();

  // Featured products (take first 4)
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* dark luxury car mechanic workshop garage */}
          <img 
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop" 
            alt="Atelier Cleman Auto" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        </div>

        <div className="container relative z-10 px-4 md:px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-block">
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-bold uppercase tracking-widest">
                Expertise & Qualité
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter leading-tight text-white">
              VOTRE PARTENAIRE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">AUTOMOBILE</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
              Spécialiste en pièces automobiles et services mécaniques à Franceville et Lastourville. 
              La qualité que votre véhicule mérite.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-14 rounded-full text-lg shadow-lg shadow-primary/25">
                  Commander
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-white/20 hover:bg-white/10 text-white h-14 rounded-full px-8 text-lg backdrop-blur-sm">
                  Nous contacter
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ADVANTAGES SECTION */}
      <section className="py-20 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Qualité Garantie", desc: "Pièces d'origine et certifiées pour votre sécurité." },
              { icon: Zap, title: "Service Rapide", desc: "Interventions et livraisons dans les plus brefs délais." },
              { icon: ThumbsUp, title: "Prix Compétitifs", desc: "Le meilleur rapport qualité/prix de la région." },
              { icon: Wrench, title: "Expertise Technique", desc: "Une équipe de professionnels à votre écoute." },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-background/50 border border-white/5 hover:border-primary/30 transition-colors"
              >
                <div className="p-4 rounded-full bg-primary/10 text-primary mb-4">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 blur-3xl rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Notre Boutique</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Derniers Arrivages</h2>
            </div>
            <Link href="/products">
              <Button variant="link" className="text-white hover:text-primary hidden md:flex">
                Voir tout le catalogue <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-[400px] rounded-xl bg-card animate-pulse border border-border" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/products">
              <Button variant="outline" className="w-full">Voir tout le catalogue</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="py-24 bg-black/50 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">En Images</span>
          <h2 className="text-4xl font-bold text-white mt-2">Notre Atelier</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {galleryLoading ? (
            [1, 2, 3, 4].map((i) => <div key={i} className="aspect-square bg-card animate-pulse" />)
          ) : (
             // If no gallery items, show placeholders
             (gallery && gallery.length > 0 ? gallery.slice(0, 4) : [
               { id: 1, url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&auto=format&fit=crop", title: "Car 1" },
               { id: 2, url: "https://images.unsplash.com/photo-1532581140115-cae320c40135?w=800&auto=format&fit=crop", title: "Mechanic" },
               { id: 3, url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop", title: "Engine" },
               { id: 4, url: "https://images.unsplash.com/photo-1507767980911-0a6934c54091?w=800&auto=format&fit=crop", title: "Tires" }
             ]).map((item: any) => (
              <div key={item.id} className="relative aspect-square group overflow-hidden cursor-pointer">
                <img 
                  src={item.url} 
                  alt={item.title || "Gallery image"} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold tracking-widest border border-white px-4 py-2 uppercase text-sm">Voir</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
        
        <div className="container relative z-10 px-4">
          <h2 className="text-4xl md:text-6xl font-black italic text-white mb-6">
            BESOIN D'UNE PIÈCE SPÉCIFIQUE ?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Contactez-nous directement. Notre équipe trouvera la solution adaptée à votre véhicule.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 font-bold px-10 h-16 rounded-full text-lg shadow-xl">
              Nous Contacter
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
