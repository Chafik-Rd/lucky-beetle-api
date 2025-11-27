// Error Type Definition
export interface HttpError extends Error {
  status?: number;
  message: string;
}
