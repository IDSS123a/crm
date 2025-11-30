import React, { useState } from 'react';
import { createLead } from '../utils/api';
import Toast from './Toast';

const LeadForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: '',
    source: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Name, Email, and Phone are required.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createLead(formData);
      Toast.success('Lead created successfully!');
      onSuccess();
      setFormData({ name: '', email: '', phone: '', status: '', source: '' });
    } catch (err) {
      Toast.error('Failed to create lead.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow-md rounded">
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        className="input"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        className="input"
      />
      <input
        type="text"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone"
        className="input"
      />
      <button type="submit" className="btn-primary">
        Submit
      </button>
    </form>
  );
};

export default LeadForm;
