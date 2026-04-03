// pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { auth, db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Welcome = styled.h1`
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

const BalanceCard = styled.div`
  background: linear-gradient(135deg, rgba(245,166,35,0.15) 0%, rgba(247,220,111,0.05) 100%);
  border: 1px solid #f5a623;
  border-radius: 24px;
  padding: 2rem;
  margin-bottom: 2rem;
  text-align: center;
`;

const BalanceLabel = styled.div`
  color: #a0aec0;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const BalanceAmount = styled.div`
  font-size: 3rem;
  font-weight: 800;
  color: #f5a623;
  
  small {
    font-size: 1rem;
    color: #a0aec0;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, rgba(13,17,23,0.95) 0%, rgba(10,14,39,0.95) 100%);
  border: 1px solid rgba(245,166,35,0.3);
  border-radius: 16px;
  padding: 1.5rem;
`;

const StatValue = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  color: #f5a623;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #a0aec0;
  font-size: 0.85rem;
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(13,17,23,0.95) 0%, rgba(10,14,39,0.95) 100%);
  border: 1px solid rgba(245,166,35,0.3);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const CardTitle = styled.h3`
  color: #f5a623;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(245,166,35,0.3);
  display: inline-block;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const InfoItem = styled.div`
  label {
    font-weight: 600;
    color: #f5a623;
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.85rem;
    text-transform: uppercase;
  }

  p {
    color: #e2e8f0;
    font-size: 1rem;
  }
`;

const DepositsList = styled.div`
  margin-top: 1rem;
`;

const DepositItem = styled.div`
  background: rgba(255,255,255,0.03);
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  border-left: 3px solid #f5a623;
`;

function Dashboard({ user }) {
  const [userData, setUserData] = useState(null);
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchDeposits();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      } else {
        setUserData({
          fullName: user.displayName || 'Клиент',
          email: user.email,
          phone: '',
          balance: 0
        });
      }
    } catch (err) {
      console.error('Ошибка загрузки данных:', err);
    }
  };

  const fetchDeposits = async () => {
    try {
      const q = query(
        collection(db, 'deposits'),
        where('userId', '==', user.uid)
      );
      const querySnapshot = await getDocs(q);
      const depositsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDeposits(depositsList);
    } catch (err) {
      console.error('Ошибка загрузки вкладов:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <p>Загрузка данных...</p>
      </Container>
    );
  }

  const totalDeposits = deposits.reduce((sum, d) => sum + d.amount, 0);
  const activeDeposits = deposits.filter(d => d.status === 'Активен').length;

  return (
    <Container>
      <Welcome>Добро пожаловать, {userData?.fullName?.split(' ')[0] || 'Клиент'}</Welcome>

      <BalanceCard>
        <BalanceLabel>Текущий баланс счета</BalanceLabel>
        <BalanceAmount>
          {userData?.balance?.toLocaleString() || 0}
          <small> руб.</small>
        </BalanceAmount>
      </BalanceCard>

      <StatsGrid>
        <StatCard>
          <StatValue>{activeDeposits}</StatValue>
          <StatLabel>Активных вкладов</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{totalDeposits.toLocaleString()}</StatValue>
          <StatLabel>Общая сумма вкладов (руб.)</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>Премиум</StatValue>
          <StatLabel>Ваш статус</StatLabel>
        </StatCard>
      </StatsGrid>

      <Card>
        <CardTitle>Мои данные</CardTitle>
        <InfoGrid>
          <InfoItem>
            <label>ФИО</label>
            <p>{userData?.fullName || 'Не указано'}</p>
          </InfoItem>
          <InfoItem>
            <label>Email</label>
            <p>{user?.email}</p>
          </InfoItem>
          <InfoItem>
            <label>Телефон</label>
            <p>{userData?.phone || 'Не указан'}</p>
          </InfoItem>
          <InfoItem>
            <label>Дата регистрации</label>
            <p>{userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'Не указана'}</p>
          </InfoItem>
        </InfoGrid>
      </Card>

      <Card>
        <CardTitle>Мои вклады</CardTitle>
        <DepositsList>
          {deposits.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#a0aec0', padding: '2rem' }}>
              У вас пока нет открытых вкладов
            </p>
          ) : (
            deposits.map(deposit => (
              <DepositItem key={deposit.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong style={{ color: '#f5a623' }}>{deposit.depositName}</strong>
                  <span style={{ color: '#48bb78' }}>{deposit.status}</span>
                </div>
                <div style={{ marginTop: '0.5rem', color: '#e2e8f0' }}>
                  Сумма: {deposit.amount.toLocaleString()} руб.
                </div>
                <div style={{ fontSize: '0.85rem', marginTop: '0.3rem', color: '#a0aec0' }}>
                  Ставка: {deposit.rate} | Срок: {deposit.term}
                </div>
                <div style={{ fontSize: '0.8rem', marginTop: '0.3rem', color: '#718096' }}>
                  Открыт: {new Date(deposit.startDate).toLocaleDateString()}
                </div>
              </DepositItem>
            ))
          )}
        </DepositsList>
      </Card>
    </Container>
  );
}

export default Dashboard;