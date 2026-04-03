// pages/Login.js
import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

const Container = styled.div`
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: radial-gradient(circle at 10% 20%, #0d1117 0%, #0a0e27 100%);
`;

const FormCard = styled.div`
  background: linear-gradient(135deg, rgba(13,17,23,0.95) 0%, rgba(10,14,39,0.95) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid #f5a623;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 20px rgba(245,166,35,0.1);
  width: 100%;
  max-width: 450px;

  @media (max-width: 768px) {
    padding: 1.5rem;
    margin: 1rem;
  }
`;

const Title = styled.h2`
  text-align: center;
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
  font-size: 2rem;
  font-weight: 800;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.9rem;
  margin-bottom: 1.2rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(245,166,35,0.3);
  border-radius: 12px;
  font-size: 1rem;
  color: white;
  transition: all 0.2s;

  &::placeholder {
    color: rgba(255,255,255,0.3);
  }

  &:focus {
    outline: none;
    border-color: #f5a623;
    box-shadow: 0 0 0 3px rgba(245,166,35,0.1);
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 0.9rem;
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  color: #0a0e27;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(245,166,35,0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  background-color: rgba(231,76,60,0.2);
  border: 1px solid #e74c3c;
  color: #e74c3c;
  padding: 0.8rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  text-align: center;
`;

const RegisterLink = styled.p`
  text-align: center;
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: #a0aec0;

  a {
    color: #f5a623;
    font-weight: 600;
    margin-left: 0.5rem;
    transition: color 0.2s;

    &:hover {
      color: #f7dc6f;
    }
  }
`;

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err) {
      if (err.code === 'auth/user-not-found') {
        setError('Пользователь не найден');
      } else if (err.code === 'auth/wrong-password') {
        setError('Неверный пароль');
      } else {
        setError('Ошибка входа. Проверьте данные');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <FormCard>
        <Title>Вход в GoldBank</Title>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Электронная почта"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? 'Вход...' : 'Войти в аккаунт'}
          </Button>
        </form>
        <RegisterLink>
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </RegisterLink>
      </FormCard>
    </Container>
  );
}

export default Login;