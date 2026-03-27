import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import cashbackImage from '../assets/hausa boy.jpg';

const CashbackFeature = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#F8F6FE' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          
          <Col lg={6} className="pe-lg-5 mb-5 mb-lg-0 text-center text-lg-start">
            <h2 className="display-4 fw-bold mb-4" style={{ color: '#4A009D', lineHeight: '1.2' }}>
              Cashback on bills & <br /> more
            </h2>
            <div className="fs-5 mb-5 text-muted" style={{ maxWidth: '450px' }}>
              <p>
                From airtime and bills to shopping, get extra value when paying with PalmPay.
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
                src={cashbackImage} 
                alt="PalmPay Cashback" 
                className="img-fluid w-100"
                style={{ 
                  borderRadius: '60px', 
                  objectFit: 'cover',
                  maxHeight: '550px'
                }}
              />
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default CashbackFeature;