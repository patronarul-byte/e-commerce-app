const bcrypt = require('bcryptjs');
const userRepository = require('../user/user.repository');
const ApiError = require('../../utils/ApiError');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require('../../utils/token');

function buildTokens(user) {
  const payload = { sub: user.id, role: user.role, email: user.email };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

class AuthService {
  async register({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw ApiError.conflict('Email already registered');

    const hashed = await bcrypt.hash(password, 10);
    const user = await userRepository.create({ name, email, password: hashed });

    return { user: publicUser(user), ...buildTokens(user) };
  }

  async login({ email, password }) {
    const user = await userRepository.findByEmail(email, { withPassword: true });
    if (!user || !user.isActive) throw ApiError.unauthorized('Invalid credentials');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw ApiError.unauthorized('Invalid credentials');

    return { user: publicUser(user), ...buildTokens(user) };
  }

  async refresh({ refreshToken }) {
    let decoded;
    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch (e) {
      throw ApiError.unauthorized('Invalid or expired refresh token');
    }
    const user = await userRepository.findById(decoded.sub);
    if (!user || !user.isActive) throw ApiError.unauthorized('User not found');

    return buildTokens(user);
  }

  async me(userId) {
    const user = await userRepository.findById(userId);
    if (!user) throw ApiError.notFound('User not found');
    return publicUser(user);
  }
}

module.exports = new AuthService();
