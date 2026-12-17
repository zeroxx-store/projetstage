import React, { useState, useEffect } from 'react';
import { getAllEnseignants, deleteEnseignant } from '../services/enseignantService';
import { getAllEtablissements } from '../services/etablissementService';
import EnseignantModal from '../components/Modals/EnseignantModal';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const Enseignants = () => {
  const [enseignants, setEnseignants] = useState([]);
  const [etablissements, setEtablissements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [committedSearch, setCommittedSearch] = useState('');
  const [filterSexe, setFilterSexe] = useState('');
  const [filterEtablissement, setFilterEtablissement] = useState('');

  useEffect(() => { loadEtablissements(); }, []);

  useEffect(() => { loadData(); }, [committedSearch, filterSexe, filterEtablissement]);

  const loadEtablissements = async () => {
    try { const res = await getAllEtablissements(); setEtablissements(res.data); } catch (e) {}
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (committedSearch.trim()) params.q = committedSearch.trim();
      if (filterSexe) params.sexe = filterSexe;
      if (filterEtablissement) params.etablissementId = filterEtablissement;
      const res = await getAllEnseignants(params);
      setEnseignants(res.data);
    } catch (err) {
      toast.error('Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCommittedSearch(searchTerm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirmer la suppression ?')) return;
    try {
      await deleteEnseignant(id);
      toast.success('Enseignant supprimé');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  const handleEdit = (item) => { setEditItem(item); setShowModal(true); };
  const handleAdd = () => { setEditItem(null); setShowModal(true); };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Enseignants</h4>
        <button className="btn btn-success" onClick={handleAdd}><FiPlus className="me-1" /> Ajouter</button>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <form onSubmit={handleSearch}>
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Rechercher par nom ou PPR..." value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />
              <button className="btn btn-outline-primary" type="submit"><FiSearch /></button>
            </div>
          </form>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={filterSexe}
            onChange={(e) => setFilterSexe(e.target.value)}>
            <option value="">Tous les sexes</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={filterEtablissement}
            onChange={(e) => setFilterEtablissement(e.target.value)}>
            <option value="">Tous les établissements</option>
            {etablissements.map((e) => (<option key={e.id} value={e.id}>{e.nom}</option>))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-success"></div></div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle shadow-sm rounded">
            <thead className="table-success">
              <tr>
                <th>PPR</th>
                <th>Nom</th>
                <th>Sexe</th>
                <th>Établissement</th>
                <th style={{ width: 120 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enseignants.map((e) => (
                <tr key={e.id}>
                  <td><code>{e.ppr}</code></td>
                  <td>{e.nom}</td>
                  <td>{e.sexe === 'M' ? 'Masculin' : 'Féminin'}</td>
                  <td>{e.etablissementNom || '-'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(e)} title="Modifier">
                      <FiEdit2 />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(e.id)} title="Supprimer">
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
              {enseignants.length === 0 && (
                <tr><td colSpan="5" className="text-center text-muted py-4">Aucun enseignant</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <EnseignantModal
        show={showModal}
        onClose={() => { setShowModal(false); setEditItem(null); }}
        onSaved={loadData}
        enseignant={editItem}
      />
    </div>
  );
};

export default Enseignants;
