export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
};

export const formatDateShort = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const niveauLabels = {
  primaire: 'Primaire',
  college: 'Collège',
  lycee: 'Lycée',
};

export const milieuLabels = {
  urbain: 'Urbain',
  rural: 'Rural',
};

export const genderLabels = {
  M: 'Masculin',
  F: 'Féminin',
};

export const getNiveauBadgeClass = (niveau) => {
  const map = { primaire: 'info', college: 'primary', lycee: 'secondary' };
  return map[niveau] || 'dark';
};

export const getMilieuBadgeClass = (milieu) => {
  const map = { urbain: 'success', rural: 'warning' };
  return map[milieu] || 'dark';
};

export const toInputDateValue = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toISOString().slice(0, 16);
};
