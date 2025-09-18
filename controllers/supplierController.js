const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

exports.index = async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.render('suppliers/index', { title: 'Suppliers', suppliers });
};

exports.newForm = (req, res) => {
  res.render('suppliers/new', { title: 'New Supplier', errors: null, form: {} });
};

exports.create = async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).render('suppliers/new', { title: 'New Supplier', errors: err.errors, form: req.body });
  }
};

exports.editForm = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) return res.redirect('/suppliers');
  res.render('suppliers/edit', { title: 'Edit Supplier', supplier, errors: null });
};

exports.update = async (req, res) => {
  try {
    await Supplier.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    res.redirect('/suppliers');
  } catch (err) {
    const supplier = await Supplier.findById(req.params.id);
    res.status(400).render('suppliers/edit', { title: 'Edit Supplier', supplier, errors: err.errors });
  }
};

exports.destroy = async (req, res) => {
  // Prevent deletion if supplier still has products
  const count = await Product.countDocuments({ supplier: req.params.id });
  if (count > 0) {
    return res.status(400).send('Cannot delete: supplier has products.');
  }
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
