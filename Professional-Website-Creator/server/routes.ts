
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    // Seed Products
    await storage.createProduct({
      name: "Pneus Michelin Primacy 4",
      description: "Pneus haute performance, adhérence exceptionnelle sur sol mouillé et longévité accrue. Idéal pour berlines et SUV.",
      price: 85000,
      imageUrl: "https://images.unsplash.com/photo-1578844251758-2f71da645217?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      category: "Pneus",
      inStock: true
    });
    await storage.createProduct({
      name: "Batterie VARTA Blue Dynamic",
      description: "Batterie fiable et puissante pour tous types de véhicules. Démarrage sûr même par temps froid.",
      price: 65000,
      imageUrl: "https://images.unsplash.com/photo-1623533446014-996502157078?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      category: "Batterie",
      inStock: true
    });
    await storage.createProduct({
      name: "Huile Moteur Total Quartz 9000",
      description: "Huile synthétique 5W40 pour moteurs essence et diesel. Protection optimale contre l'usure.",
      price: 25000,
      imageUrl: "https://images.unsplash.com/photo-1626079374026-66f68c7ee839?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      category: "Huile",
      inStock: true
    });
    await storage.createProduct({
      name: "Amortisseurs Avant (Paire)",
      description: "Amortisseurs renforcés pour une conduite confortable et une meilleure tenue de route sur les routes du Gabon.",
      price: 120000,
      imageUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      category: "Suspension",
      inStock: true
    });
    await storage.createProduct({
      name: "Kit de Freinage Complet",
      description: "Disques et plaquettes de frein haute qualité pour une sécurité maximale.",
      price: 95000,
      imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ed5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      category: "Freinage",
      inStock: true
    });
    await storage.createProduct({
      name: "Filtre à Air Sport",
      description: "Filtre à air haute performance lavable pour une meilleure admission d'air.",
      price: 15000,
      imageUrl: "https://images.unsplash.com/photo-1527383214149-32c087504440?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      category: "Filtres",
      inStock: true
    });

    // Seed Gallery
    await storage.createGalleryItem({
      title: "Notre Atelier",
      type: "image",
      url: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    });
    await storage.createGalleryItem({
      title: "Stock de Pièces",
      type: "image",
      url: "https://images.unsplash.com/photo-1530046339160-ce3e41600f2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    });
    await storage.createGalleryItem({
      title: "Service Client",
      type: "image",
      url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed Database on startup
  seedDatabase().catch(console.error);

  // Products
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }
    res.json(product);
  });

  // Gallery
  app.get(api.gallery.list.path, async (req, res) => {
    const items = await storage.getGalleryItems();
    res.json(items);
  });

  // Orders
  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      // In a real app, we would send an email here using a service like SendGrid/Mailgun
      console.log(`New Order Received: ${order.productName} for ${order.customerName} (${order.customerPhone})`);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Contact
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      // In a real app, send notification email
      console.log(`New Contact Message from ${message.name}: ${message.message}`);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
