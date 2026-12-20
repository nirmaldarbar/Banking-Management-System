import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import AtmLayout, { AtmButton, AtmText } from '../components/AtmLayout.jsx';
import { useDialog } from '../components/DialogProvider.jsx';

export default function BalanceEnquiry() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .balance()
      .then((r) => !cancelled && setBalance(r.balance))
      .catch((e) => alert(e.message));
    return () => {
      cancelled = true;
    };
  }, [alert]);

  return (
    <AtmLayout>
      <AtmText x={430} y={180} w={700} size={16}>
        Your Current Balance is Rs
      </AtmText>
      <AtmText x={430} y={220} w={400} size={16}>
        {balance === null ? '...' : balance}
      </AtmText>
      <AtmButton x={700} y={406} onClick={() => navigate('/atm')}>Back</AtmButton>
    </AtmLayout>
  );
}
