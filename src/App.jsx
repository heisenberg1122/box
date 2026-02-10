import Header from './components/header';
import Box from './components/Box';

function App() {
  // Use the specific data from your sample image
  const userData = {
    name: "Calvin Jared Quiambao",
    code: "C-PEITEL3"
  };

  return (
    <div>
      <Header surname={userData.name} />
      <Box subjectCode={userData.code} />
    </div>
  );
}

export default App;