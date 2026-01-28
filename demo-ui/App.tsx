import React from 'react';
import { Sidebar } from 'isperience-ui-components 2/src/dist/components/Sidebar/Sidebar';
import { ArchiMateView } from '../src/components/ArchiMateView/ArchiMateView';

import './App.css';


const App: React.FC = () => {
  return (
    <div className="demo-ui-layout">
      <Sidebar />
      <div className="demo-ui-content">
        <ArchiMateView />
      </div>
    </div>
  );
};

export default App;
