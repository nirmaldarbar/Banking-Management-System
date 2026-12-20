import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useDialog } from '../components/DialogProvider.jsx';
import { BankLogo, FormRow, FormShell, RadioGroup, Select, TextInput } from '../components/FormParts.jsx';

const RELIGION = ['Hindu', 'Muslim', 'Sikh', 'Christian', 'Other'];
const CATEGORY = ['General', 'OBC', 'SC', 'ST', 'Other'];
const INCOME = ['Null', '<1,50,000', '<2,50,000', '5,00,000', 'Upto 10,00,000', 'Above 10,00,000'];
const EDUCATION = ['Non-Graduate', 'Graduate', 'Post-Graduate', 'Doctorate', 'Others'];
const OCCUPATION = ['Salaried', 'Self-Employed', 'Business', 'Student', 'Retired', 'Other'];

/** Page 2 - Additional Details */
export default function SignupAdditional() {
  const { formNo } = useParams();
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    religion: RELIGION[0],
    category: CATEGORY[0],
    income: INCOME[0],
    education: EDUCATION[0],
    occupation: OCCUPATION[0],
    panNumber: '',
    aadharNumber: '',
    seniorCitizen: '',
    existingAccount: '',
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setValue = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  async function handleNext(e) {
    e.preventDefault();
    if (!form.panNumber.trim() || !form.aadharNumber.trim() || !form.seniorCitizen || !form.existingAccount) {
      await alert('Fill all the fields');
      return;
    }
    setBusy(true);
    try {
      await api.saveAdditional({ formNo, ...form });
      navigate(`/signup/account/${formNo}`);
    } catch (err) {
      await alert(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <FormShell bg="bg-form-2">
      <div className="absolute right-4 top-2 text-sm font-bold">Form No : {formNo}</div>

      <header className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:items-start">
        <BankLogo className="shrink-0 sm:ml-[100px]" />
        <div className="text-center sm:ml-6 sm:pt-6 sm:text-left">
          <p className="text-[22px] font-bold">Page 2 :-</p>
          <p className="text-[22px] font-bold">Additional Details</p>
        </div>
      </header>

      <form onSubmit={handleNext} className="mt-6 flex flex-col gap-4 sm:px-10">
        <FormRow size="md" label="Religion :" htmlFor="religion">
          <Select id="religion" options={RELIGION} value={form.religion} onChange={set('religion')} />
        </FormRow>
        <FormRow size="md" label="Category :" htmlFor="category">
          <Select id="category" options={CATEGORY} value={form.category} onChange={set('category')} />
        </FormRow>
        <FormRow size="md" label="Income :" htmlFor="income">
          <Select id="income" options={INCOME} value={form.income} onChange={set('income')} />
        </FormRow>
        <FormRow size="md" label="Educational :" htmlFor="education">
          <Select id="education" options={EDUCATION} value={form.education} onChange={set('education')} />
        </FormRow>
        <FormRow size="md" label="Occupation :" htmlFor="occupation">
          <Select id="occupation" options={OCCUPATION} value={form.occupation} onChange={set('occupation')} />
        </FormRow>
        <FormRow size="md" label="PAN Number :" htmlFor="pan">
          <TextInput
            id="pan"
            size="md"
            value={form.panNumber}
            onChange={(e) => setForm((f) => ({ ...f, panNumber: e.target.value.toUpperCase() }))}
            maxLength={20}
          />
        </FormRow>
        <FormRow size="md" label="Aadhar Number :" htmlFor="aadhar">
          <TextInput
            id="aadhar"
            size="md"
            inputMode="numeric"
            value={form.aadharNumber}
            onChange={(e) => setForm((f) => ({ ...f, aadharNumber: e.target.value.replace(/\D/g, '') }))}
            maxLength={12}
          />
        </FormRow>
        <FormRow size="md" label="Senior Citizen :">
          <RadioGroup
            name="seniorCitizen"
            options={['Yes', 'No']}
            value={form.seniorCitizen}
            onChange={setValue('seniorCitizen')}
            className="flex gap-x-12"
          />
        </FormRow>
        <FormRow size="md" label="Existing Account :">
          <RadioGroup
            name="existingAccount"
            options={['Yes', 'No']}
            value={form.existingAccount}
            onChange={setValue('existingAccount')}
            className="flex gap-x-12"
          />
        </FormRow>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={busy}
            className="h-[30px] min-w-[100px] border border-gray-400 bg-white px-5 font-raleway text-sm font-bold text-black hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Next
          </button>
        </div>
      </form>
    </FormShell>
  );
}
