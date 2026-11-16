export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

export interface ApiErrorResponse {
  success: false;
  message: string | string[];
  statusCode?: number;
  error?: string;
}
