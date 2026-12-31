export interface ApiErrorBody {
  code: string;
  detail: string;
  details?: string[];
}

export interface ApiResult<T> {
  success: boolean;
  data?: T;
  timestamp: string;
}

export interface PageInfo {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface PagedModel<T> {
  content: T[];
  page: PageInfo;
}
