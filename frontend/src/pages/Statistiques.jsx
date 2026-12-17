import React, { useState, useEffect } from 'react';
import { getStatistiques } from '../services/statistiqueService';
import { getAllEtablissements } from '../services/etablissementService';
import PieChart from '../components/Charts/PieChart';
import BarChart from '../components/Charts/BarChart';
import { toast } from 'react-toastify';

const Statistiques = () => {
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({ debut: '', fin: '', service: '', niveau: '', milieu: '' });
  const [etablissements, setEtablissements] = useState([]);

  useEffect(() => {
    loadEtablissements();
    loadStats();
  }, []);

  const loadEtablissements = async () => {
    try {
      const res = await getAllEtablissements();
      setEtablissements(res.data);
    } catch (err) { /* ignore */ }
  };

  const loadStats = async (filterParams = {}) => {
    try {
      const params = {};
      if (filterParams.debut) params.debut = filterParams.debut;
      if (filterParams.fin) params.fin = filterParams.fin;
      if (filterParams.service) params.service = filterParams.service;
      if (filterParams.niveau) params.niveau = filterParams.niveau;
      if (filterParams.milieu) params.milieu = filterParams.milieu;
      const res = await getStatistiques(params);
      setStats(res.data);
    } catch (err) {
      toast.error('Erreur lors du chargement des statistiques');
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApplyFilters = () => {
    const activeFilters = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) activeFilters[k] = v; });
    loadStats(activeFilters);
  };

  const handleReset = () => {
    setFilters({ debut: '', fin: '', service: '', niveau: '', milieu: '' });
    loadStats();
  };

  const csvEscape = (val) => {
    const s = String(val);
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  };

  const handleExportCSV = () => {
    if (!stats) return;
    const rows = [
      ['Indicateur', 'Valeur'],
      ['Total Bénéficiaires', stats.totalBeneficiaires],
    ];
    if (stats.repartitionSexe) {
      Object.entries(stats.repartitionSexe).forEach(([k, v]) => rows.push([`Sexe: ${k === 'M' ? 'Masculin' : 'Féminin'}`, v]));
    }
    if (stats.repartitionDirection) {
      stats.repartitionDirection.forEach((item) => rows.push([`Direction: ${item.nom}`, item.count]));
    }
    if (stats.repartitionEtablissement) {
      stats.repartitionEtablissement.forEach((item) => rows.push([`Établissement: ${item.nom}`, item.count]));
    }
    if (stats.repartitionNiveau) {
      stats.repartitionNiveau.forEach((item) => rows.push([`Niveau: ${item.nom}`, item.count]));
    }
    if (stats.repartitionMilieu) {
      stats.repartitionMilieu.forEach((item) => rows.push([`Milieu: ${item.nom}`, item.count]));
    }
    const bom = '\uFEFF';
    const csv = bom + rows.map((r) => r.map(csvEscape).join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'statistiques.csv';
    link.click();
    toast.success('Fichier CSV exporté');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Statistiques</h4>
        {stats && (
          <button className="btn btn-outline-success" onClick={handleExportCSV}>
            Exporter CSV
          </button>
        )}
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-2 align-items-end">
            <div className="col-md-2">
              <label className="form-label small">Date début</label>
              <input type="date" className="form-control form-control-sm" name="debut" value={filters.debut} onChange={handleFilterChange} />
            </div>
            <div className="col-md-2">
              <label className="form-label small">Date fin</label>
              <input type="date" className="form-control form-control-sm" name="fin" value={filters.fin} onChange={handleFilterChange} />
            </div>
            <div className="col-md-2">
              <label className="form-label small">Service</label>
              <input type="text" className="form-control form-control-sm" name="service" value={filters.service} onChange={handleFilterChange} placeholder="DSI, DPE..." />
            </div>
            <div className="col-md-2">
              <label className="form-label small">Niveau</label>
              <select className="form-select form-select-sm" name="niveau" value={filters.niveau} onChange={handleFilterChange}>
                <option value="">Tous</option>
                <option value="primaire">Primaire</option>
                <option value="college">Collège</option>
                <option value="lycee">Lycée</option>
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label small">Milieu</label>
              <select className="form-select form-select-sm" name="milieu" value={filters.milieu} onChange={handleFilterChange}>
                <option value="">Tous</option>
                <option value="urbain">Urbain</option>
                <option value="rural">Rural</option>
              </select>
            </div>
            <div className="col-md-2 d-flex gap-1">
              <button className="btn btn-primary btn-sm flex-grow-1" onClick={handleApplyFilters}>Filtrer</button>
              <button className="btn btn-outline-secondary btn-sm" onClick={handleReset}>Reset</button>
            </div>
          </div>
        </div>
      </div>

      {stats ? (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="card border-0 shadow-sm bg-info text-white">
                <div className="card-body text-center">
                  <h6 className="opacity-75">Total Bénéficiaires</h6>
                  <h2 className="fw-bold mb-0">{stats.totalBeneficiaires}</h2>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <PieChart data={stats.repartitionSexe} title="Par sexe" colors={['#007bff', '#dc3545']} />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <PieChart data={stats.repartitionMilieu?.reduce((acc, item) => ({...acc, [item.nom]: item.count}), {})} title="Par milieu" colors={['#28a745', '#ffc107']} />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <BarChart data={stats.repartitionEtablissement} title="Par établissement" color="#007bff" />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <BarChart data={stats.repartitionNiveau} title="Par niveau" color="#17a2b8" />
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow-sm mt-4">
            <div className="card-header bg-dark"><strong>Tableau récapitulatif</strong></div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered mb-0">
                  <thead className="table-dark">
                    <tr><th>Indicateur</th><th>Valeur</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Total bénéficiaires</td><td><strong>{stats.totalBeneficiaires}</strong></td></tr>
                    {stats.repartitionSexe && Object.entries(stats.repartitionSexe).map(([k, v]) => (
                      <tr key={k}><td>Sexe: {k === 'M' ? 'Masculin' : 'Féminin'}</td><td>{v}</td></tr>
                    ))}
                    {stats.repartitionEtablissement?.map((item, i) => (
                      <tr key={`etab-${i}`}><td>Étab: {item.nom}</td><td>{item.count}</td></tr>
                    ))}
                    {stats.repartitionNiveau?.map((item, i) => (
                      <tr key={`niv-${i}`}><td>Niveau: {item.nom}</td><td>{item.count}</td></tr>
                    ))}
                    {stats.repartitionMilieu?.map((item, i) => (
                      <tr key={`mil-${i}`}><td>Milieu: {item.nom}</td><td>{item.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
      )}
    </div>
  );
};

export default Statistiques;
