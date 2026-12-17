import api from './api';

export const getAllEnseignants = (params) => api.get('/enseignants', { params });
export const getEnseignantById = (id) => api.get(`/enseignants/${id}`);
export const createEnseignant = (data) => api.post('/enseignants', data);
export const updateEnseignant = (id, data) => api.put(`/enseignants/${id}`, data);
export const deleteEnseignant = (id) => api.delete(`/enseignants/${id}`);
