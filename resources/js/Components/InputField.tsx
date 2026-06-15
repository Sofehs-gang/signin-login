import React from 'react';

export interface InputFieldProps {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  autoComplete: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label, type, placeholder, value, onChange, onFocus, onBlur, autoComplete,
}) => (
  <div className="form-field">
    <label className="form-label">{label}</label>
    <input
      className="form-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>): void => onChange(e.target.value)}
      onFocus={onFocus}
      onBlur={onBlur}
      autoComplete={autoComplete}
    />
  </div>
);

export default InputField;
