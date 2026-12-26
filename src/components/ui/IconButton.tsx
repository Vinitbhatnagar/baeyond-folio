import './Button.css';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
}

export function IconButton({ className = '', children, ...props }: IconButtonProps) {
  return (
    <button className={`btn btn--ghost icon-btn ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}