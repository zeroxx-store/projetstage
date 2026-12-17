import React, { useState, useEffect } from 'react';
import { createEnseignant, updateEnseignant } from '../../services/enseignantService';
import { getAllEtablissements } from '../../services/etablissementService';
import { toast } from 'react-toastify';

const EnseignantModal = ({ show, onClose, onSaved, enseignant }) => {
  const [form, setForm] = useState({ ppr: '', nom: '', sexe: 'M', etablissementId: '' });
  const [etablissements, setEtablissements] = useState([]);
  const [loading, setLoading] = useState(false);
  const isEdit = !!enseignant;

  useEffect(() => {
    loadEtablissements();
    if (enseignant) {
      setForm({ ppr: enseignant.ppr, nom: enseignant.nom, sexe: enseignant.sexe, etablissementId: enseignant.etablissementId });
    } else {
      setForm({ ppr: '', nom: '', sexe: 'M', etablissementId: '' });
    }
  }, [enseignant, show]);

  const loadEtablissements = async () => {
    try {
      const res = await getAllEtablissements();
      setEtablissements(res.data);
    } catch (err) {
      toast.error('Erreur lors du chargement des établissements');
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.ppr.trim() || !form.nom.trim() || !form.etablissementId) {
      toast.error('Tous les champs obligatoires doivent être remplis');
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await updateEnseignant(enseignant.id, form);
        toast.success('Enseignant modifié avec succès');
      } else {
        await createEnseignant(form);
        toast.success('Enseignant créé avec succès');
      }
      onSaved();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.ppr || 'Erreur lors de l\'enregistrement';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">{isEdit ? 'Modifier' : 'Ajouter'} un enseignant</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">PPR</label>
                <input type="text" className="form-control" name="ppr" value={form.ppr} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" name="nom" value={form.nom} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Sexe</label>
                <select className="form-select" name="sexe" value={form.sexe} onChange={handleChange}>
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Établissement</label>
                <select className="form-select" name="etablissementId" value={form.etablissementId} onChange={handleChange} required>
                  <option value="">Sélectionner...</option>
                  {etablissements.map((e) => (
                    <option key={e.id} value={e.id}>{e.nom}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Enregistrement...' : (isEdit ? 'Modifier' : 'Ajouter')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnseignantModal;
