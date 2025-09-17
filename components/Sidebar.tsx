import React from 'react';

interface SidebarProps {
  isVisible: boolean;
  mode: 'components' | 'types';
}

const Sidebar: React.FC<SidebarProps> = ({ isVisible, mode }) => {
  if (!isVisible) {
    return <div className="w-80 hidden md:block"></div>; // Keep placeholder for layout
  }

  return (
    <div className="w-80 concept-card rounded-xl p-6 text-white shadow-xl hidden md:block">
      <h3 className="text-2xl font-bold mb-6 text-center">Conceptes Clau</h3>
      
      {mode === 'components' && (
        <div className="mb-6">
          <h4 className="text-xl font-semibold mb-4 text-center border-b border-white/30 pb-2">Components del Signe</h4>
          <div className="space-y-4">
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur">
              <h5 className="font-bold text-lg mb-2">SIGNIFICANT</h5>
              <p className="text-sm">La forma perceptible del signe (imatge, so, paraula...)</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur">
              <h5 className="font-bold text-lg mb-2">SIGNIFICAT</h5>
              <p className="text-sm">El concepte mental o idea que representa</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur">
              <h5 className="font-bold text-lg mb-2">REFERENT</h5>
              <p className="text-sm">L'objecte real del món físic</p>
            </div>
          </div>
        </div>
      )}

      {mode === 'types' && (
        <div>
          <h4 className="text-xl font-semibold mb-4 text-center border-b border-white/30 pb-2">Tipus de Signes</h4>
          <div className="space-y-4">
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur">
              <h5 className="font-bold text-lg mb-2">ÍNDEX</h5>
              <p className="text-sm">Signe amb relació causal o de proximitat</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur">
              <h5 className="font-bold text-lg mb-2">ICONA</h5>
              <p className="text-sm">Signe que s'assembla al seu objecte</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur">
              <h5 className="font-bold text-lg mb-2">SÍMBOL</h5>
              <p className="text-sm">Signe convencional, relació cultural</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;