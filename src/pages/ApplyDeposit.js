// pages/ApplyDeposit.js
import React, { useState } from 'react';
import styled from 'styled-components';
import { db } from '../firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Title = styled.h1`
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
  font-size: 2rem;
  font-weight: 800;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const DepositsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const DepositCard = styled.div`
  background: linear-gradient(135deg, rgba(13,17,23,0.95) 0%, rgba(10,14,39,0.95) 100%);
  border: 1px solid ${props => props.selected ? '#f5a623' : 'rgba(245,166,35,0.3)'};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    border-color: #f5a623;
    box-shadow: 0 10px 30px rgba(245,166,35,0.1);
  }
`;

const DepositHeader = styled.div`
  background: linear-gradient(135deg, rgba(245,166,35,0.1) 0%, rgba(247,220,111,0.05) 100%);
  padding: 1.5rem;
  text-align: center;
  border-bottom: 1px solid rgba(245,166,35,0.3);
`;

const DepositName = styled.h3`
  color: #f5a623;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const DepositRate = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: white;
  
  small {
    font-size: 0.9rem;
    color: #a0aec0;
  }
`;

const DepositBody = styled.div`
  padding: 1.5rem;
`;

const Feature = styled.div`
  padding: 0.7rem 0;
  color: #e2e8f0;
  font-size: 0.9rem;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  
  strong {
    color: #f5a623;
  }
`;

const FormSection = styled.div`
  background: linear-gradient(135deg, rgba(13,17,23,0.95) 0%, rgba(10,14,39,0.95) 100%);
  border: 1px solid rgba(245,166,35,0.3);
  border-radius: 20px;
  padding: 2rem;
  margin-top: 2rem;
`;

const FormTitle = styled.h2`
  color: #f5a623;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  color: #e2e8f0;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(245,166,35,0.3);
  border-radius: 12px;
  font-size: 1rem;
  color: white;

  &:focus {
    outline: none;
    border-color: #f5a623;
    box-shadow: 0 0 0 3px rgba(245,166,35,0.1);
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #f5a623 0%, #f7dc6f 100%);
  color: #0a0e27;
  padding: 0.8rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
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

const SuccessMessage = styled.div`
  background-color: rgba(72,187,120,0.2);
  border: 1px solid #48bb78;
  color: #48bb78;
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1rem;
`;

const ErrorMessage = styled.div`
  background-color: rgba(231,76,60,0.2);
  border: 1px solid #e74c3c;
  color: #e74c3c;
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1rem;
`;

function ApplyDeposit({ user }) {
  const [selectedDeposit, setSelectedDeposit] = useState(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const deposits = [
    {
      id: 'savings',
      name: 'Накопительный',
      rate: '8.5%',
      minAmount: 50000,
      term: '1 год',
      features: ['Ежемесячная капитализация', 'Пополнение без ограничений', 'Частичное снятие']
    },
    {
      id: 'premium',
      name: 'Премиум',
      rate: '10.5%',
      minAmount: 500000,
      term: '2 года',
      features: ['Повышенная ставка', 'Индивидуальное обслуживание', 'Бесплатные переводы']
    },
    {
      id: 'pension',
      name: 'Пенсионный',
      rate: '9.5%',
      minAmount: 30000,
      term: '1.5 года',
      features: ['Льготные условия', 'Ежемесячная выплата процентов', 'Страхование в подарок']
    },
    {
      id: 'investment',
      name: 'Инвестиционный',
      rate: '12%',
      minAmount: 1000000,
      term: '3 года',
      features: ['Доходность до 15%', 'Защита капитала', 'Налоговые льготы']
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const amountNum = parseFloat(amount);
    if (amountNum < selectedDeposit.minAmount) {
      setError(`Минимальная сумма вклада: ${selectedDeposit.minAmount.toLocaleString()} руб.`);
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const depositData = {
        userId: user.uid,
        userEmail: user.email,
        depositType: selectedDeposit.id,
        depositName: selectedDeposit.name,
        rate: selectedDeposit.rate,
        amount: amountNum,
        term: selectedDeposit.term,
        status: 'Активен',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
      };

      await addDoc(collection(db, 'deposits'), depositData);
      
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        balance: increment(-amountNum)
      });

      setSuccess(`Вклад "${selectedDeposit.name}" на сумму ${amountNum.toLocaleString()} руб. успешно открыт!`);
      
      setSelectedDeposit(null);
      setAmount('');
      
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      console.error('Ошибка открытия вклада:', err);
      setError('Не удалось открыть вклад. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Title>Открытие вклада</Title>

      {success && <SuccessMessage>{success}</SuccessMessage>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <DepositsGrid>
        {deposits.map(deposit => (
          <DepositCard
            key={deposit.id}
            selected={selectedDeposit?.id === deposit.id}
            onClick={() => setSelectedDeposit(deposit)}
          >
            <DepositHeader>
              <DepositName>{deposit.name}</DepositName>
              <DepositRate>
                {deposit.rate}
                <small> годовых</small>
              </DepositRate>
            </DepositHeader>
            <DepositBody>
              <Feature><strong>Минимальная сумма:</strong> {deposit.minAmount.toLocaleString()} руб.</Feature>
              <Feature><strong>Срок:</strong> {deposit.term}</Feature>
              {deposit.features.map((feature, idx) => (
                <Feature key={idx}>{feature}</Feature>
              ))}
            </DepositBody>
          </DepositCard>
        ))}
      </DepositsGrid>

      {selectedDeposit && (
        <FormSection>
          <FormTitle>Оформление вклада "{selectedDeposit.name}"</FormTitle>
          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Сумма вклада (руб.)</Label>
              <Input
                type="number"
                placeholder={`Минимальная сумма: ${selectedDeposit.minAmount.toLocaleString()} руб.`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min={selectedDeposit.minAmount}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Ваше ФИО</Label>
              <Input type="text" value={user?.displayName || ''} disabled />
            </FormGroup>
            <FormGroup>
              <Label>Email</Label>
              <Input type="email" value={user?.email || ''} disabled />
            </FormGroup>
            <Button type="submit" disabled={loading}>
              {loading ? 'Оформление...' : 'Открыть вклад'}
            </Button>
          </form>
        </FormSection>
      )}
    </Container>
  );
}

export default ApplyDeposit;