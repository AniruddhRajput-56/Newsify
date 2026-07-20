import React from 'react';

/**
 * Loader Component
 * Displays a Bootstrap spinner while data is loading
 */
function Loader() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
      <div className="text-center">
        {/* Bootstrap Spinner */}
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted">
          <i className="bi bi-hourglass-split"></i> Loading news...
        </p>
      </div>
    </div>
  );
}

export default Loader;
