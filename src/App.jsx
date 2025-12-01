import './App.css'
import { useState } from 'react'


export default function App() {
  const [email, setEmail] = useState('');
  const [haslo, setHaslo] = useState('');
  const [phaslo, setPhaslo] = useState('');

  const [komunikat, setKomunikat] = useState('');
  const [kolor, setKolor] = useState('');

  const validate = () => {
    const emailPoprawny = email.includes('@') && email.includes('.');
    const hasloPoprawne = haslo === phaslo;

    if (emailPoprawny && hasloPoprawne) {
      setKomunikat('Poprawnie wypelniony formularz');
      setKolor('green');
    } else if (!emailPoprawny) {
      setKomunikat('Niepoprawny email');
      setKolor('red');
    } else if (!hasloPoprawne) {
      setKomunikat('Hasla nie sa takie same');
      setKolor('red');
    }
  };

  return (
    <main>
      <h2>Rejestruj konto</h2>

      <label>Podaj email</label>
      <br/>
      <input type="text"
        value={email} onChange={(e) => setEmail(e.target.value)}
      />
      
      <br/>
      <label>Podaj hasło</label>
      
      <input
        type="password"
        value={haslo}
        onChange={(e) => setHaslo(e.target.value)}
      />
      

      <label>Powtórz hasło</label>
      <br/>
      <input type="password" value={phaslo} onChange={(e) => setPhaslo(e.target.value)}
      />
      
      <br/>
      <button onClick={validate}>Zatwierdz</button>

      <p style={{ color: kolor }}>{komunikat}</p>
    </main>
  );
}
