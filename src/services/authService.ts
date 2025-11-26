import { User } from '../models';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';

export class AuthService {
  async register(name: string, email: string, password: string) {
    const existingUser = await User.findOne({ where: { email } });
    
    if (existingUser) {
      throw new Error('Користувач з таким email вже існує');
    }

    const user = await User.create({ name, email, password });

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    return {
      user: user.toJSON(),
      accessToken,
      refreshToken
    };
  }

  async login(email: string, password: string) {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new Error('Невірний email або пароль');
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      throw new Error('Невірний email або пароль');
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    return {
      user: user.toJSON(),
      accessToken,
      refreshToken
    };
  }

  async refresh(refreshToken: string) {
    try {
      const { userId } = verifyRefreshToken(refreshToken);

      const user = await User.findByPk(userId);

      if (!user) {
        throw new Error('Користувача не знайдено');
      }

      const newAccessToken = generateAccessToken(userId);
      const newRefreshToken = generateRefreshToken(userId);

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      };
    } catch (error) {
      throw new Error('Невірний токен оновлення');
    }
  }
}

export default new AuthService();
