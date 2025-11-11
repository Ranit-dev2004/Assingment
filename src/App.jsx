import React from 'react';
import PageSelector from './Pages/PageSelector'; 
const appStyles = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#f3f4f6',
};

function App() {
  return (
    <div style={appStyles}>
      <PageSelector />
    </div>
  );
}

export default App;