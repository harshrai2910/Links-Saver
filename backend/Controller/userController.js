const LinkfromSchema = require("../model/saveLink");

exports.CreateLink = async (req, res, next) => {
  const { name, methodURL } = req.body;
  const userId = req.session.user.userId;
  const links = new LinkfromSchema({ name, methodURL, userId });
  await links.save();
  res.status(202).json(links);
};

exports.getLinks = async (req, res, next) => {
  const userId = req.session.user.userId;
  const links = await LinkfromSchema.find({ userId });
  res.json(links);
};

exports.deleteLink = async (req, res, next) => {
  const { id } = req.params;
  await LinkfromSchema.findByIdAndDelete(id);
  res.status(201).json({ _id: id });
};

exports.editLink = async (req, res, next) => {
  const { id } = req.params;
  const { name, methodURL } = req.body;
  await LinkfromSchema.updateOne(
    { _id: id }, // find id
    { $set: { name: name, methodURL: methodURL } }, // update link
  );

  res.status(200).json({ _id: id });
};
