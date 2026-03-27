import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import cardImage from '../assets/card.png';

const CardFeature = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#F8F6FE' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          
          <Col lg={6} className="pe-lg-5 mb-5 mb-lg-0 text-center text-lg-start">
            <h2 className="display-4 fw-bold mb-4" style={{ color: '#4A009D', lineHeight: '1.2' }}>
              A debit card that <br /> works
            </h2>
            <div className="fs-5 mb-5 text-muted   " style={{ maxWidth: '450px',   }}>
              <p className='text-start'>
                Shop online & in-store. Enjoy lower fees and exclusive merchant offers.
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
              Transact & earn rewards daily!
            </div>
          </Col>

          <Col lg={6}>
            <div className="position-relative">
              <img 
                src={cardImage} 
                alt="PalmPay Debit Card POS" 
                className="img-fluid w-100"
                style={{ 
                  borderRadius: '60px', 
                  objectFit: 'cover',
                  maxHeight: '500px'
                }}
              />
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default CardFeature;