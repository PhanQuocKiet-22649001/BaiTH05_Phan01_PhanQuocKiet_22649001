const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Supplier name is required'],
    trim: true,
    minlength: 2
  },
  address: {
    type: String,
    trim: true,
    default: ''
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[0-9+()\-\s]{7,20}$/, 'Invalid phone format']
  }
}, { timestamps: true });

module.exports = mongoose.model('Supplier', supplierSchema);
