const { Genre } = require("../models");

exports.create = async (req, res) => {
  try {
    const genre = await Genre.create(req.body);
    res.status(201).json(genre);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  const genres = await Genre.findAll();
  res.json(genres);
};

exports.update = async (req, res) => {
  await Genre.update(req.body, {
    where: {
      id: req.params.id,
    },
  });

  res.json({
    message: "Genre berhasil diupdate",
  });
};

exports.delete = async (req, res) => {
  await Genre.destroy({
    where: {
      id: req.params.id,
    },
  });

  res.json({
    message: "Genre berhasil dihapus",
  });
};