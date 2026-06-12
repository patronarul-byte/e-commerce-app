const categoryRepository = require('./category.repository');
const ApiError = require('../../utils/ApiError');

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

class CategoryService {
  list() {
    return categoryRepository.findAll();
  }

  async getById(id) {
    const category = await categoryRepository.findById(id);
    if (!category) throw ApiError.notFound('Category not found');
    return category;
  }

  async create(data) {
    const slug = slugify(data.name);
    if (await categoryRepository.findBySlug(slug)) {
      throw ApiError.conflict('Category already exists');
    }
    return categoryRepository.create({ ...data, slug });
  }

  async update(id, data) {
    const category = await this.getById(id);
    const patch = { ...data };
    if (data.name) patch.slug = slugify(data.name);
    return categoryRepository.update(category, patch);
  }

  async remove(id) {
    const category = await this.getById(id);
    await categoryRepository.destroy(category);
    return { id };
  }
}

module.exports = new CategoryService();
