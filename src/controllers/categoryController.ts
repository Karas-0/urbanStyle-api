import { Request, Response } from 'express';
import * as categoryService from '../services/categoryService';
import type { Gender } from '../types';

export async function getCategories(req: Request, res: Response): Promise<void> {
  try {
    const { gender } = req.query as { gender?: string };
    const categories = await categoryService.getAllCategories(gender as Gender | undefined);
    res.json({ success: true, data: categories });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch categories' });
  }
}

export async function createCategory(req: Request, res: Response): Promise<void> {
  try {
    const { name, gender } = req.body as { name?: string; gender?: string };
    if (!name?.trim()) {
      res.status(400).json({ success: false, error: 'Category name is required' });
      return;
    }
    const category = await categoryService.createCategory(name.trim(), gender as Gender | undefined);
    res.status(201).json({ success: true, data: category });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create category';
    res.status(500).json({ success: false, error: message });
  }
}

export async function deleteCategory(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params as { id: string };
    await categoryService.deleteCategoryById(id);
    res.status(204).send();
  } catch {
    res.status(500).json({ success: false, error: 'Failed to delete category' });
  }
}
