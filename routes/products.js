const { buildCrudRouter } = require('./crudFactory');
const Product = require('../models/Product');
module.exports = buildCrudRouter(Product);
