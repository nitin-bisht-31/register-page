interface IButton {
  title: string;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}
const Button = ({ title, disabled, className, onClick }: IButton) => {
  return (
    <button
      disabled={disabled}
      className={`p-2 uppercase outline-none bg-blue-500 hover:bg-blue-600 rounded-md text-white font-bold ${className}`}
      onClick={onClick && onClick}
    >
      {title}
    </button>
  );
};

export default Button;
