/**
 * Normalizes pagination query params into { page, limit, offset }.
 */
function getPagination(query = {}) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

/**
 * Builds a pagination meta object from a Sequelize findAndCountAll result.
 */
function buildMeta({ count, page, limit }) {
  return {
    page,
    limit,
    total: count,
    totalPages: Math.ceil(count / limit) || 1,
  };
}

module.exports = { getPagination, buildMeta };
