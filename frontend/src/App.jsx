import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import SignupPersonal from './pages/SignupPersonal.jsx';
import SignupAdditional from './pages/SignupAdditional.jsx';
import SignupAccount from './pages/SignupAccount.jsx';
import MainMenu from './pages/MainMenu.jsx';
import Deposit from './pages/Deposit.jsx';
import Withdraw from './pages/Withdraw.jsx';
import FastCash from './pages/FastCash.jsx';
import PinChange from './pages/PinChange.jsx';
import BalanceEnquiry from './pages/BalanceEnquiry.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      {/* 3-page application form */}
      <Route path="/signup" element={<SignupPersonal />} />
      <Route path="/signup/additional/:formNo" element={<SignupAdditional />} />
      <Route path="/signup/account/:formNo" element={<SignupAccount />} />

      {/* ATM screens - need a signed-in card */}
      <Route element={<ProtectedRoute />}>
        <Route path="/atm" element={<MainMenu />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/fast-cash" element={<FastCash />} />
        <Route path="/pin-change" element={<PinChange />} />
        <Route path="/balance" element={<BalanceEnquiry />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
