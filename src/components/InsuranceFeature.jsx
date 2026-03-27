import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import insuranceImage from '../assets/plampay family.jpg';


const InsuranceFeature = () => {
    return (
        <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
            <Container className="py-5">
                <Row className="align-items-center">

                    <Col lg={6} className="mb-5 mb-lg-0">
                        <div className="position-relative">
                            <img
                                src= {insuranceImage}
                                alt="PalmPay Protection"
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
                            Life happens. Be <br /> covered.
                        </h2>
                        <div className="fs-5 mb-5 text-muted ms-auto" style={{ maxWidth: '400px' }}>
                            <p>
                                Get quick, reliable protection <br />
                                for health, phones, and more – <br />
                                no paperwork needed.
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
                            Interest paid daily. Withdraw anytime.
                        </div>
                    </Col>

                </Row>
            </Container>
        </section>
    );
};

export default InsuranceFeature;