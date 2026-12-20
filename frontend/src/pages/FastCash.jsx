import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import AtmLayout, { AtmButton, AtmText } from '../components/AtmLayout.jsx';
import { useDialog } from '../components/DialogProvider.jsx';

// [amount, x, y] - same positions as the original Swing buttons
const OPTIONS = [
  [100, 410, 274],
  [500, 700, 274],
  [1000, 410, 318],
  [2000, 700, 318],
  [5000, 410, 362],
  [10000, 700, 362],
];

export default function FastCash() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [busy, setBusy] = useState(false);

  async function withdraw(amount) {
    if (busy) return;
    setBusy(true);
    try {
      await api.withdraw(amount);
      await alert(`Rs. ${amount} Debited Successfully`);
      navigate('/atm');
    } catch (err) {
      await alert(err.message); // e.g. "Insufficient Balance" - stay on this screen
    } finally {
      setBusy(false);
    }
  }

  return (
    <AtmLayout>
      <AtmText x={445} y={180} w={700} size={23}>
        SELECT WITHDRAWAL AMOUNT
      </AtmText>
      {OPTIONS.map(([amount, x, y]) => (
        <AtmButton key={amount} x={x} y={y} onClick={() => withdraw(amount)} disabled={busy}>
          Rs. {amount}
        </AtmButton>
      ))}
      <AtmButton x={700} y={406} onClick={() => navigate('/atm')}>BACK</AtmButton>
    </AtmLayout>
  );
}
