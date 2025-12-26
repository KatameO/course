import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { disciplinesApi } from '@/api/disciplines';
import type { CreateDisciplineDto, UpdateDisciplineDto } from '@/types';

export const useDisciplines = () => {
  return useQuery({
    queryKey: ['disciplines'],
    queryFn: disciplinesApi.getAll,
  });
};

export const useDiscipline = (id: number) => {
  return useQuery({
    queryKey: ['disciplines', id],
    queryFn: () => disciplinesApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateDiscipline = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDisciplineDto) => disciplinesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['disciplines'] });
    },
  });
};

export const useUpdateDiscipline = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateDisciplineDto }) =>
      disciplinesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['disciplines'] });
    },
  });
};

export const useDeleteDiscipline = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => disciplinesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['disciplines'] });
    },
  });
};
