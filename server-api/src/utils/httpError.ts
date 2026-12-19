import type { Response } from 'express'
import type { ApiResponse, PaginatedResponse, PaginationMeta } from '../../../types'

export class HttpError extends Error {
  public readonly statusCode: number
  public readonly code: string
  public readonly details?: Record<string, string>

  constructor(
    statusCode: number,
    code: string,
    message: string,
    details?: Record<string, string>
  ) {
    super(message)
    this.name = 'HttpError'
    this.statusCode = statusCode
    this.code = code
    this.details = details
  }
}

export function sendSuccess<T>(res: Response, data: T, statusCode = 200): void {
  const payload: ApiResponse<T> = {
    success: true,
    data
  }
  res.status(statusCode).json(payload)
}

export function sendPaginated<T>(
  res: Response,
  data: T[],
  meta: PaginationMeta,
  statusCode = 200
): void {
  const payload: PaginatedResponse<T> = {
    success: true,
    data,
    meta
  }
  res.status(statusCode).json(payload)
}
