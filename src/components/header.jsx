const Header = ({ surname }) => {
  return (
    <h1 style={{ 
      textAlign: 'center', 
      marginTop: '40px', 
      fontFamily: 'serif',
      fontSize: '2rem' 
    }}>
      {surname}
    </h1>
  );
};

export default Header;