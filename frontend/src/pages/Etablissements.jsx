import React, { useState, useEffect } from 'react';
import { getAllEtablissements, deleteEtablissement } from '../services/etablissementService';
import EtablissementModal from '../components/Modals/EtablissementModal';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const Etablissements = () => {
  const [etablissements, setEtablissements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [committedSearch, setCommittedSearch] = useState('');
  const [filterNiveau, setFilterNiveau] = useState('');
  const [filterMilieu, setFilterMilieu] = useState('');

  useEffect(() => { loadData(); }, [committedSearch, filterNiveau, filterMilieu]);

  const loadData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (committedSearch.trim()) params.q = committedSearch.trim();
      if (filterNiveau) params.niveau = filterNiveau;
      if (filterMilieu) params.milieu = filterMilieu;
      const res = await getAllEtablissements(params);
      setEtablissements(res.data);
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
      await deleteEtablissement(id);
      toast.success('Établissement supprimé');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  const handleEdit = (item) => { setEditItem(item); setShowModal(true); };

  const handleAdd = () => { setEditItem(null); setShowModal(true); };

  const niveauLabel = { primaire: 'Primaire', college: 'Collège', lycee: 'Lycée' };
  const milieuLabel = { urbain: 'Urbain', rural: 'Rural' };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Établissements</h4>
        <button className="btn btn-primary" onClick={handleAdd}><FiPlus className="me-1" /> Ajouter</button>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <form onSubmit={handleSearch}>
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Rechercher par nom..." value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />
              <button className="btn btn-outline-primary" type="submit"><FiSearch /></button>
            </div>
          </form>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={filterNiveau}
            onChange={(e) => setFilterNiveau(e.target.value)}>
            <option value="">Tous les niveaux</option>
            <option value="primaire">Primaire</option>
            <option value="college">Collège</option>
            <option value="lycee">Lycée</option>
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={filterMilieu}
            onChange={(e) => setFilterMilieu(e.target.value)}>
            <option value="">Tous les milieux</option>
            <option value="urbain">Urbain</option>
            <option value="rural">Rural</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle shadow-sm rounded">
            <thead className="table-primary">
              <tr>
                <th>Nom</th>
                <th>Niveau</th>
                <th>Milieu</th>
                <th style={{ width: 120 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {etablissements.map((e) => (
                <tr key={e.id}>
                  <td>{e.nom}</td>
                  <td><span className="badge bg-info">{niveauLabel[e.niveau] || e.niveau}</span></td>
                  <td><span className="badge bg-secondary">{milieuLabel[e.milieu] || e.milieu}</span></td>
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
              {etablissements.length === 0 && (
                <tr><td colSpan="4" className="text-center text-muted py-4">Aucun établissement</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <EtablissementModal
        show={showModal}
        onClose={() => { setShowModal(false); setEditItem(null); }}
        onSaved={loadData}
        etablissement={editItem}
      />
    </div>
  );
};

export default Etablissements;
