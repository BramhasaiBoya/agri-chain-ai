import jwt from 'jsonwebtoken';

const getJwtSecret = () => {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable must be set in production');
  }
  return 'dev-only-jwt-secret';
};

export const generateToken = (userId: string, role: string) => {
  return jwt.sign({ userId, role }, getJwtSecret(), { expiresIn: '7d' });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, getJwtSecret());
};
