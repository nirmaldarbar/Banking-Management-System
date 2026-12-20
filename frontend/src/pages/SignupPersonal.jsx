import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import { useDialog } from '../components/DialogProvider.jsx';
import { BankLogo, BlackButton, FormRow, FormShell, RadioGroup, TextInput } from '../components/FormParts.jsx';

const today = new Date().toISOString().slice(0, 10);

/** Page 1 - Personal Details */
export default function SignupPersonal() {
  const navigate = useNavigate();
  const { alert } = useDialog();
  const [formNo, setFormNo] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: '',
    fatherName: '',
    gender: '',
    dateOfBirth: '',
    email: '',
    maritalStatus: '',
    address: '',
    city: '',
    pinCode: '',
    state: '',
  });

  useEffect(() => {
    let cancelled = false;
    api
      .formNumber()
      .then((r) => !cancelled && setFormNo(r.formNo))
      .catch((e) => alert(e.message));
    return () => {
      cancelled = true;
    };
  }, [alert]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setValue = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  async function handleNext(e) {
    e.preventDefault();
    if (Object.values(form).some((v) => !v.trim())) {
      await alert('Fill all the fields');
      return;
    }
    if (!formNo) return;
    setBusy(true);
    try {
      await api.savePersonal({ formNo, ...form });
      navigate(`/signup/additional/${formNo}`);
    } catch (err) {
      await alert(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <FormShell bg="bg-form-1">
      <Link to="/login" className="text-sm font-bold underline">
        &larr; Back to login
      </Link>

      <header className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:items-start">
        <BankLogo className="shrink-0 sm:ml-2" />
        <div className="text-center sm:flex-1">
          <h1 className="text-2xl font-bold sm:text-[38px] sm:leading-[48px]">APPLICATION FORM NO. {formNo || '...'}</h1>
          <p className="mt-2 text-[22px] font-bold">Page 1</p>
          <p className="text-[22px] font-bold">Personal Details</p>
        </div>
      </header>

      <form onSubmit={handleNext} className="mt-8 flex flex-col gap-4 sm:px-10">
        <FormRow label="Name :" htmlFor="name">
          <TextInput id="name" value={form.name} onChange={set('name')} maxLength={100} />
        </FormRow>
        <FormRow label="Father's Name :" htmlFor="fatherName">
          <TextInput id="fatherName" value={form.fatherName} onChange={set('fatherName')} maxLength={100} />
        </FormRow>
        <FormRow label="Gender">
          <RadioGroup name="gender" options={['Male', 'Female']} value={form.gender} onChange={setValue('gender')} />
        </FormRow>
        <FormRow label="Date of Birth" htmlFor="dob">
          <TextInput id="dob" type="date" max={today} value={form.dateOfBirth} onChange={set('dateOfBirth')} />
        </FormRow>
        <FormRow label="Email address :" htmlFor="email">
          <TextInput id="email" type="email" value={form.email} onChange={set('email')} maxLength={150} />
        </FormRow>
        <FormRow label="Marital Status :">
          <RadioGroup
            name="maritalStatus"
            options={['Married', 'Unmarried', 'Other']}
            value={form.maritalStatus}
            onChange={setValue('maritalStatus')}
          />
        </FormRow>
        <FormRow label="Address :" htmlFor="address">
          <TextInput id="address" value={form.address} onChange={set('address')} maxLength={255} />
        </FormRow>
        <FormRow label="City :" htmlFor="city">
          <TextInput id="city" value={form.city} onChange={set('city')} maxLength={100} />
        </FormRow>
        <FormRow label="Pin Code :" htmlFor="pinCode">
          <TextInput
            id="pinCode"
            inputMode="numeric"
            value={form.pinCode}
            onChange={(e) => setForm((f) => ({ ...f, pinCode: e.target.value.replace(/\D/g, '') }))}
            maxLength={10}
          />
        </FormRow>
        <FormRow label="State :" htmlFor="state">
          <TextInput id="state" value={form.state} onChange={set('state')} maxLength={100} />
        </FormRow>

        <div className="mt-4 flex justify-end">
          <BlackButton type="submit" disabled={busy || !formNo}>
            Next
          </BlackButton>
        </div>
      </form>
    </FormShell>
  );
}
