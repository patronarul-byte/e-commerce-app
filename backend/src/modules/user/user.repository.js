const { User } = require('../../database/models');

class UserRepository {
  create(data, options = {}) {
    return User.create(data, options);
  }

  findById(id) {
    return User.findByPk(id);
  }

  findByEmail(email, { withPassword = false } = {}) {
    const scope = withPassword ? User.scope('withPassword') : User;
    return scope.findOne({ where: { email } });
  }

  findAndCountAll({ limit, offset }) {
    return User.findAndCountAll({ limit, offset, order: [['id', 'ASC']] });
  }

  update(user, data) {
    return user.update(data);
  }
}

module.exports = new UserRepository();
