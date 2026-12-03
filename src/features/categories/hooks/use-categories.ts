import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/category.service';

export function useCategories() {
  return useQuery({
    queryKey: ['categories', 'list'],
    queryFn: () => categoryService.getAll({ page: 1, limit: 100 }),
    staleTime: 5 * 60 * 1000
  });
}
