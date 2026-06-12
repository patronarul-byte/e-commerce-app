const { Op } = require('sequelize');
const { Product, Category } = require('../../database/models');

class ProductRepository {
  create(data) { return Product.create(data); }

  findById(id) {
    return Product.findByPk(id, {
      include: [{ model: Category, as: 'category' }],
    });
  }

  findBySlug(slug) { return Product.findOne({ where: { slug } }); }

  findAndCountAll({ where, limit, offset, order }) {
    return Product.findAndCountAll({
      where,
      limit,
      offset,
      order,
      include: [{ model: Category, as: 'category' }],
      distinct: true,
    });
  }

  update(product, data) { return product.update(data); }
  destroy(product) { return product.destroy(); }

  buildWhere({ search, categoryId, minPrice, maxPrice }) {
    const where = { isActive: true };
    if (search) where.name = { [Op.like]: `%${search}%` };
    if (categoryId) where.categoryId = categoryId;
    if (minPrice != null || maxPrice != null) {
      where.price = {};
      if (minPrice != null) where.price[Op.gte] = minPrice;
      if (maxPrice != null) where.price[Op.lte] = maxPrice;
    }
    return where;
  }
}

module.exports = new ProductRepository();
