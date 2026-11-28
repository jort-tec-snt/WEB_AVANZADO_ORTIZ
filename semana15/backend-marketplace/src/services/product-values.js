const HttpError = require('../shared/http-error');

const MAX_PRICE = 99999999.99; // límite de DECIMAL(10,2)

const parsePrice = (value) => {
  // Solo números o texto numérico: Number() convertiría true o [] en un valor.
  const isNumeric = typeof value === 'number' || (typeof value === 'string' && value.trim() !== '');
  const price = isNumeric ? Number(value) : NaN;

  if (!Number.isFinite(price)) {
    throw new HttpError(400, 'El precio debe ser un número');
  }
  if (price < 0.01) {
    throw new HttpError(400, 'El precio debe ser mayor a 0');
  }
  if (price > MAX_PRICE) {
    throw new HttpError(400, 'El precio es demasiado alto');
  }
  return price;
};

// Valida nombre, precio y descripción. Un campo ausente no se incluye.
exports.parseProductValues = ({ nombre, precio, descripcion }) => {
  const values = {};

  if (nombre !== undefined) {
    const name = typeof nombre === 'string' ? nombre.trim() : '';
    if (!name || name.length > 100) {
      throw new HttpError(400, 'El nombre es requerido (máximo 100 caracteres)');
    }
    values.nombre = name;
  }

  if (precio !== undefined) {
    values.precio = parsePrice(precio);
  }

  if (descripcion !== undefined) {
    if (descripcion !== null && typeof descripcion !== 'string') {
      throw new HttpError(400, 'La descripción debe ser texto');
    }
    values.descripcion = descripcion;
  }

  return values;
};
