import React, { useState, useEffect } from 'react';

// Pretpostavljamo da ove funkcije postoje u vašim utility datotekama
// Ako se datoteke zovu drugačije, morat ćemo prilagoditi putanje
import { apiFetchLeads, apiCreateLead, apiUpdateLead, apiDeleteLead } from '../utils/api';
import { loadFromGoogleSheets, syncToGoogleSheets, callGAS } from '../utils/googleSheets.js';
import { validateLeadData } from '../utils/validation.js';
// import { logUserActivity } from '../utils/activityLogger.js'; // REMOVED
import { clearCache } from '../utils/cache.js';
import { CONFIG } from '../config.js';
import { useAuth } from '../contexts/AuthContext';

// Pretpostavljamo da imate ove komponente
// import LeadsTable from '../components/LeadsTable.jsx';
// import Alert from '../components/Alert.jsx';
// import LeadFormModal from '../components/LeadFormModal.jsx';

// Privremene zamjene dok ne napravimo prave komponente
const LeadsTable = ({ leads, isLoading, onEdit, onDelete }) => (
  <div className="bg-gray-800 p-4 rounded-lg">
    <h3 className="text-white mb-2">Leads Table (Placeholder)</h3>
    {isLoading && <p className="text-white">Loading...</p>}
    {!isLoading && leads.length === 0 && <p className="text-white">No leads found.</p>}
    <ul>
      {leads.map(lead => (
        <li key={lead.id} className="text-gray-300 border-b border-gray-700 py-2 flex justify-between">
          <span>{lead.parentName} - {lead.parentEmail}</span>
          <div>
            <button onClick={() => onEdit(lead)} className="text-blue-400 mr-2">Edit</button>
            <button onClick={() => onDelete(lead.id)} className="text-red-400">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  </div>
);
const Alert = ({ type, message, onClose }) => (
    <div className={`p-4 mb-4 text-sm rounded-lg ${type === 'error' ? 'bg-red-900 text-red-300' : 'bg-blue-900 text-blue-300'}`} role="alert">
        {message}
        <button onClick={onClose} className="float-right font-bold">X</button>
    </div>
);
const LeadFormModal = ({ show, onClose, onSave, lead }) => {
    if (!show) return null;
    // Ovo je vrlo pojednostavljena forma
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-gray-800 p-6 rounded-lg w-1/3">
                <h2 className="text-white text-lg mb-4">{lead ? 'Edit Lead' : 'Add Lead'}</h2>
                <p className="text-gray-400 mb-4">Lead form placeholder. Saving will simulate success.</p>
                <div className="flex justify-end gap-4">
                    <button onClick={onClose} className="btn btn-secondary">Cancel</button>
                    <button onClick={() => onSave({ parentEmail: 'test@example.com', parentName: 'Test Parent' })} className="btn btn-primary">Save</button>
                </div>
            </div>
        </div>
    );
};


// Pretpostavka za t funkciju i sheetsConnected status
// U pravoj aplikaciji, ovo bi dolazilo iz Contexta ili propsa
const useMockContext = () => ({
  t: (key) => key.split('.').pop(), // Vraća zadnji dio ključa kao tekst
  sheetsConnected: true, // Pretpostavimo da je povezan za testiranje
  language: 'en',
  user: { id: 'user123', name: 'Demo User' } // Dodajemo mock korisnika
});


export default function Leads() {
  const { t, sheetsConnected, language, user } = useMockContext(); // Dohvaćamo i korisnika
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [alert, setAlert] = useState(null);

  const { user: authUser } = useAuth();

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      let data = await apiFetchLeads();
      if (sheetsConnected) {
        try {
          const sheetsData = await loadFromGoogleSheets();
          if (sheetsData && sheetsData.length > 0) {
            const combinedData = [...data];
            sheetsData.forEach(sheetLead => {
              if (!combinedData.find(localLead => localLead.email === sheetLead.email)) {
                combinedData.push(sheetLead);
              }
            });
            data = combinedData;
          }
        } catch (sheetsError) {
          console.warn('Could not load from Google Sheets:', sheetsError);
        }
      }
      setLeads(data);
    } catch (error) {
      console.error('Failed to fetch leads:', error);
      setAlert({ type: 'error', message: 'Failed to load leads data.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddLead = () => {
    setEditingLead(null);
    setShowModal(true);
  };

  const handleEditLead = (lead) => {
    setEditingLead(lead);
    setShowModal(true);
  };

  const handleSaveLead = async (leadData) => {
    try {
      const validation = validateLeadData(leadData);
      if (!validation.valid) {
        const errorMessages = validation.errors.map(e => e.message).join(', ');
        setAlert({ type: 'error', message: errorMessages });
        return;
      }

      const dataToSave = {
        ...leadData,
        id: editingLead ? editingLead.id : `lead_${Date.now()}`,
        date: leadData.date || new Date().toISOString().split('T')[0],
        time: leadData.time || new Date().toTimeString().split(' ')[0]
      };

      if (sheetsConnected) {
        await syncToGoogleSheets(dataToSave, editingLead);
      }
      
      logActivity(editingLead ? 'Lead Updated' : 'Lead Created', `Lead: ${dataToSave.parentEmail}`, user); // UPDATED
      clearCache(CONFIG.CACHE.KEYS.LEADS); // FIXED
      
      setShowModal(false);
      setEditingLead(null);
      setAlert({ type: 'success', message: `Lead successfully ${editingLead ? 'updated' : 'saved'}!` });
      fetchLeads(); // Ponovno učitaj leadove
    } catch (error) {
      console.error('Failed to save lead:', error);
      setAlert({ type: 'error', message: 'Failed to save lead.' });
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;

    try {
      // Ovdje bi išla logika za brisanje (npr. poziv API-ja)
      // Za sada, samo filtriramo stanje
      setLeads(prevLeads => prevLeads.filter(lead => lead.id !== leadId));
      
      if (sheetsConnected) {
        // await callGAS('deleteLead', { id: leadId });
      }

      logActivity('Lead Deleted', `Lead ID: ${leadId}`, user); // UPDATED
      setAlert({ type: 'success', message: 'Lead deleted successfully.' });
    } catch (error) {
      console.error('Failed to delete lead:', error);
      setAlert({ type: 'error', message: 'Failed to delete lead.' });
    }
  };

  const handleCloseAlert = () => {
    setAlert(null);
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t('navigation.leads')}</h1>
        <button onClick={handleAddLead} className="btn btn-primary">
          {t('leads.add_lead')}
        </button>
      </div>

      {alert && <Alert type={alert.type} message={alert.message} onClose={handleCloseAlert} />}

      <LeadFormModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSaveLead}
        lead={editingLead}
      />

      <LeadsTable
        leads={leads}
        isLoading={isLoading}
        onEdit={handleEditLead}
        onDelete={handleDeleteLead}
      />

      <div>
        <h1>Welcome, {authUser?.name}</h1>
        <ul>
          {leads.map((lead) => (
            <li key={lead.id}>{lead.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
