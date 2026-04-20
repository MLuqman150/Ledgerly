'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Tags, Plus, Edit2, Trash2 } from 'lucide-react';

const categorySchema = z.object({
  name: z.string().min(2, "Category name is required"),
});
type CategoryForm = z.infer<typeof categorySchema>;

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await apiClient.get('/categories')).data
  });

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<CategoryForm>({
    resolver: zodResolver(categorySchema),
  });

  const createMutation = useMutation({
    mutationFn: async (data: CategoryForm) => (await apiClient.post('/categories', data)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setIsAdding(false);
      reset();
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: CategoryForm }) => (await apiClient.patch(`/categories/${id}`, data)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setEditingId(null);
      reset();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => (await apiClient.delete(`/categories/${id}`)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    }
  });

  const onSubmit = (data: CategoryForm) => {
    if (editingId) {
      updateMutation.mutate({ id: editingId, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const startEditing = (cat: any) => {
    setEditingId(cat.id);
    setIsAdding(true);
    setValue('name', cat.name);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setIsAdding(false);
    reset();
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="font-manrope text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-sm text-foreground-muted">Organize your income and expenses</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setEditingId(null); reset(); }}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dim text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md shadow-primary/20"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {isAdding && (
         <div className="bg-card p-6 rounded-2xl shadow-ambient mb-6">
            <h2 className="font-manrope text-lg font-bold mb-4">{editingId ? 'Edit Category' : 'Create Category'}</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="flex items-start gap-4">
               <div className="flex flex-col gap-1.5 flex-1">
                  <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Category Name</label>
                  <input type="text" {...register('name')} className="bg-surface px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Groceries" />
                  {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
               </div>

               <div className="flex gap-2 items-end h-[68px]">
                 <button type="button" onClick={cancelEditing} className="px-5 py-2.5 text-sm font-medium text-foreground-muted hover:bg-surface rounded-xl transition-all">Cancel</button>
                 <button type="submit" disabled={createMutation.isPending || updateMutation.isPending} className="bg-secondary hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
                    {editingId ? 'Update' : 'Save'}
                 </button>
               </div>
            </form>
         </div>
      )}

      {isLoading ? (
        <div className="text-sm text-foreground-muted">Loading categories...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories?.map((cat: any) => (
            <div key={cat.id} className="bg-card p-5 rounded-2xl shadow-ambient flex items-center justify-between border border-transparent hover:border-surface transition-all group">
               <div className="flex items-center gap-3">
                 <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                   <Tags size={20} />
                 </div>
                 <h3 className="font-semibold text-foreground">{cat.name}</h3>
               </div>
               
               {/* Controls */}
               <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button onClick={() => startEditing(cat)} className="p-2 text-foreground-muted hover:text-primary hover:bg-surface rounded-lg transition-all" title="Edit">
                   <Edit2 size={16} />
                 </button>
                 <button onClick={() => deleteMutation.mutate(cat.id)} className="p-2 text-foreground-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                   <Trash2 size={16} />
                 </button>
               </div>
            </div>
          ))}

          {categories?.length === 0 && !isAdding && (
            <div className="col-span-3 text-center py-12 text-foreground-muted">
               <p>No categories found. Tracking starts with great organization!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
