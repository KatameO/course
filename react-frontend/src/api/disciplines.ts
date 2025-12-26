import axios from '@/lib/axios';
import type { Discipline, CreateDisciplineDto, UpdateDisciplineDto } from '@/types';

export const disciplinesApi = {
  getAll: async (): Promise<Discipline[]> => {
    const response = await axios.get<Discipline[]>('/disciplines');
    return response.data;
  },

  getById: async (id: number): Promise<Discipline> => {
    const response = await axios.get<Discipline>(`/discipline/${id}`);
    return response.data;
  },

  create: async (data: CreateDisciplineDto): Promise<Discipline> => {
    const response = await axios.post<Discipline>('/disciplines', data);
    return response.data;
  },

  update: async (id: number, data: UpdateDisciplineDto): Promise<void> => {
    await axios.put(`/disciplines/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`/disciplines/${id}`);
  },
};
