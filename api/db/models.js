const mongoose = require('mongoose');
const { createModels } = require('@maistro_v1/data-schemas');
const models = createModels(mongoose);

module.exports = { ...models };
