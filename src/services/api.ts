import ky, { HTTPError, TimeoutError } from 'ky';
import { useAppStore } from '../store';
import { getApiBaseUrl } from '../constants/api';

// API configuration
const API_BASE_URL = getApiBaseUrl();
const API_TIMEOUT = 30000; // 30 seconds

// Create ky instance with default configuration
export const api = ky.create({
  prefixUrl: API_BASE_URL,
  timeout: API_TIMEOUT,
  retry: {
    limit: 2,
    methods: ['get', 'post', 'put', 'patch', 'head', 'delete', 'options', 'trace'],
    statusCodes: [408, 413, 429, 500, 502, 503, 504],
  },
  hooks: {
    beforeRequest: [
      (request) => {
        // Add auth token if available
        const { authSession } = useAppStore.getState();
        if (authSession?.session?.access_token) {
          request.headers.set('Authorization', `Bearer ${authSession.session.access_token}`);
        }
        
        // Add common headers
        request.headers.set('Content-Type', 'application/json');
        request.headers.set('Accept', 'application/json');
      },
    ],
    beforeError: [
      (error) => {
        const { request, response } = error;
        
        if (response && response.body) {
          error.name = 'HTTPError';
          error.message = `${response.status} ${response.statusText}`;
        }
        
        return error;
      },
    ],
  },
});

// API response types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

// Generic API methods
export class ApiService {
  // GET request
  static async get<T>(endpoint: string, searchParams?: Record<string, any>): Promise<T> {
    try {
      useAppStore.getState().setLoading(true);
      const response = await api.get(endpoint, { searchParams }).json<ApiResponse<T>>();
      console.log('response', response);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    } finally {
      useAppStore.getState().setLoading(false);
    }
  }

  // POST request
  static async post<T>(endpoint: string, data?: any): Promise<T> {
    try {
      useAppStore.getState().setLoading(true);
      const response = await api.post(endpoint, { json: data }).json<ApiResponse<T>>();
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    } finally {
      useAppStore.getState().setLoading(false);
    }
  }

  // PUT request
  static async put<T>(endpoint: string, data?: any): Promise<T> {
    try {
      useAppStore.getState().setLoading(true);
      const response = await api.put(endpoint, { json: data }).json<ApiResponse<T>>();
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    } finally {
      useAppStore.getState().setLoading(false);
    }
  }

  // DELETE request
  static async delete<T>(endpoint: string): Promise<T> {
    try {
      useAppStore.getState().setLoading(true);
      const response = await api.delete(endpoint).json<ApiResponse<T>>();
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    } finally {
      useAppStore.getState().setLoading(false);
    }
  }

  // PATCH request
  static async patch<T>(endpoint: string, data?: any): Promise<T> {
    try {
      useAppStore.getState().setLoading(true);
      const response = await api.patch(endpoint, { json: data }).json<ApiResponse<T>>();
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    } finally {
      useAppStore.getState().setLoading(false);
    }
  }

  // Error handler
  private static handleError(error: unknown): ApiError {
    if (error instanceof HTTPError) {
      return {
        message: `HTTP Error: ${error.response.status} ${error.response.statusText}`,
        status: error.response.status,
        code: 'HTTP_ERROR',
      };
    }

    if (error instanceof TimeoutError) {
      return {
        message: 'Request timeout. Please check your connection and try again.',
        code: 'TIMEOUT_ERROR',
      };
    }

    if (error instanceof Error) {
      return {
        message: error.message,
        code: 'UNKNOWN_ERROR',
      };
    }

    return {
      message: 'An unexpected error occurred',
      code: 'UNKNOWN_ERROR',
    };
  }
}

// Convenience hooks for common API patterns
export const useApi = () => {
  return {
    get: ApiService.get,
    post: ApiService.post,
    put: ApiService.put,
    delete: ApiService.delete,
    patch: ApiService.patch,
  };
};
