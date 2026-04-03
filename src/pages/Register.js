// pages/Register.js
import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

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
  max-width: 500px;

  @media (max-width: 768px) {
    padding: 1.5rem;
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
  margin-bottom: 1rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(245,166,35,0.3);
  border-radius: 12px;
  font-size: 1rem;
  color: white;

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
`;

const LoginLink = styled.p`
  text-align: center;
  margin-top: 1.5rem;
  color: #a0aec0;

  a {
    color: #f5a623;
    font-weight: 600;
    transition: color 0.2s;

    &:hover {
      color: #f7dc6f;
    }
  }
`;

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [passport, setPassport] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });
      
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        fullName: fullName,
        email: email,
        phone: phone,
        passport: passport,
        createdAt: new Date().toISOString(),
        balance: 10000,
        cards: [],
        deposits: [],
        transactions: []
      });

      navigate('/dashboard');
    } catch (err) {
      console.error('Ошибка регистрации:', err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Этот email уже зарегистрирован');
      } else {
        setError('Ошибка регистрации. Попробуйте позже');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <FormCard>
        <Title>Регистрация в GoldBank</Title>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="ФИО"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="Электронная почта"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="tel"
            placeholder="Телефон"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <Input
            type="text"
            placeholder="Паспортные данные"
            value={passport}
            onChange={(e) => setPassport(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Пароль (минимум 6 символов)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Подтвердите пароль"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? 'Регистрация...' : 'Открыть счет'}
          </Button>
        </form>
        <LoginLink>
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </LoginLink>
      </FormCard>
    </Container>
  );
}

export default Register;