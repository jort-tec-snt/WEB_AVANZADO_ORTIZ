const Category = require('../models/Category');
const HttpError = require('../shared/http-error');

// Ruta propia del frontend (/images/...) o dirección https.
const IMAGE_URL = /^(\/images\/[\w\-/]+\.(svg|png|jpe?g|webp)|https:\/\/\S+)$/i;

const isEmpty = (value) => value === null || value === '';

// Valida categoryId e imageUrl. Un campo ausente no se modifica; vacío lo borra.
exports.parseCatalogFields = async ({ categoryId, imageUrl }) => {
  const fields = {};

  if (categoryId !== undefined) {
    if (isEmpty(categoryId)) {
      fields.categoryId = null;
    } else {
      const id = Number(categoryId);
      if (!Number.isInteger(id) || !(await Category.findByPk(id))) {
        throw new HttpError(400, 'La categoría no existe');
      }
      fields.categoryId = id;
    }
  }

  if (imageUrl !== undefined) {
    if (isEmpty(imageUrl)) {
      fields.imageUrl = null;
    } else if (typeof imageUrl !== 'string' || imageUrl.length > 500 || !IMAGE_URL.test(imageUrl)) {
      throw new HttpError(400, 'La imagen debe ser una URL https o una ruta /images/…');
    } else {
      fields.imageUrl = imageUrl;
    }
  }

  return fields;
};
