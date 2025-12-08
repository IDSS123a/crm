import express from 'express';
import { db } from '../index.js';

const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM campaigns ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      console.error('Error fetching campaigns:', err);
      return res.status(500).json({ error: 'Failed to fetch campaigns' });
    }
    res.json({ data: rows || [] });
  });
});

router.post('/', (req, res) => {
  const { title, status = 'Active', start_date, end_date, budget = 0 } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const stmt = 'INSERT INTO campaigns (title, status, start_date, end_date, budget) VALUES (?, ?, ?, ?, ?)';
  db.run(stmt, [title, status, start_date, end_date, budget], function(err) {
    if (err) {
      console.error('Error creating campaign:', err);
      return res.status(500).json({ error: 'Failed to create campaign' });
    }

    db.get('SELECT * FROM campaigns WHERE id = ?', [this.lastID], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to retrieve created campaign' });
      }
      res.status(201).json(row);
    });
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, status, start_date, end_date, budget } = req.body;

  const stmt = 'UPDATE campaigns SET title = ?, status = ?, start_date = ?, end_date = ?, budget = ? WHERE id = ?';
  db.run(stmt, [title, status, start_date, end_date, budget, id], function(err) {
    if (err) {
      console.error('Error updating campaign:', err);
      return res.status(500).json({ error: 'Failed to update campaign' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    db.get('SELECT * FROM campaigns WHERE id = ?', [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to retrieve updated campaign' });
      }
      res.json(row);
    });
  });
});

export default router;
