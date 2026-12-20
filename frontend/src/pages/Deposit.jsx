import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import AtmLayout, { AtmButton, AtmInput, AtmText } from '../components/AtmLayout.jsx';
import { useDialog } from '../components/DialogProvider.jsx';

export default function Deposit() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleDeposit() {
    if (busy) return;
    if (!amount) {
      await alert('Please enter the Amount you want to Deposit');
      return;
    }
    setBusy(true);
    try {
      await api.deposit(Number(amount));
      await alert(`Rs. ${amount} Deposited Successfully`);
      navigate('/atm');
    } catch (err) {
      await alert(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AtmLayout>
      <AtmText x={460} y={180} w={400} size={16}>
        ENTER AMOUNT YOU WANT TO DEPOSIT
      </AtmText>
      <AtmInput
        x={460}
        y={230}
        w={320}
        aria-label="Deposit amount"
        inputMode="numeric"
        autoFocus
        value={amount}
        onChange={(e) => setAmount(e.target.value.replace(/\D/g, '').slice(0, 10))}
        onEnter={handleDeposit}
      />
      <AtmButton x={700} y={362} onClick={handleDeposit} disabled={busy}>DEPOSIT</AtmButton>
      <AtmButton x={700} y={406} onClick={() => navigate('/atm')}>BACK</AtmButton>
    </AtmLayout>
  );
}
