import { useState } from "react";
import { type Product, type InsertOrder } from "@shared/routes";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateOrder } from "@/hooks/use-orders";
import { Badge } from "@/components/ui/badge";
import { Loader2, ShoppingCart, Check } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

const orderFormSchema = z.object({
  customerName: z.string().min(2, "Le nom est requis"),
  customerPhone: z.string().min(8, "Numéro de téléphone invalide"),
  quantity: z.coerce.number().min(1, "Minimum 1 article"),
  message: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderFormSchema>;

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const createOrder = useCreateOrder();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      quantity: 1,
      message: "",
    },
  });

  const onSubmit = (data: OrderFormValues) => {
    const orderData: InsertOrder = {
      ...data,
      productId: product.id,
      productName: product.name,
    };
    
    createOrder.mutate(orderData, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };

  return (
    <div className="group relative bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-black/40">
        {!product.inStock && (
          <div className="absolute top-2 right-2 z-10">
            <Badge variant="destructive" className="font-bold">Rupture de stock</Badge>
          </div>
        )}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">{product.category}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase">Prix</span>
            <span className="text-lg font-bold text-white font-mono">
              {product.price.toLocaleString('fr-FR')} FCFA
            </span>
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button 
                disabled={!product.inStock}
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-lg shadow-primary/20"
              >
                {product.inStock ? "Commander" : "Indisponible"}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6 text-primary" />
                  Commander
                </DialogTitle>
                <DialogDescription>
                  Remplissez ce formulaire pour commander <strong>{product.name}</strong>.
                  Nous vous contacterons pour confirmer.
                </DialogDescription>
              </DialogHeader>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Votre Nom</Label>
                        <FormControl>
                          <Input placeholder="Jean Dupont" {...field} className="bg-background/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Téléphone</Label>
                        <FormControl>
                          <Input placeholder="07 00 00 00" {...field} className="bg-background/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Quantité</Label>
                        <FormControl>
                          <Input type="number" min="1" {...field} className="bg-background/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Message (optionnel)</Label>
                        <FormControl>
                          <Textarea placeholder="Précisions sur la commande..." {...field} className="bg-background/50 border-white/10" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={createOrder.isPending}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 text-lg"
                  >
                    {createOrder.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      "Confirmer la commande"
                    )}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
