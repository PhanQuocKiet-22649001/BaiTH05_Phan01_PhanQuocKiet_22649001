require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

(async () => {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mvc_crud_ps';
  await mongoose.connect(MONGO_URI);
  console.log('Connected for seeding...');

  await Product.deleteMany({});
  await Supplier.deleteMany({});

  const s1 = await Supplier.create({ name: 'Acme Co', address: '123 Main St', phone: '+84 909 000 111' });
  const s2 = await Supplier.create({ name: 'Beta Ltd', address: '456 2nd Ave', phone: '+84 988 222 333' });

  await Product.create([
    { name: 'Keyboard', price: 200000, quantity: 10, supplier: s1._id },
    { name: 'Mouse', price: 150000, quantity: 20, supplier: s1._id },
    { name: 'Monitor', price: 2500000, quantity: 5, supplier: s2._id }
  ]);

  console.log('Seeding done.');
  await mongoose.disconnect();
  process.exit(0);
})().catch(err => {
  console.error(err);
  process.exit(1);
});
