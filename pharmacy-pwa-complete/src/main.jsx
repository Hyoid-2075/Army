
import React from 'react';
import ReactDOM from 'react-dom/client';
import { IonApp, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Medications from './pages/Medications.jsx';
import LowStock from './pages/LowStock.jsx';
import Expiry30d from './pages/Expiry30d.jsx';
import Expiry90d from './pages/Expiry90d.jsx';
import Expiry180d from './pages/Expiry180d.jsx';
import Expiry270d from './pages/Expiry270d.jsx';
import LabelPrint from './pages/LabelPrint.jsx';
import PatientHN from './pages/PatientHN.jsx';
import Tables from './pages/Tables.jsx';
import TableRows from './pages/TableRows.jsx';
import RowEditor from './pages/RowEditor.jsx';
import './styles.css';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

setupIonicReact();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <IonApp>
      <IonReactRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meds" element={<Medications />} />
          <Route path="/lowstock" element={<LowStock />} />
          <Route path="/expiry30d" element={<Expiry30d />} />
          <Route path="/expiry90d" element={<Expiry90d />} />
          <Route path="/expiry180d" element={<Expiry180d />} />
          <Route path="/expiry270d" element={<Expiry270d />} />
          <Route path="/label" element={<LabelPrint />} />
          <Route path="/patient" element={<PatientHN />} />
          <Route path="/tables" element={<Tables />} />
          <Route path="/table/:table" element={<TableRows />} />
          <Route path="/table/:table/row/:id" element={<RowEditor />} />
          <Route path="*" element={<Navigate to='/' replace />} />
        </Routes>
      </IonReactRouter>
    </IonApp>
  </React.StrictMode>
);
