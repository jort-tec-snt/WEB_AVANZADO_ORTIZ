const Product = require('../models/Product');
const Category = require('../models/Category');
const { parseCatalogFields } = require('../services/product-fields');
const { parseProductValues } = require('../services/product-values');

const withCategory = { include: { model: Category, as: 'category' } };

exports.getAllProducts = async (req, res) => {
  try {
    const { category } = req.query;

    if (category !== undefined && !/^\d+$/.test(category)) {
      return res.status(400).json({
        success: false,
        message: 'El filtro de categoría debe ser un número',
        data: null
      });
    }

    const products = await Product.findAll({
      ...withCategory,
      where: category ? { categoryId: Number(category) } : {},
      order: [['id', 'ASC']]
    });
    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos',
      data: null
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, withCategory);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Producto obtenido correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener producto',
      data: null
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const body = req.body ?? {};

    if (body.nombre === undefined || body.precio === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y precio son requeridos',
        data: null
      });
    }

    const values = parseProductValues(body);
    const catalog = await parseCatalogFields(body);
    const product = await Product.create({ ...values, ...catalog });

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: product
    });
  } catch (error) {
    if (error.status) throw error;

    console.error('Error al crear producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear producto',
      data: null
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    const body = req.body ?? {};
    const values = parseProductValues(body);
    const catalog = await parseCatalogFields(body);
    await product.update({ ...values, ...catalog });

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: product
    });
  } catch (error) {
    if (error.status) throw error;

    console.error('Error al actualizar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar producto',
      data: null
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Producto eliminado correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar producto',
      data: null
    });
  }
};
