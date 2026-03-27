import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Testimonials = () => {
    const reviews = [
        {
            initial: "O",
            name: "Olamide Michael Olatunji",
            date: "8/18/25",
            text: "PalmPay has been a game changer for me. Transactions are always fast and reliable, and I love the convenience of paying bills and sending money instantly without stress. The app is very easy to use, and the cashback rewards make it even better. Their loan and savings options are also quite helpful. Overall, PalmPay makes digital banking simple, quick, and rewarding. I highly recommend it!"
        },
        {
            initial: "A",
            name: "Anna",
            date: "8/19/25",
            text: "One of the best banking apps at the moment. Quick transactions, PalmPoints, betting discounts, and Coupon that reward users. In fact, it's the only banking app with so many benefits for its users. For me, it's PalmPay forever. Highly recommended for an amazing banking experience."
        }
    ];

    return (
        <section className="py-5" style={{ backgroundColor: '#E0CFFF' }}>
            <Container className="py-5 text-center">
                {/* Header Text */}
                <h2 className="fw-bold display-5 mb-3" style={{ color: '#4A009D' }}>Loved by 40 Million Users</h2>
                <p className="mb-5 mx-auto" style={{ color: '#4A009D', maxWidth: '600px', fontWeight: '500' }}>
                    We are the highest-rated fintech app in Africa, with a 4.6* rating on the Google Play Store across 1.09 million reviews.
                </p>

                {/* Review Cards */}
                <Row className="justify-content-center mb-5">
                    {reviews.map((review, index) => (
                        <Col lg={5} md={6} key={index} className="mb-4">
                            <Card className="border-0 shadow-sm h-100" style={{ borderRadius: '30px', textAlign: 'left' }}>
                                <Card.Body className="p-4">
                                    <div className="d-flex align-items-center mb-3">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold me-3"
                                            style={{ width: '45px', height: '45px', backgroundColor: '#6200ee' }}>
                                            {review.initial}
                                        </div>
                                        <div>
                                            <h6 className="mb-0 fw-bold">{review.name}</h6>
                                            <div className="text-primary small">⭐⭐⭐⭐⭐ <span className="text-muted ms-2">{review.date}</span></div>
                                        </div>
                                    </div>
                                    <Card.Text className="text-muted small" style={{ lineHeight: '1.6' }}>
                                        {review.text}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* Store Buttons */}
                <div className="d-flex justify-content-center gap-3 mt-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" height="50" style={{ cursor: 'pointer' }} />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" height="50" style={{ cursor: 'pointer' }} />
                </div>
            </Container>
        </section>
    );
};

export default Testimonials;