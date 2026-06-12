const productRepository = require('./product.repository');
const ApiError = require('../../utils/ApiError');
const { getPagination, buildMeta } = require('../../utils/pagination');

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const SORT_MAP = {
  price: [['price', 'ASC']],
  '-price': [['price', 'DESC']],
  name: [['name', 'ASC']],
  '-name': [['name', 'DESC']],
  newest: [['createdAt', 'DESC']],
};

class ProductService {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const where = productRepository.buildWhere(query);
    const order = SORT_MAP[query.sort] || SORT_MAP.newest;
    const { rows, count } = await productRepository.findAndCountAll({
      where,
      limit,
      offset,
      order,
    });
    return { items: rows, meta: buildMeta({ count, page, limit }) };
  }

  async getById(id) {
    const product = await productRepository.findById(id);
    if (!product) throw ApiError.notFound('Product not found');
    return product;
  }

  async create(data) {
    let slug = slugify(data.name);
    if (await productRepository.findBySlug(slug)) {
      slug = `${slug}-${Date.now()}`;
    }
    return productRepository.create({ ...data, slug });
  }

  async update(id, data) {
    const product = await this.getById(id);
    const patch = { ...data };
    if (data.name) patch.slug = slugify(data.name);
    return productRepository.update(product, patch);
  }

  async remove(id) {
    const product = await this.getById(id);
    await productRepository.destroy(product);
    return { id };
  }
}

module.exports = new ProductService();
