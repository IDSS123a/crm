import React, { useState, useEffect, useCallback } from 'react';
import { useLeads } from '../context/LeadContext';
import { useLeadForm } from '../context/LeadFormContext';
import { getTuitionPlans, validateTuitionPlanForCountry, getFallbackTuitionPlan } from '../utils/tuitionUtils';
import { validateLeadData } from '../utils/validation';
import { countries } from '../utils/countries';

// Privremeno rješenje za 't' funkciju
const t = (key) => key;

function LeadForm({ lead, onSave, onCancel, language = 'EN' }) {
  try {
    const [formData, setFormData] = React.useState({
      id: lead?.id || '',
      parentName: lead?.parentName || lead?.name || '',
      parentEmail: lead?.parentEmail || lead?.email || '',
      parentPhone: lead?.parentPhone || lead?.phone || '',
      country: lead?.country || 'Bosnia and Herzegovina',
      customCountry: lead?.customCountry || '',
      status: lead?.status || 'firstContact',
      source: lead?.source || '',
      tuitionPlan: lead?.tuitionPlan || '',
      plannedRevenue: lead?.plannedRevenue || 0,
      actualRevenue: lead?.actualRevenue || 0,
      extendedStay: lead?.extendedStay || false,
      extendedStayAmount: lead?.extendedStayAmount || 2000
    });
    
    const [tuitionPlans, setTuitionPlans] = React.useState([]);
    
    React.useEffect(() => {
      if (lead) {
        console.log('📝 LeadForm editing lead:', JSON.parse(JSON.stringify(lead)));
        setFormData({
          id: lead.id || '',
          parentName: lead.parentName || '',
          parentEmail: lead.parentEmail || '',
          parentPhone: lead.parentPhone || '',
          country: lead.country || 'Bosnia and Herzegovina',
          customCountry: lead.customCountry || '',
          status: lead.status || 'firstContact',
          source: lead.source || '',
          tuitionPlan: lead.tuitionPlan || '',
          plannedRevenue: lead.plannedRevenue || 0,
          actualRevenue: lead.actualRevenue || 0,
          extendedStay: lead.extendedStay || false,
          extendedStayAmount: lead.extendedStayAmount || 2000
        });
      }
    }, [lead]);
    
    React.useEffect(() => {
      const countryForCalculation = formData.country === 'Other' ? formData.customCountry : formData.country;
      const plans = getTuitionPlans(countryForCalculation);
      setTuitionPlans(plans);
      
      // FIX-02: TUITION PLAN FALLBACK BUG - Smart fallback logic
      // Only recalculate if no tuitionPlan OR if current tuitionPlan is invalid for new country
      if (!formData.tuitionPlan || !validateTuitionPlanForCountry(formData.tuitionPlan, countryForCalculation)) {
        const fallbackPlan = getFallbackTuitionPlan(countryForCalculation);
        if (fallbackPlan && plans.length > 0) {
          const selectedPlan = plans.find(p => p.id === fallbackPlan);
          if (selectedPlan) {
            setFormData(prev => ({ 
              ...prev, 
              tuitionPlan: fallbackPlan,
              plannedRevenue: selectedPlan.value + (prev.extendedStay ? (prev.extendedStayAmount || 0) : 0)
            }));
          }
        }
      } else {
        // FIX-02: If tuitionPlan is valid for country, just recalculate revenue
        const selectedPlan = plans.find(p => p.id === formData.tuitionPlan);
        if (selectedPlan) {
          setFormData(prev => ({ 
            ...prev, 
            plannedRevenue: selectedPlan.value + (prev.extendedStay ? (prev.extendedStayAmount || 0) : 0)
          }));
        }
      }
    }, [formData.country, formData.customCountry]);

    const [errors, setErrors] = React.useState({});

    const validateForm = () => {
      const newErrors = {};
      
      if (!formData.parentName || formData.parentName.trim().length < 2) {
        newErrors.parentName = 'Name must be at least 2 characters';
      }
      
      if (!formData.parentEmail || formData.parentEmail.trim() === '') {
        newErrors.parentEmail = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.parentEmail.trim())) {
        newErrors.parentEmail = 'Please enter a valid email address';
      }
      
      const phoneStr = String(formData.parentPhone || '');
      if (phoneStr && phoneStr.trim() !== '' && !/^[+]?[0-9\s\-\(\)]{6,15}$/.test(phoneStr.trim())) {
        newErrors.parentPhone = 'Please enter a valid phone number';
      }
      
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const [validationErrors, setValidationErrors] = React.useState([]);

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('⤵️ LeadForm submit raw formData:', JSON.parse(JSON.stringify(formData || {})));
      
      // Map form data to expected format
      const mappedLead = {
        id: lead?.id || formData.id || formData.leadId || '',
        date: formData.date || new Date().toISOString(),
        time: formData.time || '',
        parentName: formData.parentName || formData.name || formData.contactName || '',
        parentEmail: formData.parentEmail || formData.email || formData.contactEmail || '',
        parentPhone: formData.parentPhone || formData.phone || formData.contactPhone || '',
        country: formData.country || '',
        customCountry: formData.customCountry || '',
        status: formData.status || 'firstContact',
        source: formData.source || '',
        tuitionPlan: formData.tuitionPlan || '',
        plannedRevenue: Number(formData.plannedRevenue) || 0,
        actualRevenue: Number(formData.actualRevenue) || 0,
        extendedStay: formData.extendedStay ? "Yes" : "No",
        extendedStayAmount: formData.extendedStay ? (Number(formData.extendedStayAmount) || 0) : ""
      };
      
      console.log('🔍 About to validate:', JSON.parse(JSON.stringify(mappedLead)));
      const { valid, errors } = validateLeadData(mappedLead);
      console.log('✅ Validation result:', { valid, errors });
      
      if (!valid) { 
        setValidationErrors(errors); 
        return; 
      }
      
      setValidationErrors([]);
      console.log('⤵️ LeadForm mapped data:', JSON.parse(JSON.stringify(mappedLead)));
      onSave(mappedLead);
    };

    const handleChange = (e) => {
      const { name, value } = e.target;
      let updatedData = { ...formData, [name]: value };
      
      // Clear errors when user starts typing
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
      
      if (name === 'tuitionPlan') {
        const selectedPlan = tuitionPlans.find(p => p.id === value);
        if (selectedPlan) {
          // FIX-02: Use actual extendedStayAmount instead of hardcoded 2000
          updatedData.plannedRevenue = selectedPlan.value + (formData.extendedStay ? (formData.extendedStayAmount || 0) : 0);
        }
      }
      
      if (name === 'extendedStay') {
        const selectedPlan = tuitionPlans.find(p => p.id === formData.tuitionPlan);
        if (selectedPlan) {
          // FIX-01: EXTENDED STAY SYNC BUG - RULEBOOK v2.0 compliance
          if (value) {
            // If checked: extendedStay=true, extendedStayAmount=user_defined_amount
            updatedData.extendedStayAmount = formData.extendedStayAmount || 2000;
            updatedData.plannedRevenue = selectedPlan.value + updatedData.extendedStayAmount;
          } else {
            // FIX-01: If unchecked → ExtendedStay="No", ExtendedStayAmount="" (prazno)
            updatedData.extendedStayAmount = "";
            updatedData.plannedRevenue = selectedPlan.value;
          }
        }
      }
      
      if (name === 'extendedStayAmount') {
        const selectedPlan = tuitionPlans.find(p => p.id === formData.tuitionPlan);
        if (selectedPlan && formData.extendedStay) {
          updatedData.plannedRevenue = selectedPlan.value + (parseInt(value) || 0);
        }
      }
      
      setFormData(updatedData);
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.parentName', language)}</label>
            <input type="text" name="parentName" className={`input ${errors.parentName || validationErrors.find(e => e.field === 'parentName') ? 'border-red-500' : ''}`} value={formData.parentName} onChange={handleChange} required />
            {errors.parentName && <p className="text-red-500 text-sm mt-1">{errors.parentName}</p>}
            {validationErrors.find(e => e.field === 'parentName') && <p className="text-red-500 text-sm mt-1">{validationErrors.find(e => e.field === 'parentName').message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.parentEmail', language)}</label>
            <input type="email" name="parentEmail" className={`input ${errors.parentEmail || validationErrors.find(e => e.field === 'parentEmail') ? 'border-red-500' : ''}`} value={formData.parentEmail} onChange={handleChange} required />
            {errors.parentEmail && <p className="text-red-500 text-sm mt-1">{errors.parentEmail}</p>}
            {validationErrors.find(e => e.field === 'parentEmail') && <p className="text-red-500 text-sm mt-1">{validationErrors.find(e => e.field === 'parentEmail').message}</p>}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.parentPhone', language)}</label>
            <input type="tel" name="parentPhone" className={`input ${errors.parentPhone ? 'border-red-500' : ''}`} value={formData.parentPhone} onChange={handleChange} />
            {errors.parentPhone && <p className="text-red-500 text-sm mt-1">{errors.parentPhone}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.country', language)}</label>
            <select name="country" className="input" value={formData.country} onChange={handleChange}>
              <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
              <option value="Croatia">Croatia</option>
              <option value="Serbia">Serbia</option>
              <option value="Montenegro">Montenegro</option>
              <option value="Slovenia">Slovenia</option>
              <option value="Other">Other</option>
            </select>
            {formData.country === 'Other' && (
              <input 
                type="text" 
                name="customCountry" 
                className="input mt-2" 
                value={formData.customCountry || ''} 
                onChange={handleChange} 
                placeholder="Enter country name"
                required
              />
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.status', language)}</label>
            <select name="status" className="input" value={formData.status} onChange={handleChange}>
              <option value="firstContact">{t('leads.firstContact', language)}</option>
              <option value="visited">{t('leads.visited', language)}</option>
              <option value="qualified">{t('leads.qualified', language)}</option>
              <option value="enrolled">{t('leads.enrolled', language)}</option>
              <option value="postponed">{t('leads.postponed', language)}</option>
              <option value="rejected">{t('leads.rejected', language)}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.source', language)}</label>
            <input type="text" name="source" className="input" value={formData.source} onChange={handleChange} placeholder="Website, Social Media, etc." />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.tuitionPlan', language)}</label>
          <select name="tuitionPlan" className="input" value={formData.tuitionPlan} onChange={handleChange}>
            {tuitionPlans.map(plan => (
              <option key={plan.id} value={plan.id}>{plan.name}</option>
            ))}
          </select>
          <div className="mt-3 space-y-2">
            <label className="flex items-center gap-2">
              <input 
                type="checkbox" 
                name="extendedStay" 
                checked={formData.extendedStay} 
                onChange={(e) => handleChange({target: {name: 'extendedStay', value: e.target.checked}})}
                className="rounded"
              />
              <span className="text-sm">Produženi boravak</span>
            </label>
            {formData.extendedStay && (
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Iznos produženog boravka (KM)</label>
                <input 
                  type="number" 
                  name="extendedStayAmount" 
                  className="input" 
                  value={formData.extendedStayAmount} 
                  onChange={handleChange}
                  placeholder="2000"
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.plannedRevenue', language)} (KM)</label>
            <input type="number" name="plannedRevenue" className="input" value={formData.plannedRevenue} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">{t('leads.actualRevenue', language)} (KM)</label>
            <input type="number" name="actualRevenue" className="input" value={formData.actualRevenue} onChange={handleChange} />
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button type="submit" className="btn btn-primary flex-1">{t('common.save', language)}</button>
          <button type="button" onClick={onCancel} className="btn btn-secondary flex-1">{t('common.cancel', language)}</button>
        </div>
      </form>
    );
  } catch (error) {
    console.error('LeadForm component error:', error);
    return null;
  }
}

export default LeadForm;