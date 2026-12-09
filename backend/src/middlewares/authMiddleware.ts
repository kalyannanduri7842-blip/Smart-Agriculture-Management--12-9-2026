import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { UserRole } from '../constants/enums';
import { ForbiddenError, UnauthorizedError } from '../utils/errors';

export interface AuthContext {
  id: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  farmerId?: string;
  buyerId?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthContext;
    }
  }
}

export function authenticate(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return next(new UnauthorizedError('Missing Bearer authentication token'));
  try {
    const d = jwt.verify(header.slice(7), env.jwtAccessSecret) as {
      sub: string;
      email: string;
      role: UserRole;
      organizationId?: string;
      farmerId?: string;
      buyerId?: string;
    };
    req.user = {
      id: d.sub,
      email: d.email,
      role: d.role,
      organizationId: d.organizationId,
      farmerId: d.farmerId,
      buyerId: d.buyerId,
    };
    return next();
  } catch {
    return next(new UnauthorizedError('Invalid or expired access token'));
  }
}

export function authorize(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(new UnauthorizedError('Not authenticated'));
    if (roles.length > 0 && !roles.includes(req.user.role)) {
      return next(new ForbiddenError(`Role ${req.user.role} lacks permission`));
    }
    return next();
  };
}
