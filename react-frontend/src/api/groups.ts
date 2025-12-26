import axios from '@/lib/axios';
import type { Group, GroupDetail, CreateGroupDto, UpdateGroupDto } from '@/types';

export const groupsApi = {
  getAll: async (): Promise<Group[]> => {
    const response = await axios.get<Group[]>('/groups');
    return response.data;
  },

  getById: async (id: number): Promise<GroupDetail> => {
    const response = await axios.get<GroupDetail>(`/groups/${id}`);
    return response.data;
  },

  create: async (data: CreateGroupDto): Promise<Group> => {
    const response = await axios.post<Group>('/groups', data);
    return response.data;
  },

  update: async (id: number, data: UpdateGroupDto): Promise<void> => {
    await axios.put(`/groups/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`/groups/${id}`);
  },

  setLeader: async (groupId: number, studentId: number): Promise<void> => {
    await axios.post(`/groups/${groupId}/leader/${studentId}`);
  },
};
