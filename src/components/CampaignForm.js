import React, { useState } from 'react';
import { createCampaign } from '../utils/api';
import Toast from './Toast';

function CampaignForm({ campaign, onSave, onCancel, language = 'EN' }) {
  try {
    const [formData, setFormData] = useState({
      name: campaign?.name || '',
      description: campaign?.description || '',
      budget: campaign?.budget || '',
      spent: campaign?.spent || 0,
      status: campaign?.status || 'planned',
      startDate: campaign?.startDate || '',
      endDate: campaign?.endDate || '',
      channels: campaign?.channels?.join(', ') || '',
      targetEnrollments: campaign?.targetEnrollments || 0,
      actualEnrollments: campaign?.actualEnrollments || 0,
      targetRevenue: campaign?.targetRevenue || 0,
      actualRevenue: campaign?.actualRevenue || 0,
      campaignType: campaign?.campaignType || 'enrollment',
      targetAudience: campaign?.targetAudience || ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
    };

    const validate = () => {
      if (!formData.name || !formData.budget) {
        setError('Name and Budget are required.');
        return false;
      }
      return true;
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!validate()) return;

      try {
        await createCampaign(formData);
        Toast.success('Campaign created successfully!');
        onSave();
        setFormData({ name: '', budget: '', startDate: '', endDate: '' });
      } catch (err) {
        Toast.error('Failed to create campaign.');
      }
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-red-500">{error}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.name', language)}</label>
            <input type="text" name="name" className="input" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.type', language)}</label>
            <select name="campaignType" className="input" value={formData.campaignType} onChange={handleChange}>
              <option value="enrollment">{t('campaigns.enrollmentCampaign', language)}</option>
              <option value="awareness">{t('campaigns.awarenessCampaign', language)}</option>
              <option value="retention">{t('campaigns.retentionCampaign', language)}</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.description', language)}</label>
          <textarea name="description" className="input" rows="3" value={formData.description} onChange={handleChange} required></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.targetAudience', language)}</label>
          <input type="text" name="targetAudience" className="input" value={formData.targetAudience} onChange={handleChange} placeholder="Roditelji djece 6-15 godina" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.budget', language)} (KM)</label>
            <input type="number" name="budget" className="input" value={formData.budget} onChange={handleChange} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.spent', language)} (KM)</label>
            <input type="number" name="spent" className="input" value={formData.spent} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.status', language)}</label>
            <select name="status" className="input" value={formData.status} onChange={handleChange}>
              <option value="planned">{t('campaigns.planned', language)}</option>
              <option value="active">{t('campaigns.active', language)}</option>
              <option value="paused">{t('campaigns.paused', language)}</option>
              <option value="completed">{t('campaigns.completed', language)}</option>
              <option value="cancelled">{t('campaigns.cancelled', language)}</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.startDate', language)}</label>
            <input type="date" name="startDate" className="input" value={formData.startDate} onChange={handleChange} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.endDate', language)}</label>
            <input type="date" name="endDate" className="input" value={formData.endDate} onChange={handleChange} required />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.targetEnrollments', language)}</label>
            <input type="number" name="targetEnrollments" className="input" value={formData.targetEnrollments} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.actualEnrollments', language)}</label>
            <input type="number" name="actualEnrollments" className="input" value={formData.actualEnrollments} onChange={handleChange} />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.targetRevenue', language)} (KM)</label>
            <input type="number" name="targetRevenue" className="input" value={formData.targetRevenue} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.actualRevenue', language)} (KM)</label>
            <input type="number" name="actualRevenue" className="input" value={formData.actualRevenue} onChange={handleChange} />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('campaigns.channels', language)}</label>
          <input type="text" name="channels" className="input" value={formData.channels} onChange={handleChange} placeholder="Facebook, Instagram, Google Ads, Email" />
        </div>
        
        <div className="flex gap-3 pt-4">
          <button type="submit" className="btn btn-primary flex-1">{t('common.save', language)}</button>
          <button type="button" onClick={onCancel} className="btn btn-secondary flex-1">{t('common.cancel', language)}</button>
        </div>
      </form>
    );
  } catch (error) {
    console.error('CampaignForm component error:', error);
    return null;
  }
}

export default CampaignForm;