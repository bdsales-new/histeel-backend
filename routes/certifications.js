const { buildCrudRouter } = require('./crudFactory');
const Certification = require('../models/Certification');
module.exports = buildCrudRouter(Certification);
