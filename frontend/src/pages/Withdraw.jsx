import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import AtmLayout, { AtmButton, AtmInput, AtmText } from '../components/AtmLayout.jsx';
import { useDialog } from '../components/DialogProvider.jsx';

export default function Withdraw() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleWithdraw() {
    if (busy) return;
    if (!amount) {
      await alert('Please enter the Amount you want to withdraw');
      return;
    }
    setBusy(true);
    try {
      await api.withdraw(Number(amount));
      await alert(`Rs. ${amount} Debited Successfully`);
      navigate('/atm');
    } catch (err) {
      await alert(err.message); // e.g. "Insufficient Balance"
    } finally {
      setBusy(false);
    }
  }

  return (
    <AtmLayout>
      <AtmText x={460} y={180} w={700} size={16}>
        MAXIMUM WITHDRAWAL IS RS.10,000
      </AtmText>
      <AtmText x={460} y={220} w={400} size={16}>
        PLEASE ENTER YOUR AMOUNT
      </AtmText>
      <AtmInput
        x={460}
        y={260}
        w={320}
        aria-label="Withdrawal amount"
        inputMode="numeric"
        autoFocus
        value={amount}
        onChange={(e) => setAmount(e.target.value.replace(/\D/g, '').slice(0, 10))}
        onEnter={handleWithdraw}
      />
      <AtmButton x={700} y={362} onClick={handleWithdraw} disabled={busy}>WITHDRAW</AtmButton>
      <AtmButton x={700} y={406} onClick={() => navigate('/atm')}>BACK</AtmButton>
    </AtmLayout>
  );
}
