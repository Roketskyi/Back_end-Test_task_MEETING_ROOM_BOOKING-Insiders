import jwt from 'jsonwebtoken';

export interface TokenPayload {
  userId: number;
}

export const generateAccessToken = (userId: number): string => {
  const secret = process.env.JWT_ACCESS_SECRET || 'default-secret';
  const expiresIn = process.env.JWT_ACCESS_EXPIRES_IN || '15m';

  return jwt.sign({ userId }, secret, { expiresIn } as jwt.SignOptions);
};

export const generateRefreshToken = (userId: number): string => {
  const secret = process.env.JWT_REFRESH_SECRET || 'default-refresh-secret';
  const expiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

  return jwt.sign({ userId }, secret, { expiresIn } as jwt.SignOptions);
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  const secret = process.env.JWT_REFRESH_SECRET || 'default-refresh-secret';
  
  return jwt.verify(token, secret) as TokenPayload;
};
