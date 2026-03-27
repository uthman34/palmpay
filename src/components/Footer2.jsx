import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer2 = () => {
    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: '#ffffff', padding: '80px 0 40px 0' }}>
            <Container>
                <Row>
                    {/* Column 1: Logo and Certifications */}
                    <Col lg={3} md={6} className="mb-5">
                        <h4 className="fw-bold mb-4 d-flex align-items-center">
                            PalmPay
                        </h4>
                        <div className="d-flex flex-column gap-2" style={{ maxWidth: '180px' }}>
                            {/* These placeholders represent the white badges in your image */}
                            <div className="bg-white p-2 rounded text-center"><img src="https://via.placeholder.com/120x30?text=CBN" alt="CBN" className="img-fluid" /></div>
                            <div className="bg-white p-2 rounded text-center"><img src="https://via.placeholder.com/120x30?text=PCI" alt="PCI" className="img-fluid" /></div>
                            <div className="bg-white p-2 rounded text-center"><img src="https://via.placeholder.com/120x30?text=NDIC" alt="NDIC" className="img-fluid" /></div>
                            <div className="bg-white p-2 rounded text-center"><img src="https://via.placeholder.com/120x30?text=NDPC" alt="NDPC" className="img-fluid" /></div>
                            <div className="bg-white p-2 rounded text-center"><img src="https://via.placeholder.com/120x30?text=FCCPC" alt="FCCPC" className="img-fluid" /></div>
                        </div>
                    </Col>

                    {/* Column 2: Personal */}
                    <Col lg={2} md={6} className="mb-4">
                        <h6 className="fw-bold mb-4">Personal</h6>
                        <ul className="list-unstyled small lh-lg" style={{ color: '#adb5bd' }}>
                            <li>PalmPay App</li>
                            <li>Send and Receive Money</li>
                            <li>Bill Payment</li>
                            <li>Buy and Shop</li>
                        </ul>
                    </Col>

                    {/* Column 3: Business */}
                    <Col lg={2} md={6} className="mb-4">
                        <h6 className="fw-bold mb-4">Business</h6>
                        <ul className="list-unstyled small lh-lg" style={{ color: '#adb5bd' }}>
                            <li>Payin</li>
                            <li>Payout</li>
                            <li>POS</li>
                            <li>Pay with Transfer</li>
                            <li>Business Account</li>
                            <li>Management</li>
                            <li>Agent Network</li>
                        </ul>
                    </Col>

                    {/* Column 4: Company */}
                    <Col lg={2} md={6} className="mb-4">
                        <h6 className="fw-bold mb-4">Company</h6>
                        <ul className="list-unstyled small lh-lg" style={{ color: '#adb5bd' }}>
                            <li>About</li>
                            <li>Blog</li>
                            <li>Press and Media</li>
                            <li>Contact</li>
                            <li>Careers</li>
                        </ul>
                    </Col>

                    {/* Column 5: Legal & Socials */}
                    <Col lg={3} md={6} className="mb-4 text-lg-end">
                        <h6 className="fw-bold mb-4">Legal</h6>
                        <ul className="list-unstyled small lh-lg" style={{ color: '#adb5bd' }}>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                            <li>Complaints</li>
                            <li>Loan Privacy Policy</li>
                        </ul>
                        {/* Social Media Icons */}
                        <div className="mt-5 d-flex justify-content-lg-end gap-3 fs-5">
                            <span>📸</span> <span>📘</span> <span>🐦</span> <span>🔗</span>
                        </div>
                    </Col>
                </Row>

                <hr className="my-5" style={{ borderColor: '#444' }} />

                {/* Bottom Section: Copyright and Fine Print */}
                <div className="small" style={{ color: '#6c757d' }}>
                    <p className='text-start'>© 2026 PalmPay. All rights reserved.</p>
                    <p className="mt-4" style={{ fontSize: '0.75rem', lineHeight: '1.6' }}>
                        PalmPay is a financial service provided by PalmPay Limited, licensed and regulated by the Central Bank of Nigeria (CBN).
                        Deposits are insured by the Nigerian Deposit Insurance Corporation (NDIC). Loan services on PalmPay are provided by
                        Flexi Microfinance Bank Limited, licensed by the Central Bank of Nigeria (CBN). We empower individuals and businesses
                        with payments solutions, high-yield investment opportunities, and easy-to-use tools for financial management.
                        We are a global company with a presence in Nigeria, Ghana, Tanzania, and the United Kingdom.
                    </p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer2;