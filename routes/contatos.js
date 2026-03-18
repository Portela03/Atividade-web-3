
const express = require('express');
const router = express.Router();
const Contato = require('../models/Contato');

router.get('/', async (req, res) => {
  const contatos = await Contato.findAll();
  res.json(contatos);
});

router.get('/:id', async (req, res) => {
  const contato = await Contato.findByPk(req.params.id);
  if (!contato) {
    return res.status(404).json({ erro: 'Contato não encontrado' });
  }
  res.json(contato);
});


router.post('/', async (req, res) => {
  const { nome, idade, empresa, email } = req.body;
  const contato = await Contato.create({ nome, idade, empresa, email });
  res.status(201).json(contato);
});


router.put('/:id', async (req, res) => {
  const contato = await Contato.findByPk(req.params.id);
  if (!contato) {
    return res.status(404).json({ erro: 'Contato não encontrado' });
  }
  const { nome, idade, empresa, email } = req.body;
  await contato.update({ nome, idade, empresa, email });
  res.json(contato);
});


router.delete('/:id', async (req, res) => {
  const contato = await Contato.findByPk(req.params.id);
  if (!contato) {
    return res.status(404).json({ erro: 'Contato não encontrado' });
  }
  await contato.destroy();
  res.status(204).send();
});

module.exports = router;
