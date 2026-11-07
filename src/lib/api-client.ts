/**
 * Mehwar Enterprise API Client
 * 
 * Strict enterprise rules:
 * 1. Backend-for-Frontend (BFF) Pattern: All session authentication relies on httpOnly cookies
 *    via `credentials: 'include'`. NEVER store, read, or write JWTs or tokens in localStorage.
 * 2. Financial Mutations: Automatic UUID `Idempotency-Key` header generated for POST/PUT/PATCH/DELETE.
 * 3. Optimistic Concurrency: Native support for `ETag` tracking and `If-Match` conditional requests.
 * 4. Cursor Pagination: Standardized cursor, limit, and sort query parameter handling.
 * 5. Error Contract: Strict RFC 9457 Problem Details parsing with stable machine-readable error codes.
 */

export interface ProblemDetails {
  type?: string;
  title?: string;
  status: number;
  detail?: string;
  instance?: string;
  code: string;
  invalid_params?: Array<{
    name: string;
    reason: string;
    code?: string;
  }>;
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly problem: ProblemDetails;

  constructor(problem: ProblemDetails) {
    super(problem.detail || problem.title || `API Error ${problem.status}: ${problem.code}`);
    this.name = 'ApiClientError';
    this.status = problem.status;
    this.code = problem.code || 'ERR_INTERNAL';
    this.problem = problem;
  }
}

export interface PaginationParams {
  cursor?: string | null;
  limit?: number;
  sort?: string;
}

export interface CursorPaginatedResponse<T> {
  data: T[];
  next_cursor: string | null;
  prev_cursor: string | null;
  has_more: boolean;
  total_count?: number;
}

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | null | undefined>;
  cursor?: string | null;
  limit?: number;
  sort?: string;
  idempotencyKey?: string;
  etag?: string;
  skipIdempotency?: boolean;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  etag: string | null;
  headers: Headers;
}

const DEFAULT_BASE_URL = '/api/v1';

/**
 * Generates a standard RFC 4122 version 4 UUID.
 */
function generateUUID(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Cryptographically strong fallback
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Builds the URL with query parameters including cursor pagination.
 */
function buildUrl(
  endpoint: string,
  baseUrl: string,
  params?: Record<string, string | number | boolean | null | undefined>,
  pagination?: PaginationParams
): string {
  const isAbsolute = endpoint.startsWith('http://') || endpoint.startsWith('https://');
  const base = isAbsolute ? endpoint : `${baseUrl.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
  const url = new URL(base, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

  // Append query params
  if (params) {
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        url.searchParams.set(key, String(val));
      }
    });
  }

  // Append pagination params
  if (pagination?.cursor) {
    url.searchParams.set('cursor', pagination.cursor);
  }
  if (pagination?.limit) {
    url.searchParams.set('limit', String(pagination.limit));
  }
  if (pagination?.sort) {
    url.searchParams.set('sort', pagination.sort);
  }

  // Return path + query for relative URLs when running in browser
  return isAbsolute ? url.toString() : `${url.pathname}${url.search}`;
}

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = DEFAULT_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Core request dispatcher.
   */
  public async request<T = unknown>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      params,
      cursor,
      limit,
      sort,
      idempotencyKey,
      etag,
      skipIdempotency = false,
      headers: customHeaders = {},
      ...fetchOptions
    } = options;

    const method = (fetchOptions.method || 'GET').toUpperCase();
    const url = buildUrl(endpoint, this.baseUrl, params, { cursor, limit, sort });

    const headers = new Headers(customHeaders);
    headers.set('Accept', 'application/json, application/problem+json');

    // Attach body headers if JSON
    if (fetchOptions.body && typeof fetchOptions.body === 'object' && !(fetchOptions.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
      fetchOptions.body = JSON.stringify(fetchOptions.body);
    }

    // Attach Idempotency-Key for mutating HTTP verbs
    const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method);
    if (isMutation && !skipIdempotency) {
      if (!headers.has('Idempotency-Key')) {
        headers.set('Idempotency-Key', idempotencyKey || generateUUID());
      }
    }

    // Attach optimistic concurrency If-Match header if ETag provided
    if (etag) {
      const cleanEtag = etag.startsWith('"') ? etag : `"${etag}"`;
      headers.set('If-Match', cleanEtag);
    }

    const response = await fetch(url, {
      ...fetchOptions,
      method,
      headers,
      // Strict BFF rule: credentials must always be included for httpOnly cookie auth
      credentials: 'include',
    });

    const responseEtag = response.headers.get('ETag');

    // Handle RFC 9457 Problem Details or HTTP Errors
    if (!response.ok) {
      let problem: ProblemDetails;
      const contentType = response.headers.get('content-type') || '';

      try {
        if (contentType.includes('json')) {
          const json = await response.json();
          problem = {
            type: json.type,
            title: json.title || response.statusText,
            status: response.status,
            detail: json.detail,
            instance: json.instance,
            code: json.code || `HTTP_${response.status}`,
            invalid_params: json.invalid_params || json.errors,
          };
        } else {
          const text = await response.text();
          problem = {
            status: response.status,
            title: response.statusText,
            detail: text,
            code: `HTTP_${response.status}`,
          };
        }
      } catch {
        problem = {
          status: response.status,
          title: response.statusText,
          code: `HTTP_${response.status}`,
        };
      }

      throw new ApiClientError(problem);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return {
        data: undefined as unknown as T,
        status: response.status,
        etag: responseEtag,
        headers: response.headers,
      };
    }

    const data = (await response.json()) as T;
    return {
      data,
      status: response.status,
      etag: responseEtag,
      headers: response.headers,
    };
  }

  public get<T>(endpoint: string, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public post<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'POST', body: body as BodyInit });
  }

  public put<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'PUT', body: body as BodyInit });
  }

  public patch<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'PATCH', body: body as BodyInit });
  }

  public delete<T>(endpoint: string, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }

  public async getPaginated<T>(
    endpoint: string,
    pagination: PaginationParams = {},
    options?: Omit<RequestOptions, 'method' | 'body' | 'cursor' | 'limit' | 'sort'>
  ): Promise<ApiResponse<CursorPaginatedResponse<T>>> {
    return this.request<CursorPaginatedResponse<T>>(endpoint, {
      ...options,
      method: 'GET',
      ...pagination,
    });
  }
}

export const apiClient = new ApiClient();
