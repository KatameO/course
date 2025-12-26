import axios from '@/lib/axios';
import type { Student, StudentDetail, CreateStudentDto, UpdateStudentDto } from '@/types';

export const studentsApi = {
  getAll: async (): Promise<Student[]> => {
    const response = await axios.get<Student[]>('/students');
    return response.data;
  },

  getById: async (id: number): Promise<StudentDetail> => {
    const response = await axios.get<StudentDetail | StudentDetail[]>(`/students/${id}`);
    // Handle API returning array or object
    const data = Array.isArray(response.data) ? response.data[0] : response.data;
    if (!data) throw new Error('Student not found');
    return data;
  },

  create: async (data: CreateStudentDto): Promise<Student> => {
    const response = await axios.post<Student>('/students', data);
    return response.data;
  },

  update: async (id: number, data: UpdateStudentDto): Promise<void> => {
    await axios.put(`/students/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`/students/${id}`);
  },
};
