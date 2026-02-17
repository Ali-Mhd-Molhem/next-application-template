// Common types used across the application

export interface ApiResponse<T = unknown> {
  code: string | number;
  msg?: string;
  message?: string;
  data: T;
}

export interface PaginatedResponse<T = unknown> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}
