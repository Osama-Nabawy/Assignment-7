
async function create(Model, modelData) {
  return await Model.create(modelData)
};

async function update({ Model, newData, condition }) {
  const [countRows] = await Model.update(newData, { where: condition });
  if (countRows == 0) throw new Error(`${Model.name} not found`, { cause: 404 });
  return countRows;
};

async function deleteModel(Model, condition) {
  const deletedCount = await Model.destroy({ where: condition });

  if (deletedCount == 0) throw new Error(`${Model.name} not found`, { cause: 404 });
  return deletedCount
}

async function getSpecific(Model, condition) {
  const data = await Model.findOne({ where: condition })
  if (!data) throw new Error(`${Model.name} not found`, { cause: 404 });
  return data;
}
const checkExistence = async (condition, Model) => {
  const modelExist = await Model.findOne({ where: condition });
  if (!modelExist) return false;
  return [true, modelExist];
};



module.exports = {
  create,
  update,
  getSpecific,
  deleteModel,
  checkExistence,
};

