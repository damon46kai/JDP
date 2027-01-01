const express = require('express');
const router = express.Router();
const Tool = require('../models/Tool');

// GET: 获取所有工具
router.get('/', async (req, res) => {
  try {
    const tools = await Tool.find().sort({ createdAt: -1 });
    res.json(tools);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: 添加工具
router.post('/', async (req, res) => {
  try {
    const { name, url, category, desc } = req.body;

    const tool = new Tool({
      name,
      url,
      category,
      desc
    });

    const savedTool = await tool.save();
    res.status(201).json(savedTool);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE: 删除工具
router.delete('/:id', async (req, res) => {
  try {
    const deletedTool = await Tool.findByIdAndDelete(req.params.id);

    if (!deletedTool) {
      return res.status(404).json({ message: 'Tool not found' });
    }

    res.json({ message: 'Tool deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;