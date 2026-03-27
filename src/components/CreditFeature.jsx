import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import creditImage from '../assets/credit.jpg';

const CreditFeature = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img 
                src={creditImage} 
                alt="PalmPay Credit for small business" 
                className="img-fluid w-100"
                style={{ 
                  borderRadius: '60px', 
                  objectFit: 'cover',
                  maxHeight: '550px'
                }}
              />
            </div>
          </Col>

          <Col lg={6} className="ps-lg-5 text-center text-lg-end">
            <h2 className="display-4 fw-bold mb-4" style={{ color: '#4A009D', lineHeight: '1.2' }}>
              Get credit when you <br /> need it
            </h2>
            <div className="fs-5 mb-5 text-muted ms-auto" style={{ maxWidth: '450px' }}>
              <p>
                With instant approval and transparent pricing, credit on PalmPay helps you move forward.
              </p>
            </div>

            <div 
              className="d-inline-block py-3 px-5 rounded-2 text-white fw-bold"
              style={{ 
                backgroundColor: '#9000FF', 
                boxShadow: '6px 6px 0px #FFBB00', 
                fontSize: '1.1rem'
              }}
            >
              Fuel your next move
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default CreditFeature;
