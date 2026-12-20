import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useDialog } from '../components/DialogProvider.jsx';
import { BankLogo, BlackButton, FormShell } from '../components/FormParts.jsx';

const ACCOUNT_TYPES = ['Saving Account', 'Fixed Deposit Account', 'Current Account', 'Recurring Deposit Account'];
const SERVICES = ['ATM CARD', 'Internet Banking', 'Mobile Banking', 'EMAIL Alerts', 'Cheque Book', 'E-Statement'];

/** Page 3 - Account Details */
export default function SignupAccount() {
  const { formNo } = useParams();
  const navigate = useNavigate();
  const { alert } = useDialog();
  const { signIn } = useAuth();
  const [accountType, setAccountType] = useState('');
  const [services, setServices] = useState([]);
  const [declared, setDeclared] = useState(true);
  const [busy, setBusy] = useState(false);

  const toggleService = (name) =>
    setServices((list) => (list.includes(name) ? list.filter((s) => s !== name) : [...list, name]));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!accountType) {
      await alert('Fill all the fields');
      return;
    }
    if (!declared) {
      await alert('Please accept the declaration');
      return;
    }
    setBusy(true);
    try {
      const { cardNumber, pin, token } = await api.createAccount({
        formNo,
        accountType,
        services,
        declarationAccepted: declared,
      });
      await alert(`Card Number : ${cardNumber}\nPin : ${pin}`);
      signIn(token); // the original app opens the Deposit screen right after signup
      navigate('/deposit');
    } catch (err) {
      await alert(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <FormShell bg="bg-form-3">
      <div className="absolute right-4 top-2 text-sm font-bold">Form No : {formNo}</div>

      <header className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:items-start">
        <BankLogo className="shrink-0 sm:ml-[100px]" />
        <div className="text-center sm:ml-6 sm:pt-6 sm:text-left">
          <p className="text-[22px] font-bold">Page 3:</p>
          <p className="text-[22px] font-bold">Account Details</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="mt-6 sm:px-10">
        <fieldset>
          <legend className="text-lg font-bold">Account Type:</legend>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-[250px_1fr]">
            {ACCOUNT_TYPES.map((type) => (
              <label key={type} className="flex cursor-pointer items-center gap-2 text-base font-bold">
                <input
                  type="radio"
                  name="accountType"
                  value={type}
                  checked={accountType === type}
                  onChange={() => setAccountType(type)}
                  className="h-4 w-4 accent-black"
                />
                {type}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-10 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-[230px_1fr]">
          <div>
            <p className="text-lg font-bold">Card Number:</p>
            <p className="text-xs font-bold">(Your 16-digit Card Number)</p>
          </div>
          <div>
            <p className="text-lg font-bold">XXXX-XXXX-XXXX-4841</p>
            <p className="text-xs font-bold">(It would appear on atm card/cheque Book and Statements)</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-[230px_1fr]">
          <div>
            <p className="text-lg font-bold">PIN:</p>
            <p className="text-xs font-bold">(4-digit Password)</p>
          </div>
          <p className="text-lg font-bold">XXXX</p>
        </div>

        <fieldset className="mt-8">
          <legend className="text-lg font-bold">Services Required:</legend>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[250px_1fr]">
            {SERVICES.map((name) => (
              <label key={name} className="flex cursor-pointer items-center gap-2 text-base font-bold">
                <input
                  type="checkbox"
                  checked={services.includes(name)}
                  onChange={() => toggleService(name)}
                  className="h-4 w-4 accent-black"
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="mt-8 flex cursor-pointer items-start gap-2 text-xs font-bold">
          <input
            type="checkbox"
            checked={declared}
            onChange={(e) => setDeclared(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-black"
          />
          I hereby declare that the above entered details are correct to the best of my knowledge.
        </label>

        <div className="mt-8 flex justify-center gap-16">
          <BlackButton type="submit" disabled={busy}>
            Submit
          </BlackButton>
          <BlackButton type="button" onClick={() => navigate('/login')}>
            Cancel
          </BlackButton>
        </div>
      </form>
    </FormShell>
  );
}
