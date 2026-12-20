import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import AtmLayout, { AtmButton, AtmInput, AtmText } from '../components/AtmLayout.jsx';
import { useDialog } from '../components/DialogProvider.jsx';

const digits = (value) => value.replace(/\D/g, '').slice(0, 4);

export default function PinChange() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [pin1, setPin1] = useState('');
  const [pin2, setPin2] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleChange() {
    if (busy) return;
    if (!pin1) return alert('Enter New PIN');
    if (!pin2) return alert('Re-Enter New PIN');
    if (pin1 !== pin2) return alert('Entered PIN does not match');
    if (pin1.length !== 4) return alert('PIN must be exactly 4 digits');

    setBusy(true);
    try {
      await api.changePin(pin1, pin2);
      await alert('PIN changed successfully');
      navigate('/atm');
    } catch (err) {
      await alert(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AtmLayout>
      <AtmText x={430} y={180} w={400} size={16}>
        CHANGE YOUR PIN
      </AtmText>

      <AtmText x={430} y={220} w={150} size={16}>
        New PIN:
      </AtmText>
      <AtmInput
        x={600}
        y={220}
        w={180}
        type="password"
        aria-label="New PIN"
        inputMode="numeric"
        autoFocus
        value={pin1}
        onChange={(e) => setPin1(digits(e.target.value))}
      />

      <AtmText x={430} y={250} w={170} size={16}>
        Re-Enter New PIN:
      </AtmText>
      <AtmInput
        x={600}
        y={255}
        w={180}
        type="password"
        aria-label="Re-enter new PIN"
        inputMode="numeric"
        value={pin2}
        onChange={(e) => setPin2(digits(e.target.value))}
        onEnter={handleChange}
      />

      <AtmButton x={700} y={362} onClick={handleChange} disabled={busy}>CHANGE</AtmButton>
      <AtmButton x={700} y={406} onClick={() => navigate('/atm')}>BACK</AtmButton>
    </AtmLayout>
  );
}
