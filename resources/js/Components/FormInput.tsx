import React from 'react';

export interface FormInputProps {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}

const FormInput: React.FC<FormInputProps> = ({ label, type, placeholder, value, onChange, autoComplete }) => (
  <div>
    <div className="login-label">{label}</div>
    <input
      className="login-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      autoComplete={autoComplete}
    />
  </div>
);

export default FormInput;
