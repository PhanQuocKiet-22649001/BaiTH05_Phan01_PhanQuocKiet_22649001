const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    minlength: 2
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price must be >= 0']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity must be >= 0']
  },
  supplier: { // FK -> Supplier
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
