import { useQuery } from '@tanstack/react-query';
import { brandService } from '../services/brand.service';

export function useBrands() {
  return useQuery({
    queryKey: ['brands', 'list'],
    queryFn: () => brandService.getAll({ page: 1, limit: 100 }),
    staleTime: 5 * 60 * 1000
  });
}
