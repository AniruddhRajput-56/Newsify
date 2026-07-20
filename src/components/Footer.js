import React from 'react';

/**
 * Footer Component
 * Displays footer with copyright, about, and contact information
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container-fluid">
        <div className="row">
          {/* Copyright Section */}
          <div className="col-md-4 mb-3 mb-md-0">
            <h6 className="fw-bold mb-2">
              <i className="bi bi-newspaper"></i> News Pulse
            </h6>
            <p className="small">
              © {currentYear} News Pulse. All rights reserved.
            </p>
          </div>

          {/* About Section */}
          <div className="col-md-4 mb-3 mb-md-0">
            <h6 className="fw-bold mb-2">About</h6>
            <p className="small">
              News Pulse is a modern news aggregation platform that brings you the latest
              news from around the world in multiple languages and categories.
            </p>
          </div>

          {/* Contact Section */}
          <div className="col-md-4">
            <h6 className="fw-bold mb-2">Contact</h6>
            <div className="small">
              <p className="mb-1">
                <i className="bi bi-envelope"></i> Email:{' '}
                <a href="mailto:info@newspulse.com" className="text-white-50">
                  info@newspulse.com
                </a>
              </p>
              <p className="mb-1">
                <i className="bi bi-telephone"></i> Phone:{' '}
                <span className="text-white-50">+91 (79) 2600-1234</span>
              </p>
              <p className="mb-0">
                <i className="bi bi-geo-alt"></i> Address:{' '}
                <span className="text-white-50"> News Pulse Office, Satellite Road, Ahmedabad, Gujarat 380015, India</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
