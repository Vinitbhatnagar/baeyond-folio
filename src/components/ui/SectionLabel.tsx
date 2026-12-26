import './SectionLabel.css';

export interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return <span className={`section-label ${className}`.trim()}>{children}</span>;
}