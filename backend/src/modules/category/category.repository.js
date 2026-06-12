const { Category } = require('../../database/models');

class CategoryRepository {
  create(data) { return Category.create(data); }
  findAll() { return Category.findAll({ order: [['name', 'ASC']] }); }
  findById(id) { return Category.findByPk(id); }
  findBySlug(slug) { return Category.findOne({ where: { slug } }); }
  update(category, data) { return category.update(data); }
  destroy(category) { return category.destroy(); }
}

module.exports = new CategoryRepository();
