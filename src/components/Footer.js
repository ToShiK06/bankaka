// components/Footer.js
import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #0d1117 0%, #0a0e27 100%);
  border-top: 1px solid #f5a623;
  padding: 3rem 2rem 1.5rem;
  margin-top: 4rem;
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1.5rem;
    text-align: center;
  }
`;

const FooterSection = styled.div``;

const FooterTitle = styled.h4`
  color: #f5a623;
  margin-bottom: 1rem;
  font-size: 1rem;
  font-weight: 700;
`;

const FooterText = styled.p`
  font-size: 0.85rem;
  line-height: 1.6;
  color: #a0aec0;
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid #1a1f36;
  font-size: 0.8rem;
  color: #4a5568;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterTitle>GoldBank</FooterTitle>
          <FooterText>Премиальный банковский сервис с 1995 года. Лицензия ЦБ РФ № 1234.</FooterText>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Продукты</FooterTitle>
          <FooterText>Дебетовые карты</FooterText>
          <FooterText>Кредитные карты</FooterText>
          <FooterText>Вклады и счета</FooterText>
          <FooterText>Инвестиции</FooterText>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Контакты</FooterTitle>
          <FooterText>Премиум поддержка: 8-800-777-88-88</FooterText>
          <FooterText>Email: premium@goldbank.ru</FooterText>
          <FooterText>Адрес: г. Москва, ул. Золотая, 1</FooterText>
        </FooterSection>
      </FooterContent>
      <Copyright>
        2024 GoldBank. Все права защищены.
      </Copyright>
    </FooterContainer>
  );
}

export default Footer;