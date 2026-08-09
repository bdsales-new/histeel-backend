const { buildCrudRouter } = require('./crudFactory');
const Industry = require('../models/Industry');
module.exports = buildCrudRouter(Industry);
