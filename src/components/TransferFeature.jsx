import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import girlsImage from '../assets/palmpay girls.jpg';


const TransferFeature = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#f1f0fe' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          <Col lg={6} className="pe-lg-5 mb-5 mb-lg-0">
            <h2 className="display-4 fw-bold mb-4 text-start" style={{ color: '#4A009D', lineHeight: '1.2' }}>
              Stop paying to send money
            </h2>
            <div className="fs-5 mb-5" style={{ color: '#333' }}>
              <p className="mb-1 text-start">PalmPay gives you</p>
              <p className="fw-bold mb-1 text-start" style={{ color: '#8E67C9' }}>unlimited free bank transfers</p>
              <p className='text-start'>- no daily limits, no hidden fees.</p>
            </div>

            <div 
              className="d-inline-block py-2 px-4 rounded-2 text-white fw-bold"
              style={{ 
                backgroundColor: '#9000FF', 
                boxShadow: '4px 4px 0px #FFBB00',
                fontSize: '1.1rem'
              }}
            >
              99.95% success rate within 10 seconds!
            </div>
          </Col>

        
          <Col lg={6}>
            <div className="position-relative">
              <img 
                src={girlsImage} 
                alt="Friends using PalmPay" 
                className="img-fluid w-100 shadow-sm"
                style={{ 
                  borderRadius: '60px',
                  objectFit: 'cover'
                }}
              />
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default TransferFeature;