import { Request, Response } from 'express';
import multer from 'multer';
import * as productService from '../services/productService';
import * as variantService from '../services/variantService';
import * as uploadService from '../services/uploadService';
import type { Gender } from '../types';

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type "${file.mimetype}". Allowed: JPEG, PNG, WebP.`));
    }
  },
});

// ── PUBLIC ENDPOINTS ────────────────────────────────────────

export async function getProducts(req: Request, res: Response): Promise<void> {
  try {
    const { category, gender, featured, search, minPrice, maxPrice } =
      req.query as Record<string, string | undefined>;

    const products = await productService.getAllProducts({
      category,
      gender,
      featured: featured === 'true' ? true : featured === 'false' ? false : undefined,
      available: true,
      search,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    });

    res.json({ success: true, data: products });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch products' });
  }
}

export async function getProductById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const product = await productService.getProductById(id);
    if (!product) {
      res.status(404).json({ success: false, error: 'Product not found' });
      return;
    }
    res.json({ success: true, data: product });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch product' });
  }
}

export async function getFeaturedProducts(_req: Request, res: Response): Promise<void> {
  try {
    const products = await productService.getFeaturedProducts(8);
    res.json({ success: true, data: products });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch featured products' });
  }
}

// ── ADMIN ENDPOINTS ─────────────────────────────────────────

export async function getAllProductsAdmin(req: Request, res: Response): Promise<void> {
  try {
    const { category, gender, featured, search, minPrice, maxPrice } =
      req.query as Record<string, string | undefined>;

    const products = await productService.getAllProducts({
      category,
      gender,
      featured: featured === 'true' ? true : featured === 'false' ? false : undefined,
      search,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    });

    res.json({ success: true, data: products });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch products' });
  }
}

export async function createProduct(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body as {
      name?: string;
      description?: string;
      price?: string;
      original_price?: string;
      category_id?: string;
      gender?: string;
      is_featured?: string;
      is_available?: string;
    };

    if (!body.name?.trim() || !body.description?.trim() || !body.price) {
      res.status(400).json({ success: false, error: 'name, description and price are required' });
      return;
    }

    const price = parseFloat(body.price);
    if (isNaN(price) || price < 0) {
      res.status(400).json({ success: false, error: 'Price must be a non-negative number' });
      return;
    }

    const original_price = body.original_price ? parseFloat(body.original_price) : null;
    if (original_price !== null && isNaN(original_price)) {
      res.status(400).json({ success: false, error: 'Original price must be a number' });
      return;
    }

    const product = await productService.createProduct({
      name: body.name.trim(),
      slug: body.name.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      description: body.description.trim(),
      price,
      original_price,
      category_id: body.category_id || null,
      gender: (body.gender as Gender) || null,
      is_featured: body.is_featured === 'true',
      is_available: body.is_available !== 'false',
    });

    // Handle image uploads if provided
    const files = req.files as Express.Multer.File[] | undefined;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const imageUrl = await uploadService.uploadProductImage(
          file.buffer,
          file.mimetype,
          file.originalname
        );
        await productService.addProductImage(product.id, imageUrl, i, i === 0);
      }
    }

    const full = await productService.getProductById(product.id);
    res.status(201).json({ success: true, data: full });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create product';
    res.status(500).json({ success: false, error: message });
  }
}

export async function updateProduct(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    const existing = await productService.getProductById(id);
    if (!existing) {
      res.status(404).json({ success: false, error: 'Product not found' });
      return;
    }

    const body = req.body as {
      name?: string;
      description?: string;
      price?: string;
      original_price?: string;
      category_id?: string;
      gender?: string;
      is_featured?: string;
      is_available?: string;
    };

    const updates: Record<string, unknown> = {};
    if (body.name) updates['name'] = body.name.trim();
    if (body.description) updates['description'] = body.description.trim();
    if (body.price) {
      const price = parseFloat(body.price);
      if (!isNaN(price) && price >= 0) updates['price'] = price;
    }
    if (body.original_price !== undefined) {
      updates['original_price'] = body.original_price ? parseFloat(body.original_price) : null;
    }
    if (body.category_id !== undefined) updates['category_id'] = body.category_id || null;
    if (body.gender !== undefined) updates['gender'] = body.gender || null;
    if (body.is_featured !== undefined) updates['is_featured'] = body.is_featured === 'true';
    if (body.is_available !== undefined) updates['is_available'] = body.is_available !== 'false';

    // Handle image uploads
    const files = req.files as Express.Multer.File[] | undefined;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const imageUrl = await uploadService.uploadProductImage(
          file.buffer,
          file.mimetype,
          file.originalname
        );
        await productService.addProductImage(id, imageUrl, existing.images.length + i, existing.images.length === 0 && i === 0);
      }
    }

    const product = await productService.updateProduct(id, updates);
    const full = await productService.getProductById(product.id);
    res.json({ success: true, data: full });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update product';
    res.status(500).json({ success: false, error: message });
  }
}

export async function deleteProduct(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    const existing = await productService.getProductById(id);
    if (!existing) {
      res.status(404).json({ success: false, error: 'Product not found' });
      return;
    }

    // Delete images from storage
    for (const img of existing.images) {
      await uploadService.deleteProductImage(img.image_url).catch(() => { });
    }

    await productService.deleteProduct(id);
    res.status(204).send();
  } catch {
    res.status(500).json({ success: false, error: 'Failed to delete product' });
  }
}

// ── IMAGE MANAGEMENT ─────────────────────────────────────────

export async function uploadImage(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const { is_primary, display_order } = req.body as { is_primary?: string; display_order?: string };

    if (!req.file) {
      res.status(400).json({ success: false, error: 'No image file provided' });
      return;
    }

    const imageUrl = await uploadService.uploadProductImage(
      req.file.buffer,
      req.file.mimetype,
      req.file.originalname
    );

    const image = await productService.addProductImage(
      id,
      imageUrl,
      display_order ? parseInt(display_order) : 0,
      is_primary === 'true'
    );

    res.status(201).json({ success: true, data: image });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to upload image';
    res.status(500).json({ success: false, error: message });
  }
}

export async function deleteImage(req: Request, res: Response): Promise<void> {
  try {
    const { imageId } = req.params as { imageId: string };
    const { imageUrl } = req.body as { imageUrl?: string };

    if (imageUrl) {
      await uploadService.deleteProductImage(imageUrl).catch(() => { });
    }

    await productService.deleteProductImage(imageId);
    res.status(204).send();
  } catch {
    res.status(500).json({ success: false, error: 'Failed to delete image' });
  }
}

// ── VARIANT MANAGEMENT ───────────────────────────────────────

export async function getVariants(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const variants = await variantService.getVariantsByProduct(id);
    res.json({ success: true, data: variants });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch variants' });
  }
}

export async function createVariant(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    const body = req.body as {
      size?: string;
      color?: string;
      sku?: string;
      stock_quantity?: string | number;
      is_available?: string;
    };

    if (!body.size?.trim() || !body.color?.trim()) {
      res.status(400).json({ success: false, error: 'size and color are required' });
      return;
    }

    const stock_quantity = Number(body.stock_quantity ?? 0);
    if (isNaN(stock_quantity) || stock_quantity < 0) {
      res.status(400).json({ success: false, error: 'stock_quantity must be a non-negative number' });
      return;
    }

    const variant = await variantService.createVariant({
      product_id: id,
      size: body.size.trim().toUpperCase(),
      color: body.color.trim(),
      sku: body.sku?.trim() || null,
      stock_quantity,
      is_available: body.is_available !== 'false',
    });

    res.status(201).json({ success: true, data: variant });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create variant';
    res.status(500).json({ success: false, error: message });
  }
}

export async function updateVariant(req: Request, res: Response): Promise<void> {
  try {
    const { variantId } = req.params as { variantId: string };
    const body = req.body as {
      size?: string;
      color?: string;
      sku?: string;
      stock_quantity?: string | number;
      is_available?: string;
    };

    const updates: Record<string, unknown> = {};
    if (body.size) updates['size'] = body.size.trim().toUpperCase();
    if (body.color) updates['color'] = body.color.trim();
    if (body.sku !== undefined) updates['sku'] = body.sku?.trim() || null;
    if (body.stock_quantity !== undefined) {
      const qty = Number(body.stock_quantity);
      if (!isNaN(qty) && qty >= 0) updates['stock_quantity'] = qty;
    }
    if (body.is_available !== undefined) updates['is_available'] = body.is_available !== 'false';

    const variant = await variantService.updateVariant(variantId, updates);
    res.json({ success: true, data: variant });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update variant';
    res.status(500).json({ success: false, error: message });
  }
}

export async function deleteVariant(req: Request, res: Response): Promise<void> {
  try {
    const { variantId } = req.params as { variantId: string };
    await variantService.deleteVariant(variantId);
    res.status(204).send();
  } catch {
    res.status(500).json({ success: false, error: 'Failed to delete variant' });
  }
}
