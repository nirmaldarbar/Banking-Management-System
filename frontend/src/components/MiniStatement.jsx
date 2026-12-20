import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useDialog } from './DialogProvider.jsx';

const formatDate = (iso) =>
  new Date(iso.slice(0, 23)).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** The pink "mini" window of the original app: bank name, masked card, all transactions, total balance. */
export default function MiniStatement({ onClose }) {
  const { alert } = useDialog();
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .miniStatement()
      .then((d) => !cancelled && setData(d))
      .catch(async (e) => {
        await alert(e.message);
        if (!cancelled) onClose();
      });
    return () => {
      cancelled = true;
    };
  }, [alert, onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Mini statement"
    >
      <div className="flex h-[600px] max-h-[95vh] w-[400px] max-w-full flex-col bg-receipt p-5 shadow-2xl">
        <h2 className="text-center text-[15px] font-bold">{data?.bankName ?? ''}</h2>

        <p className="mt-10 text-sm">{data ? `Card Number:  ${data.cardNumber}` : 'Loading...'}</p>

        <div className="mt-8 min-h-0 flex-1 overflow-y-auto text-sm">
          {data && data.transactions.length === 0 && <p>No transactions yet.</p>}
          {data && data.transactions.length > 0 && (
            <table className="w-full border-separate border-spacing-y-3 text-left">
              <tbody>
                {data.transactions.map((t, i) => (
                  <tr key={i}>
                    <td className="pr-3 align-top">{formatDate(t.date)}</td>
                    <td className="pr-3 align-top">{t.type}</td>
                    <td className="text-right align-top tabular-nums">{t.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p className="mt-4 text-sm">{data ? `Your Total Balance is Rs ${data.balance}` : ''}</p>

        <button
          autoFocus
          onClick={onClose}
          className="mt-6 h-[25px] w-[100px] bg-black text-sm text-white hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Exit
        </button>
      </div>
    </div>
  );
}
