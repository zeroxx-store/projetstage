import React, { useState, useEffect } from 'react';
import { createFormation, updateFormation } from '../../services/formationService';
import { getAllEnseignants } from '../../services/enseignantService';
import { getAllEtablissements } from '../../services/etablissementService';
import { toast } from 'react-toastify';

const FormationModal = ({ show, onClose, onSaved, formation }) => {
  const [form, setForm] = useState({
    titre: '', date: '', lieu: '', description: '', service: '', enseignantsIds: [],
  });
  const [enseignants, setEnseignants] = useState([]);
  const [etablissements, setEtablissements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchEnseignant, setSearchEnseignant] = useState('');
  const [enseignantFilterEtab, setEnseignantFilterEtab] = useState('');
  const isEdit = !!formation;

  useEffect(() => {
    loadEnseignants();
    loadEtablissements();
    if (formation) {
      const d = new Date(formation.date);
      const dateStr = d.toISOString().slice(0, 16);
      setForm({
        titre: formation.titre,
        date: dateStr,
        lieu: formation.lieu,
        description: formation.description || '',
        service: formation.service,
        enseignantsIds: formation.enseignantsIds || [],
      });
    } else {
      setForm({ titre: '', date: '', lieu: '', description: '', service: '', enseignantsIds: [] });
    }
  }, [formation, show]);

  const loadEnseignants = async () => {
    try {
      const res = await getAllEnseignants();
      setEnseignants(res.data);
    } catch (err) {
      toast.error('Erreur lors du chargement des enseignants');
    }
  };

  const loadEtablissements = async () => {
    try {
      const res = await getAllEtablissements();
      setEtablissements(res.data);
    } catch (err) {
      toast.error('Erreur lors du chargement des établissements');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEnseignantToggle = (id) => {
    setForm((prev) => {
      const ids = prev.enseignantsIds.includes(id)
        ? prev.enseignantsIds.filter((eid) => eid !== id)
        : [...prev.enseignantsIds, id];
      return { ...prev, enseignantsIds: ids };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titre.trim() || !form.date || !form.lieu.trim() || !form.service.trim()) {
      toast.error('Tous les champs obligatoires doivent être remplis');
      return;
    }
    const payload = { ...form, date: new Date(form.date + ':00').toISOString() };
    setLoading(true);
    try {
      if (isEdit) {
        await updateFormation(formation.id, payload);
        toast.success('Formation modifiée avec succès');
      } else {
        await createFormation(payload);
        toast.success('Formation créée avec succès');
      }
      onSaved();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.error || 'Erreur lors de l\'enregistrement';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-warning text-white">
            <h5 className="modal-title">{isEdit ? 'Modifier' : 'Créer'} une formation</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Titre</label>
                  <input type="text" className="form-control" name="titre" value={form.titre} onChange={handleChange} required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date</label>
                  <input type="datetime-local" className="form-control" name="date" value={form.date} onChange={handleChange} required />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Lieu</label>
                  <input type="text" className="form-control" name="lieu" value={form.lieu} onChange={handleChange} required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Service organisateur</label>
                  <input type="text" className="form-control" name="service" value={form.service} onChange={handleChange} required />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea className="form-control" name="description" rows="2" value={form.description} onChange={handleChange}></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Bénéficiaires ({form.enseignantsIds.length} sélectionné(s))</label>
                <div className="row g-2 mb-2">
                  <div className="col-md-6">
                    <input type="text" className="form-control" placeholder="Rechercher par nom ou PPR..." value={searchEnseignant} onChange={(e) => setSearchEnseignant(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <select className="form-select" value={enseignantFilterEtab} onChange={(e) => setEnseignantFilterEtab(e.target.value)}>
                      <option value="">Tous les établissements</option>
                      {etablissements.map((etab) => (
                        <option key={etab.id} value={etab.id}>{etab.nom}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="border rounded p-2" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  {enseignants
                    .filter((ens) => {
                      if (searchEnseignant) {
                        const q = searchEnseignant.toLowerCase();
                        if (!ens.nom.toLowerCase().includes(q) && !ens.ppr.toLowerCase().includes(q)) return false;
                      }
                      if (enseignantFilterEtab && ens.etablissementId !== enseignantFilterEtab) return false;
                      return true;
                    })
                    .map((ens) => (
                    <div key={ens.id} className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={form.enseignantsIds.includes(ens.id)}
                        onChange={() => handleEnseignantToggle(ens.id)}
                        id={`ens-${ens.id}`}
                      />
                      <label className="form-check-label" htmlFor={`ens-${ens.id}`}>
                        {ens.ppr} - {ens.nom} ({ens.etablissementNom || 'N/A'})
                      </label>
                    </div>
                  ))}
                  {enseignants.length === 0 && <p className="text-muted m-0">Aucun enseignant disponible</p>}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>
              <button type="submit" className="btn btn-warning" disabled={loading}>
                {loading ? 'Enregistrement...' : (isEdit ? 'Modifier' : 'Créer')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormationModal;
