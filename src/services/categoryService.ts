import { supabaseAdmin } from '../config/supabase';
import type { Category, Gender } from '../types';

export async function getAllCategories(gender?: Gender): Promise<Category[]> {
  let query = supabaseAdmin
    .from('categories')
    .select('*')
    .order('name', { ascending: true });

  if (gender) {
    query = query.eq('gender', gender);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data as Category[];
}

export async function getCategoryById(id: string): Promise<Category | null> {
  const { data, error } = await supabaseAdmin
    .from('categories')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  return data as Category;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { data, error } = await supabaseAdmin
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  return data as Category;
}

export async function createCategory(name: string, gender?: Gender): Promise<Category> {
  const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  const { data, error } = await supabaseAdmin
    .from('categories')
    .insert({ name, slug, gender })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Category;
}

export async function deleteCategoryById(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('categories')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}
