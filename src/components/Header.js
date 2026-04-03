// components/Header.js
import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, #0d1117 0%, #0a0e27 100%);
  border-bottom: 1px solid #f5a623;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    padding: 0.8rem 1rem;
  }
`;

const Nav = styled.nav`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  span {
    font-weight: 300;
    font-size: 1.2rem;
    background: none;
    -webkit-text-fill-color: #ffffff;
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const NavLink = styled(Link)`
  font-weight: 500;
  color: #e2e8f0;
  transition: color 0.2s;
  font-size: 0.95rem;

  &:hover {
    color: #f5a623;
  }
`;

const LogoutButton = styled.button`
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  color: #0a0e27;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.9rem;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(245,166,35,0.3);
  }
`;

const UserEmail = styled.span`
  color: #f5a623;
  font-size: 0.9rem;
  font-weight: 500;
`;

function Header({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Ошибка выхода:', error);
    }
  };

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">Gold<span>Bank</span></Logo>
        <NavLinks>
          <NavLink to="/">Главная</NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard">Личный кабинет</NavLink>
              <NavLink to="/apply">Открыть вклад</NavLink>
              <UserEmail>{user.email}</UserEmail>
              <LogoutButton onClick={handleLogout}>Выйти</LogoutButton>
            </>
          ) : (
            <>
              <NavLink to="/login">Вход</NavLink>
              <NavLink to="/register">Регистрация</NavLink>
            </>
          )}
        </NavLinks>
      </Nav>
    </HeaderContainer>
  );
}

export default Header;