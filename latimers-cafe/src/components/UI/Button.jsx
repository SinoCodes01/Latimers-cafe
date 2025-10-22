const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'font-semibold rounded-lg transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-seafood-medium hover:bg-seafood-dark text-white focus:ring-seafood-medium',
    secondary: 'bg-white hover:bg-gray-50 text-seafood-dark border border-seafood-medium focus:ring-seafood-medium',
    outline: 'bg-transparent hover:bg-seafood-medium text-seafood-dark hover:text-white border border-seafood-medium focus:ring-seafood-medium'
  };
  
  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
