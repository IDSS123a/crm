import express from 'express';
import { db } from '../index.js';

const router = express.Router();

router.get('/', (req, res) => {
  db.get('SELECT COUNT(*) as totalLeads FROM leads', (err, leadsCount) => {
    if (err) {
      console.error('Error fetching analytics:', err);
      return res.status(500).json({ error: 'Failed to fetch analytics' });
    }

    db.get("SELECT COUNT(*) as conversions FROM leads WHERE status = 'Converted'", (err, conversionCount) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch conversions' });
      }

      const totalLeads = leadsCount.totalLeads || 0;
      const conversions = conversionCount.conversions || 0;
      const conversionRate = totalLeads > 0 ? ((conversions / totalLeads) * 100).toFixed(1) : 0;

      res.json({
        totalLeads,
        conversions,
        conversionRate: parseFloat(conversionRate),
        activeCampaigns: 0
      });
    });
  });
});

export default router;
