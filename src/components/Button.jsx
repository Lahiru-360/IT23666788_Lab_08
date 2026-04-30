function Button({ text, size, style }) {
  const sizeStyles = {
    small: { padding: '4px 8px', fontSize: '12px' },
    medium: { padding: '8px 16px', fontSize: '16px' },
    large: { padding: '12px 24px', fontSize: '20px' },
  };

  const styleStyles = {
    primary: { backgroundColor: 'blue', color: 'white' },
    secondary: { backgroundColor: 'gray', color: 'white' },
  };

  const combinedStyle = {
    ...sizeStyles[size],
    ...styleStyles[style],
  };

  return <button style={combinedStyle}>{text}</button>;
}

export default Button;
