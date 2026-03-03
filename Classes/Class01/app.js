'use strict';

const mongoose = require('mongoose');

const {Customers, Orders} = require('./model.js');

mongoose.connect('mongodb://localhost:27017/store')
  .then( () => {
    fetchUser();
  })

async function fetchUser(){
 const orders = await Orders.find( {} ).populate('customer');
 console.log("test");
}
