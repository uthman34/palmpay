import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Security = () => {
  return (
    <section className="py-5 bg-white">
      <Container className="py-5 text-center">
        {/* Main Title */}
        <h2 className="fw-bold display-5 mb-5" style={{ color: '#4A009D' }}>
          Your money's safe space
        </h2>

        {/* Regulatory Logos Row */}
        <div className="d-flex justify-content-center align-items-center gap-5 mb-5 flex-wrap">
          <div className="d-flex align-items-center gap-2">
             <span className="small fw-bold text-muted">Licenced by <br/> the CBN</span>
             <img src="https://via.placeholder.com/50" alt="CBN Logo" height="50" />
          </div>
          <div className="d-flex align-items-center gap-2">
             <span className="small fw-bold text-muted">Deposits <br/> insured by</span>
             <img src="https://via.placeholder.com/80x40" alt="NDIC Logo" height="40" />
          </div>
        </div>

        {/* Three Column Trust Grid */}
        <Row className="mt-5 pt-4">
          <Col md={4} className="px-4 border-end border-muted">
            <h5 className="fw-bold mb-3" style={{ color: '#4A009D' }}>Licenced by the CBN</h5>
            <p className="text-muted small px-lg-3">
              We are fully licensed by the Central Bank of Nigeria, so you can bank with confidence knowing your money is always in safe hands.
            </p>
          </Col>

          <Col md={4} className="px-4 border-end border-muted">
            <h5 className="fw-bold mb-3" style={{ color: '#4A009D' }}>Reliable</h5>
            <p className="text-muted small px-lg-3">
              We safeguard your data and funds with advanced encryption, fraud detection, and multiple authentication layers.
            </p>
          </Col>

          <Col md={4} className="px-4">
            <h5 className="fw-bold mb-3" style={{ color: '#4A009D' }}>24/7 Support</h5>
            <p className="text-muted small px-lg-3">
              Our customer care and fraud desk are available 24/7, with in-app reporting tools for instant support whenever you need it.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Security;