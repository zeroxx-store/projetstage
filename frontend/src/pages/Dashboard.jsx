import React, { useState, useEffect } from 'react';
import { getAllEtablissements } from '../services/etablissementService';
import { getAllEnseignants } from '../services/enseignantService';
import { getAllFormations } from '../services/formationService';
import { getStatistiques } from '../services/statistiqueService';
import PieChart from '../components/Charts/PieChart';
import BarChart from '../components/Charts/BarChart';
import { FiBook, FiUsers, FiCalendar, FiAward } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState({
    etablissements: 0, enseignants: 0, formations: 0, beneficiaires: 0,
  });
  const [statData, setStatData] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [etabRes, ensRes, formRes, statRes] = await Promise.all([
        getAllEtablissements(), getAllEnseignants(), getAllFormations(), getStatistiques(),
      ]);
      setStats({
        etablissements: etabRes.data.length,
        enseignants: ensRes.data.length,
        formations: formRes.data.length,
        beneficiaires: statRes.data.totalBeneficiaires || 0,
      });
      setStatData(statRes.data);
    } catch (err) {
      console.error('Erreur chargement dashboard', err);
    }
  };

  const cards = [
    { label: 'Établissements', value: stats.etablissements, icon: <FiBook size={32} />, color: 'primary' },
    { label: 'Enseignants', value: stats.enseignants, icon: <FiUsers size={32} />, color: 'success' },
    { label: 'Formations', value: stats.formations, icon: <FiCalendar size={32} />, color: 'warning' },
    { label: 'Bénéficiaires', value: stats.beneficiaires, icon: <FiAward size={32} />, color: 'info' },
  ];

  return (
    <div>
      <h4 className="mb-4 fw-bold">Tableau de bord</h4>
      <div className="row g-3 mb-4">
        {cards.map((card, idx) => (
          <div className="col-md-3 col-6" key={idx}>
            <div className={`card border-0 shadow-sm bg-${card.color} text-white h-100`}>
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <h6 className="card-title mb-1 opacity-75">{card.label}</h6>
                  <h2 className="mb-0 fw-bold">{card.value}</h2>
                </div>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        {statData && (
          <>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <PieChart data={statData.repartitionSexe} title="Répartition par sexe" colors={['#007bff', '#dc3545']} />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <PieChart data={statData.repartitionMilieu?.reduce((acc, item) => ({...acc, [item.nom]: item.count}), {})} title="Répartition par milieu" colors={['#28a745', '#ffc107']} />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <BarChart data={statData.repartitionDirection} title="Par direction" color="#007bff" />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <BarChart data={statData.repartitionNiveau} title="Par niveau" color="#17a2b8" />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
