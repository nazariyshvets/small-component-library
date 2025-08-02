import { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';

export type InputProps = {
  type?: 'text' | 'password' | 'number';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  clearable?: boolean;
  className?: string;
};

export const Input = ({
  type = 'text',
  value,
  onChange,
  placeholder,
  clearable = false,
  className = '',
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => setShowPassword((prevState) => !prevState);

  const isPassword = type === 'password';
  const actualType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const showClear = clearable && value.length > 0;

  return (
    <div className={`relative w-full ${className}`}>
      <input
        type={actualType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className='w-full rounded-md border border-gray-300 px-4 py-2 pr-10 shadow-sm focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none'
      />

      {isPassword && (
        <button
          type='button'
          onClick={toggleShowPassword}
          className='absolute top-1/2 right-2 -translate-y-1/2 text-gray-500 hover:text-gray-700'
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}

      {showClear && (
        <button
          type='button'
          onClick={() => onChange('')}
          className={`absolute ${isPassword ? 'right-8' : 'right-2'} top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700`}
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};
