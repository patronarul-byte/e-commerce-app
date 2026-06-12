const userRepository = require('./user.repository');
const ApiError = require('../../utils/ApiError');
const { getPagination, buildMeta } = require('../../utils/pagination');

function publicUser(u) {
  return { id: u.id, name: u.name, email: u.email, role: u.role, isActive: u.isActive };
}

class UserService {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const { rows, count } = await userRepository.findAndCountAll({ limit, offset });
    return { items: rows.map(publicUser), meta: buildMeta({ count, page, limit }) };
  }

  async getById(id) {
    const user = await userRepository.findById(id);
    if (!user) throw ApiError.notFound('User not found');
    return publicUser(user);
  }

  async updateProfile(userId, data) {
    const user = await userRepository.findById(userId);
    if (!user) throw ApiError.notFound('User not found');
    await userRepository.update(user, { name: data.name ?? user.name });
    return publicUser(user);
  }
}

module.exports = new UserService();
