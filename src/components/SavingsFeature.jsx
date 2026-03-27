import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import savingsImage from '../assets/savings.jpg';

const SavingsFeature = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img 
                src={savingsImage} 
                alt="Savings feature" 
                className="img-fluid w-100"
                style={{ 
                  borderRadius: '60px', 
                  objectFit: 'cover',
                  maxHeight: '500px'
                }}
              />
            </div>
          </Col>

          <Col lg={6} className="ps-lg-5 text-center text-lg-start">
            <h2 className="display-4 fw-bold mb-4" style={{ color: '#4A009D', lineHeight: '1.2' }}>
              Earn up to 20% on <br /> your savings
            </h2>
            <div className="fs-5 mb-5" style={{ color: '#333' }}>
              <p className="mb-3 text-muted">
                You work hard for your money. We work just as hard for you. 
                Pick from <span style={{ color: '#8E67C9', fontWeight: 'bold' }}>flexible and fixed plans</span> to help you 
                reach your goals faster.
              </p>
            </div>

            <div 
              className="d-inline-block py-3 px-4 rounded-2 text-white fw-bold"
              style={{ 
                backgroundColor: '#9000FF', 
                boxShadow: '6px 6px 0px #FFBB00', 
                fontSize: '1.1rem'
              }}
            >
              Interest paid daily. Withdraw anytime.
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default SavingsFeature;