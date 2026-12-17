import api from './api';

export const getAllEtablissements = (params) => api.get('/etablissements', { params });
export const getEtablissementById = (id) => api.get(`/etablissements/${id}`);
export const createEtablissement = (data) => api.post('/etablissements', data);
export const updateEtablissement = (id, data) => api.put(`/etablissements/${id}`, data);
export const deleteEtablissement = (id) => api.delete(`/etablissements/${id}`);
