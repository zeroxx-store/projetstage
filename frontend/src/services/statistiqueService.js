import api from './api';

export const getStatistiques = (params = {}) => api.get('/statistiques', { params });
