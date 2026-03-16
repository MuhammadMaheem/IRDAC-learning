export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
