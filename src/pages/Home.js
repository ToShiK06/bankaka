// pages/Home.js
import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Hero = styled.section`
  background: radial-gradient(circle at 10% 20%, #0d1117 0%, #0a0e27 100%);
  padding: 6rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(245,166,35,0.05) 0%, transparent 100%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1rem;
  font-weight: 800;
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #a0aec0;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Button = styled(Link)`
  display: inline-block;
  padding: 0.8rem 2rem;
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  color: #0a0e27;
  border-radius: 12px;
  font-weight: 700;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(245,166,35,0.3);
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 3rem 2rem;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
  font-size: 2rem;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const FeatureCard = styled.div`
  background: linear-gradient(135deg, rgba(13,17,23,0.95) 0%, rgba(10,14,39,0.95) 100%);
  border: 1px solid rgba(245,166,35,0.3);
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: #f5a623;
    box-shadow: 0 10px 30px rgba(245,166,35,0.1);
  }

  h3 {
    color: #f5a623;
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }

  p {
    color: #a0aec0;
    line-height: 1.6;
  }
`;

function Home() {
  return (
    <>
      <Hero>
        <HeroTitle>GoldBank</HeroTitle>
        <HeroSubtitle>
          Премиальный банковский сервис для тех, кто ценит статус и надежность
        </HeroSubtitle>
        <Button to="/register">Открыть счет</Button>
      </Hero>

      <Container>
        <SectionTitle>Преимущества GoldBank</SectionTitle>
        <FeaturesGrid>
          <FeatureCard>
            <h3>Высокие ставки</h3>
            <p>До 12% годовых по вкладам. Максимальная доходность для ваших сбережений</p>
          </FeatureCard>
          <FeatureCard>
            <h3>Премиум сервис</h3>
            <p>Персональный менеджер и круглосуточная поддержка 24/7</p>
          </FeatureCard>
          <FeatureCard>
            <h3>Надежность</h3>
            <p>Страхование вкладов до 1.4 млн руб. Гарантия сохранности средств</p>
          </FeatureCard>
        </FeaturesGrid>
      </Container>

      <Container>
        <SectionTitle>Курсы валют</SectionTitle>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '2rem', 
          flexWrap: 'wrap',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ color: '#f5a623', fontSize: '1.5rem', fontWeight: 'bold' }}>USD</div>
            <div style={{ color: '#e2e8f0', fontSize: '1.2rem' }}>92.50</div>
            <div style={{ color: '#48bb78', fontSize: '0.8rem' }}>+0.25</div>
          </div>
          <div>
            <div style={{ color: '#f5a623', fontSize: '1.5rem', fontWeight: 'bold' }}>EUR</div>
            <div style={{ color: '#e2e8f0', fontSize: '1.2rem' }}>100.30</div>
            <div style={{ color: '#e74c3c', fontSize: '0.8rem' }}>-0.15</div>
          </div>
          <div>
            <div style={{ color: '#f5a623', fontSize: '1.5rem', fontWeight: 'bold' }}>CNY</div>
            <div style={{ color: '#e2e8f0', fontSize: '1.2rem' }}>12.80</div>
            <div style={{ color: '#48bb78', fontSize: '0.8rem' }}>+0.05</div>
          </div>
        </div>
      </Container>
    </>
  );
}

export default Home;