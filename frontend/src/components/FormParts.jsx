/** Small building blocks shared by the three signup pages. */

export function FormShell({ bg, children }) {
  return (
    <div className={`min-h-screen font-raleway ${bg}`}>
      <div className="relative mx-auto max-w-[850px] px-4 pb-12 pt-4">{children}</div>
    </div>
  );
}

export function BankLogo({ className = '' }) {
  return <img src="/icon/bank.png" alt="Bank" className={`h-[100px] w-[100px] ${className}`} />;
}

/** label on the left, field on the right (stacked on phones) */
export function FormRow({ label, htmlFor, size = 'lg', children }) {
  const labelSize = size === 'lg' ? 'text-xl' : 'text-lg';
  return (
    <div className="grid grid-cols-1 items-center gap-1 sm:grid-cols-[250px_1fr] sm:gap-4">
      <label htmlFor={htmlFor} className={`font-bold ${labelSize}`}>
        {label}
      </label>
      <div>{children}</div>
    </div>
  );
}

export function TextInput({ size = 'lg', ...props }) {
  return (
    <input
      {...props}
      className={`h-[30px] w-full border border-gray-400 bg-white px-2 font-raleway font-bold text-black outline-none focus:border-black ${
        size === 'lg' ? 'text-sm' : 'text-lg'
      }`}
    />
  );
}

export function Select({ options, bg = 'bg-form-2', ...props }) {
  return (
    <select
      {...props}
      className={`h-[30px] w-full border border-gray-500 px-1 font-raleway text-sm font-bold text-black outline-none focus:border-black ${bg}`}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export function RadioGroup({ name, options, value, onChange, className = 'flex flex-wrap gap-x-10 gap-y-1' }) {
  return (
    <div className={className} role="radiogroup">
      {options.map((o) => (
        <label key={o} className="flex cursor-pointer items-center gap-2 text-sm font-bold">
          <input
            type="radio"
            name={name}
            value={o}
            checked={value === o}
            onChange={() => onChange(o)}
            className="h-4 w-4 accent-black"
          />
          {o}
        </label>
      ))}
    </div>
  );
}

export function BlackButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="h-[30px] min-w-[80px] bg-black px-5 font-raleway text-sm font-bold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
    >
      {children}
    </button>
  );
}
