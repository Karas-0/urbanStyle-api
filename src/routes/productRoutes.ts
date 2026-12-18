import { Router } from 'express';
import {
  getProducts,
  getAllProductsAdmin,
  getProductById,
  getFeaturedProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadImage,
  deleteImage,
  getVariants,
  createVariant,
  updateVariant,
  deleteVariant,
  upload,
} from '../controllers/productController';
import { requireAuth } from '../middlewares/auth';

const router = Router();

// ── Static routes MUST come before /:id to avoid param conflicts ──

// Public
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);

// Admin (must be before /:id)
router.get('/admin/all', requireAuth, getAllProductsAdmin);
router.post('/', requireAuth, upload.array('images', 10), createProduct);

// Dynamic param routes
router.get('/:id', getProductById);
router.put('/:id', requireAuth, upload.array('images', 10), updateProduct);
router.delete('/:id', requireAuth, deleteProduct);

// Variants
router.get('/:id/variants', getVariants);
router.post('/:id/variants', requireAuth, createVariant);
router.put('/:id/variants/:variantId', requireAuth, updateVariant);
router.delete('/:id/variants/:variantId', requireAuth, deleteVariant);

// Image management
router.post('/:id/images', requireAuth, upload.single('image'), uploadImage);
router.delete('/:id/images/:imageId', requireAuth, deleteImage);

export default router;
