import React, { useState, useEffect } from 'react';
import { getAllFormations, deleteFormation } from '../services/formationService';
import FormationModal from '../components/Modals/FormationModal';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';

const Formations = () => {
  const [formations, setFormations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailItem, setDetailItem] = useState(null);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await getAllFormations();
      setFormations(res.data);
    } catch (err) {
      toast.error('Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirmer la suppression ?')) return;
    try {
      await deleteFormation(id);
      toast.success('Formation supprimée');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  const handleEdit = (item) => { setEditItem(item); setShowModal(true); };
  const handleAdd = () => { setEditItem(null); setShowModal(true); };

  const formatDate = (d) => {
    return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Formations</h4>
        <button className="btn btn-warning" onClick={handleAdd}><FiPlus className="me-1" /> Créer</button>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-warning"></div></div>
      ) : (
        <div className="row g-3">
          {formations.map((f) => (
            <div className="col-md-6 col-lg-4" key={f.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0">{f.titre}</h5>
                    <span className="badge bg-secondary">{f.service}</span>
                  </div>
                  <p className="card-text small text-muted mb-1">
                    {f.lieu}<br />
                    {formatDate(f.date)}
                  </p>
                  {f.description && <p className="card-text small">{f.description}</p>}
                  <p className="card-text">
                    <span className="badge bg-info">{f.nombreBeneficiaires} bénéficiaire(s)</span>
                  </p>
                  <div className="d-flex gap-1">
                    <button className="btn btn-sm btn-outline-info" onClick={() => setDetailItem(detailItem?.id === f.id ? null : f)} title="Détails">
                      <FiEye />
                    </button>
                    <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(f)} title="Modifier">
                      <FiEdit2 />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(f.id)} title="Supprimer">
                      <FiTrash2 />
                    </button>
                  </div>
                  {detailItem?.id === f.id && (
                    <div className="mt-2 p-2 bg-dark rounded">
                      <strong>Bénéficiaires:</strong>
                      <ul className="list-unstyled mb-0 small">
                        {f.enseignants?.map((ens) => (
                          <li key={ens.id}>• {ens.ppr} - {ens.nom} ({ens.etablissementNom || 'N/A'})</li>
                        ))}
                        {(!f.enseignants || f.enseignants.length === 0) && <li className="text-muted">Aucun</li>}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {formations.length === 0 && (
            <div className="col-12 text-center text-muted py-5">Aucune formation</div>
          )}
        </div>
      )}

      <FormationModal
        show={showModal}
        onClose={() => { setShowModal(false); setEditItem(null); }}
        onSaved={loadData}
        formation={editItem}
      />
    </div>
  );
};

export default Formations;
