import React, { useState, useEffect } from 'react';
import { createEtablissement, updateEtablissement } from '../../services/etablissementService';
import { toast } from 'react-toastify';

const EtablissementModal = ({ show, onClose, onSaved, etablissement }) => {
  const [form, setForm] = useState({ nom: '', niveau: 'college', milieu: 'urbain' });
  const [loading, setLoading] = useState(false);
  const isEdit = !!etablissement;

  useEffect(() => {
    if (etablissement) {
      setForm({ nom: etablissement.nom, niveau: etablissement.niveau, milieu: etablissement.milieu });
    } else {
      setForm({ nom: '', niveau: 'college', milieu: 'urbain' });
    }
  }, [etablissement, show]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nom.trim()) {
      toast.error('Le nom est obligatoire');
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await updateEtablissement(etablissement.id, form);
        toast.success('Établissement modifié avec succès');
      } else {
        await createEtablissement(form);
        toast.success('Établissement créé avec succès');
      }
      onSaved();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.nom || 'Erreur lors de l\'enregistrement';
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
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">{isEdit ? 'Modifier' : 'Ajouter'} un établissement</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" name="nom" value={form.nom} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Niveau</label>
                <select className="form-select" name="niveau" value={form.niveau} onChange={handleChange}>
                  <option value="primaire">Primaire</option>
                  <option value="college">Collège</option>
                  <option value="lycee">Lycée</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Milieu</label>
                <select className="form-select" name="milieu" value={form.milieu} onChange={handleChange}>
                  <option value="urbain">Urbain</option>
                  <option value="rural">Rural</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Enregistrement...' : (isEdit ? 'Modifier' : 'Ajouter')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EtablissementModal;
