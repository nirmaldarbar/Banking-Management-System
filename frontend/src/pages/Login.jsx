import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useDialog } from '../components/DialogProvider.jsx';

const digitsOnly = (value) => value.replace(/\D/g, '');

export default function Login() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const { signIn } = useAuth();
  const [cardNumber, setCardNumber] = useState('');
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSignIn(e) {
    e.preventDefault();
    if (!cardNumber || !pin) {
      await alert('Enter Card Number and PIN');
      return;
    }
    setBusy(true);
    try {
      const { token } = await api.login(cardNumber, pin);
      signIn(token);
      navigate('/atm');
    } catch (err) {
      await alert(err.message); // "Incorrect Card Number or PIN"
    } finally {
      setBusy(false);
    }
  }

  function handleClear() {
    setCardNumber('');
    setPin('');
  }

  const labelClass = 'text-2xl font-bold text-white sm:text-[28px]';
  const inputClass =
    'h-[30px] w-full border border-gray-400 bg-white px-2 font-sans text-sm font-bold text-black outline-none focus:border-black';
  const buttonClass =
    'h-[30px] bg-black font-sans text-sm font-bold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#ececec] p-3">
      <div
        className="relative min-h-[480px] w-full max-w-[850px] overflow-hidden bg-cover bg-center pb-8"
        style={{ backgroundImage: "url('/icon/backbg.png')" }}
      >
        <img src="/icon/bank.png" alt="Bank" className="mx-auto mt-2.5 h-[100px] w-[100px]" />

        <h1
          className="mt-3 px-2 text-center text-3xl font-bold text-white sm:text-[38px]"
          style={{ fontFamily: '"Avant Garde", "Century Gothic", Arial, sans-serif' }}
        >
          WELCOME TO ATM
        </h1>

        <form onSubmit={handleSignIn} className="mx-auto mt-8 w-full max-w-[460px] px-5">
          <div className="grid grid-cols-1 items-center gap-x-4 gap-y-1 sm:grid-cols-[175px_1fr]">
            <label htmlFor="cardNumber" className={labelClass}>
              Card No:
            </label>
            <input
              id="cardNumber"
              className={inputClass}
              value={cardNumber}
              onChange={(e) => setCardNumber(digitsOnly(e.target.value).slice(0, 16))}
              inputMode="numeric"
              autoComplete="off"
              autoFocus
            />

            <label htmlFor="pin" className={`${labelClass} mt-3 sm:mt-0`}>
              PIN:
            </label>
            <input
              id="pin"
              type="password"
              className={inputClass}
              value={pin}
              onChange={(e) => setPin(digitsOnly(e.target.value).slice(0, 4))}
              inputMode="numeric"
              autoComplete="off"
            />
          </div>

          <div className="mt-6 flex justify-center gap-8">
            <button type="submit" disabled={busy} className={`${buttonClass} w-[100px]`}>
              SIGN IN
            </button>
            <button type="button" onClick={handleClear} className={`${buttonClass} w-[100px]`}>
              CLEAR
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className={`${buttonClass} mx-auto mt-5 block w-full max-w-[230px]`}
          >
            SIGN UP
          </button>
        </form>

        <img
          src="/icon/card.png"
          alt=""
          aria-hidden="true"
          className="absolute bottom-[30px] right-[120px] hidden h-[100px] w-[100px] sm:block"
        />
      </div>
    </div>
  );
}
