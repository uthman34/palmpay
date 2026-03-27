import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import personImg from '../assets/palm pay boy.png';



const Features = () => {
    const features = [
        {
            title: "Unlimited Free Transfers",
            desc: "Fast, free & reliable transfers to other PalmPay users and banks",
        },
        {
            title: "Up to 20% Savings Interest",
            desc: "Earn interest daily, withdraw anytime",
        },
        {
            title: "Cashback on bills & more",
            desc: "Get rewarded for your everyday spending",
        }
    ];

    return (
        <section className="py-5" style={{ backgroundColor: '#F8F6FE', overflow: 'hidden' }}>
            <Container className="py-5">
                {/* Header Text */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold display-5" style={{ color: '#4A009D' }}>Built For People Going Places</h2>
                    <p className="fs-5" style={{ color: '#8E67C9' }}>Earn more, save smarter, and level up your life</p>
                </div>

                <Row className="align-items-center">
                    <Col lg={6} className="mb-4 mb-lg-0">
                        {features.map((item, index) => (
                            <Card
                                key={index}
                                className="mb-4 border-0 rounded-4"
                                style={{
                                    backgroundColor: '#4A009D', // Deep PalmPay Purple
                                    color: 'white',
                                    padding: '10px 0',
                                    // This creates the thick yellow "plate" under the card
                                    boxShadow: '0px 8px 0px #FFBB00',
                                    marginBottom: '2rem' // Extra space for the shadow to show
                                }}
                            >
                                <Card.Body className="p-4 text-center text-lg-start ps-lg-5">
                                    <h4 className="fw-bold mb-1" style={{ fontSize: '1.4rem' }}>{item.title}</h4>
                                    <p className="mb-0 opacity-75 small">{item.desc}</p>
                                </Card.Body>
                            </Card>
                        ))}
                    </Col>

                    {/* Right Column: Hero Image (Person with card) */}
                    <Col lg={6} className="text-center position-relative">
                        <img
                            src={personImg}
                            alt="PalmPay Feature"
                            className="img-fluid"
                            style={{ maxHeight: '550px', objectFit: 'contain' }}
                        />
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Features;