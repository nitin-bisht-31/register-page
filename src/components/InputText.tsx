import type React from "react";

interface IInputText {
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  required?: boolean;
}
const InputText = ({
  name,
  type,
  placeholder,
  value,
  onChange,
  className,
  required = true,
}: IInputText) => {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`border-1 border-solid border-black p-2 outline-none ${className}`}
      required={required}
    />
  );
};

export default InputText;
