import './Button.css';

type ButtonVariant = 'primary' | 'ghost' | 'outline';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = 'outline', className = '', ...props }: ButtonProps) {
  const variantClass = variant === 'outline' ? '' : `btn--${variant}`;
  return (
    <button className={`btn ${variantClass} ${className}`.trim()} {...props} />
  );
}