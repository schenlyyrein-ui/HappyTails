import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import HappyTails2 from '../components/HappyTails2';

const Home = () => {
  return (
    <div className="home-page">
      {/* Add the special navbar with login dropdown for Home page only */}
      <div className="homepage-navbar-wrapper">
        <HappyTails2 />
      </div>
      
      <div className="page-header">
        <Container>
          <h1>Welcome to HappyTails</h1>
          <p>Your one-stop destination for premium pet care, grooming, and café experience</p>
          <Button href="/grooming" className="happy-btn mt-3">Book Grooming Now</Button>
        </Container>
      </div>
      
      <Container className="my-5">
        <h2 className="section-title">Our Services</h2>
        
        <Row className="mt-4">
          <Col md={4}>
            <div className="happy-card">
              <div className="card-body text-center">
                <div className="mb-3" style={{ fontSize: '3rem', color: '#4a6fa5' }}>
                  <i className="bi bi-scissors"></i>
                </div>
                <h3>Pet Grooming</h3>
                <p>Professional grooming services for all breeds</p>
                <Button href="/grooming" className="happy-btn mt-2">Learn More</Button>
              </div>
            </div>
          </Col>
          
          <Col md={4}>
            <div className="happy-card">
              <div className="card-body text-center">
                <div className="mb-3" style={{ fontSize: '3rem', color: '#4a6fa5' }}>
                  <i className="bi bi-shop"></i>
                </div>
                <h3>Pet Shop</h3>
                <p>Premium food, toys, and accessories</p>
                <Button href="/shop" className="happy-btn mt-2">Shop Now</Button>
              </div>
            </div>
          </Col>
          
          <Col md={4}>
            <div className="happy-card">
              <div className="card-body text-center">
                <div className="mb-3" style={{ fontSize: '3rem', color: '#4a6fa5' }}>
                  <i className="bi bi-cup-hot"></i>
                </div>
                <h3>Pet Café</h3>
                <p>Relax while your pet socializes</p>
                <Button href="/cafe" className="happy-btn mt-2">Visit Café</Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;