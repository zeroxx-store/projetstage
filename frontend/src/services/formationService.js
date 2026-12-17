import api from './api';

export const getAllFormations = () => api.get('/formations');
export const getFormationById = (id) => api.get(`/formations/${id}`);
export const createFormation = (data) => api.post('/formations', data);
export const updateFormation = (id, data) => api.put(`/formations/${id}`, data);
export const deleteFormation = (id) => api.delete(`/formations/${id}`);
export const addEnseignantToFormation = (formationId, enseignantId) =>
  api.post(`/formations/${formationId}/enseignants`, `"${enseignantId}"`, {
    headers: { 'Content-Type': 'text/plain' },
  });
export const removeEnseignantFromFormation = (formationId, enseignantId) =>
  api.delete(`/formations/${formationId}/enseignants/${enseignantId}`);
