const Category = require('../models/Category');

exports.getAllCategories = async (req, res) => {
  const categories = await Category.findAll({ order: [['nombre', 'ASC']] });
  res.json({ success: true, message: 'Categorías obtenidas correctamente', data: categories });
};
