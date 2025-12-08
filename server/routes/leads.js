import express from 'express';
import { db } from '../index.js';

const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM leads ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      console.error('Error fetching leads:', err);
      return res.status(500).json({ error: 'Failed to fetch leads' });
    }
    res.json({ data: rows || [] });
  });
});

router.post('/', (req, res) => {
  const { name, email, phone, status = 'New', source = 'Direct' } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const stmt = 'INSERT INTO leads (name, email, phone, status, source) VALUES (?, ?, ?, ?, ?)';
  db.run(stmt, [name, email, phone, status, source], function(err) {
    if (err) {
      console.error('Error creating lead:', err);
      return res.status(500).json({ error: 'Failed to create lead' });
    }

    db.get('SELECT * FROM leads WHERE id = ?', [this.lastID], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to retrieve created lead' });
      }
      res.status(201).json(row);
    });
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, phone, status, source } = req.body;

  const stmt = 'UPDATE leads SET name = ?, email = ?, phone = ?, status = ?, source = ? WHERE id = ?';
  db.run(stmt, [name, email, phone, status, source, id], function(err) {
    if (err) {
      console.error('Error updating lead:', err);
      return res.status(500).json({ error: 'Failed to update lead' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    db.get('SELECT * FROM leads WHERE id = ?', [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to retrieve updated lead' });
      }
      res.json(row);
    });
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM leads WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Error deleting lead:', err);
      return res.status(500).json({ error: 'Failed to delete lead' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    res.json({ success: true, message: 'Lead deleted', id });
  });
});

export default router;
