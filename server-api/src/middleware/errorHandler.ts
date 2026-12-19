import type { NextFunction, Request, Response } from 'express'
import type { ApiResponse } from '../../../types'
import { HttpError } from '../utils/httpError'

export function notFoundHandler(req: Request, res: Response): void {
  const payload: ApiResponse<null> = {
    success: false,
    data: null,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `İstenen uç bulunamadı: ${req.method} ${req.originalUrl}`
    }
  }
  res.status(404).json(payload)
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof HttpError) {
    const payload: ApiResponse<null> = {
      success: false,
      data: null,
      error: {
        code: err.code,
        message: err.message,
        details: err.details
      }
    }
    res.status(err.statusCode).json(payload)
    return
  }

  const payload: ApiResponse<null> = {
    success: false,
    data: null,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Beklenmeyen bir sunucu hatası oluştu.'
    }
  }
  res.status(500).json(payload)
}
