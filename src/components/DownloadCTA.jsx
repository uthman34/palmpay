import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import downloadImage from '../assets/palmpay Hand.png';

const DownloadCTA = () => {
  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          
          {/* Left Side: Large Phone Mockup */}
          <Col lg={6} className="text-center mb-5 mb-lg-0">
            <div className="position-relative">
              <img 
                src={downloadImage} // Replace with the actual hand holding phone image
                alt="PalmPay App on Mobile" 
                className="img-fluid"
                style={{ maxHeight: '600px', objectFit: 'contain' }}
              />
            </div>
          </Col>

          {/* Right Side: Text & Store Badges */}
          <Col lg={6} className="ps-lg-5 text-center text-lg-start">
            <p className="fw-bold display-4 mb-4 fs-1" style={{ color: '#4A009D', lineHeight: '1.2' }}>
              Download the <br /> PalmPay app now <br /> and discover a <br /> smarter way to bank
            </p>
            
            <div className="d-flex justify-content-center justify-content-lg-start gap-3 mt-5">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                alt="Get it on Google Play" 
                height="55" 
                style={{ cursor: 'pointer' }}
              />
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                alt="Download on the App Store" 
                height="55" 
                style={{ cursor: 'pointer' }}
              />
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default DownloadCTA;