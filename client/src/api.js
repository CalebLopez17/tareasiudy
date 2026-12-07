import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getKpis = () => api.get('/kpis').then((r) => r.data);

export const simularMantenimiento = (data) => api.post('/simulacion', data).then((r) => r.data);

export const getEquipos = () => api.get('/equipos').then((r) => r.data);
export const crearEquipo = (data) => api.post('/equipos', data).then((r) => r.data);

export const getTecnicos = () => api.get('/tecnicos').then((r) => r.data);
export const getPiezas = () => api.get('/piezas').then((r) => r.data);

export const getOrdenes = (params) => api.get('/ordenes', { params }).then((r) => r.data);
export const getOrden = (id) => api.get(`/ordenes/${id}`).then((r) => r.data);
export const crearOrden = (data) => api.post('/ordenes', data).then((r) => r.data);
export const cambiarEstado = (id, estado) =>
  api.patch(`/ordenes/${id}/estado`, { estado }).then((r) => r.data);
export const eliminarOrden = (id) => api.delete(`/ordenes/${id}`).then((r) => r.data);

export default api;
