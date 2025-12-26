// Auth types
export interface User {
  id: number;
  username: string;
}

export interface AuthResponse {
  success: boolean;
  user: User;
  message?: string;
}

export interface CheckAuthResponse {
  isAuthenticated: boolean;
  user: User | null;
}

// Discipline types
export interface Discipline {
  id: number;
  name: string;
}

export interface CreateDisciplineDto {
  name: string;
}

export interface UpdateDisciplineDto {
  name: string;
}

// Student types
export interface Student {
  id: number;
  name: string;
  student_group_id: number | null;
  group_name?: string;
}

export interface StudentDetail extends Student {
  grades?: Grade[];
}

export interface CreateStudentDto {
  name: string;
  student_group_id: string | number;
}

export interface UpdateStudentDto {
  name: string;
  student_group_id: string | number;
}

// Group types
export interface Group {
  id: number;
  name: string;
}

export interface GroupDetail extends Group {
  students?: GroupStudent[];
}

export interface GroupStudent {
  id: number;
  name: string;
  is_leader: boolean;
}

export interface CreateGroupDto {
  name: string;
}

export interface UpdateGroupDto {
  name: string;
}

// Grade types
export interface Grade {
  discipline_name: string;
  mark: number;
}

// API Error type
export interface ApiError {
  message: string;
  error?: string;
}
