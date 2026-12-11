import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('Chargement...');

  useEffect(() => {
    fetch('https://sarakarraz.vercel.app/api/hello')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage('Erreur : le back ne répond pas'));
  }, []);

  return <h1>{message}</h1>;
}

export default App;
