export const ButtonMathOperation = ({ value, onClick }: { value: string; onClick: () => void }) => {
  return (
    <button type="button" onClick={onClick} style={buttonStyle}>
      {value}
    </button>
  );
};

const buttonStyle: React.CSSProperties = {
  padding: '1rem',
  fontSize: '2.2rem',
  cursor: 'pointer',
  backgroundColor: '#ff9200',
  border: '.3px solid #fff',
  borderRadius: '99px',
  color: '#fff',
  width: '75px',
  maxWidth: '75px',
  height: '75px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};