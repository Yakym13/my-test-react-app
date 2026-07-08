export const ButtonTopOperation = ({ value, onClick }: { value: string; onClick: () => void }) => {
  return (
    <button type="button" onClick={onClick} style={buttonStyle}>
      {value}
    </button>
  );
};

const buttonStyle: React.CSSProperties = {
  padding: '1rem',
  fontSize: '2rem',
  cursor: 'pointer',
  backgroundColor: '#5a5a5a',
  border: '.3px solid #fff',
  borderRadius: '99px',
  color: '#fff',
  flex: '1 1 30%',
  width: '75px',
  maxWidth: '75px',
  height: '75px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};