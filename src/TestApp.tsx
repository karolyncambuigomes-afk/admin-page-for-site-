import React from 'react';

export const TestApp: React.FC = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Admin Panel Test</h1>
      <p>If you can see this, the React app is working!</p>
      <div style={{ background: '#f0f0f0', padding: '10px', margin: '10px 0' }}>
        <h2>Debug Info:</h2>
        <p>✅ React is rendering</p>
        <p>✅ Components are loading</p>
        <p>✅ No JavaScript errors</p>
      </div>
    </div>
  );
};
