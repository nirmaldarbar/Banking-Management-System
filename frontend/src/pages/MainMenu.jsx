import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AtmLayout, { AtmButton, AtmText } from '../components/AtmLayout.jsx';
import MiniStatement from '../components/MiniStatement.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function MainMenu() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [showStatement, setShowStatement] = useState(false);
  const closeStatement = useCallback(() => setShowStatement(false), []);

  async function handleExit() {
    await signOut();
    navigate('/login');
  }

  return (
    <>
      <AtmLayout>
        <AtmText x={430} y={180} w={700} size={28}>
          Please Select Your Transaction
        </AtmText>

        <AtmButton x={410} y={274} onClick={() => navigate('/deposit')}>DEPOSIT</AtmButton>
        <AtmButton x={700} y={274} onClick={() => navigate('/withdraw')}>CASH WITHDRAWAL</AtmButton>
        <AtmButton x={410} y={318} onClick={() => navigate('/fast-cash')}>FAST CASH</AtmButton>
        <AtmButton x={700} y={318} onClick={() => setShowStatement(true)}>MINI STATEMENT</AtmButton>
        <AtmButton x={410} y={362} onClick={() => navigate('/pin-change')}>PIN CHANGE</AtmButton>
        <AtmButton x={700} y={362} onClick={() => navigate('/balance')}>BALANCE ENQUIRY</AtmButton>
        <AtmButton x={700} y={406} onClick={handleExit}>EXIT</AtmButton>
      </AtmLayout>

      {showStatement && <MiniStatement onClose={closeStatement} />}
    </>
  );
}
