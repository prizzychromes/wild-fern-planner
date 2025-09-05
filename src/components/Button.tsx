import { memo } from 'react';

export type Props = {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  isLoading?: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses = {
  primary: 'bg-brand hover:bg-brand-600 text-white',
  secondary: 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50',
};

const sizeClasses = {
  sm: 'h-[36px] px-[12px] text-[14px]',
  md: 'h-[44px] px-[16px] text-[16px]',
};

function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  ...rest
}: Props) {
  const vClass = variantClasses[variant];
  const sClass = sizeClasses[size];

  return (
    <button
      className={`rounded-[10px] inline-flex items-center justify-center gap-[8px] ${vClass} ${sClass}`}
      disabled={isLoading || rest.disabled}
      {...rest}
    >
      {isLoading && (
        <span className="h-[16px] w-[16px] animate-spin border-2 border-white/60 border-t-transparent rounded-full mr-[6px]" />
      )}
      {children}
    </button>
  );
}

export default memo(Button);
