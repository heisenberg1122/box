const Box = ({ subjectCode }) => {
  const boxStyle = {
    backgroundColor: '#FFC0CB', // Required Pink
    width: '200px',
    height: '200px',
    border: '3px solid black', // Bold border from your image
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '20px auto',      // Centers the box on the page
    fontSize: '1rem',
    fontFamily: 'sans-serif',
    fontWeight: 'bold'
  };

  return (
    <div style={boxStyle}>
      {subjectCode}
    </div>
  );
};

export default Box;