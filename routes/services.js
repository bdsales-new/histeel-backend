const { buildCrudRouter } = require('./crudFactory');
const Service = require('../models/Service');
module.exports = buildCrudRouter(Service);
