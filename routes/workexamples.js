const { buildCrudRouter } = require('./crudFactory');
const WorkExample = require('../models/WorkExample');
module.exports = buildCrudRouter(WorkExample);
