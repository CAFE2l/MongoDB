'use strict';

const mogoose = require('mongoose');
const addressModel = new mongoose.Schema({
  name: { type: String, required: true},
  address: { type: String, required: true},  
  city: { type: String, required: true},  
  state: { type: String, required: true},
  zip: { type: String, required: true},  
});


const customerModel = new mongoose.Schema({
  name: { type: String, required: true},
  hair: { type: String, enum['black', 'blonde', 'brown' ]},
  age: { type: Number},
  addresses: [addressModel]
})

const ordersModel = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, red:'customers'},
  products: [{ type: String }]
});


const Customers = mongoose.model('customers', customerModel);
const Orders = mongoose.model('orders', ordersModel);

module.exports = { Customers, Orders};
