const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const products = await Product.find().populate('supplier').sort({ createdAt: -1 });
  res.render('products/index', { title: 'Products', products });
};

exports.newForm = async (req, res) => {
  const suppliers = await Supplier.find().sort('name');
  res.render('products/new', { title: 'New Product', suppliers, errors: null, form: {} });
};

exports.create = async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      price: Number(req.body.price),
      quantity: Number(req.body.quantity),
      supplier: req.body.supplier
    });
    await product.save();
    res.redirect('/products');
  } catch (err) {
    const suppliers = await Supplier.find().sort('name');
    res.status(400).render('products/new', { title: 'New Product', suppliers, errors: err.errors, form: req.body });
  }
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.redirect('/products');
  const suppliers = await Supplier.find().sort('name');
  res.render('products/edit', { title: 'Edit Product', product, suppliers, errors: null });
};

exports.update = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      price: Number(req.body.price),
      quantity: Number(req.body.quantity),
      supplier: req.body.supplier
    }, { runValidators: true });
    res.redirect('/products');
  } catch (err) {
    const product = await Product.findById(req.params.id);
    const suppliers = await Supplier.find().sort('name');
    res.status(400).render('products/edit', { title: 'Edit Product', product, suppliers, errors: err.errors });
  }
};

exports.destroy = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
