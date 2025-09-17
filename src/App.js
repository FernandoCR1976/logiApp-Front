import React, {useState} from "react";
import './App.css';

const App = ()=>{
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [loading,setLoading] = useState(false);
  const [isLoginMode,setIsLoginMode] = useState(true);
  const [message,setMessage] = useState('');

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const endpoint = isLoginMode ? 'login' : 'register';
    const url = `http://localhost:3001/${endpoint}`;

    try {
      const response = await fetch(url,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({email,password}),
      });
      const data = await response.json();
      if (response.ok){
          setMessage(data.message);
          setEmail('');
          setPassword('');
      } else {
        setMessage(data.message || `Error al ${isLoginMode ? 'iniciar sesion' : 'registrar'}.`);

      }
    }catch (error) {
      setMessage('No se pudo conectar al servidor. Revisar que haya conexion con el backend');
      console.error('Error', error);
    }finally{
      setLoading(false)
    }
  };

  return (
    <div className="container">
        <div className="card">
          <div className="button-group">
            <button
              onClick={()=>setIsLoginMode(true)}
              className={`button ${isLoginMode ? 'active' : ''}`}
            >
              Iniciar Sesion
            </button>
            <button
              onClick={()=>setIsLoginMode(false)}
              className={`button ${!isLoginMode ? 'active' : ''}`}
            >
              Registrarse
            </button>
          </div>
          <h2>{isLoginMode ? "Bienvenido de Vuelta" : "Crea tu cuenta"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              className="form-input"              
              />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input
              type="password"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
              required
              className="form-input"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="submit-button"
            >
              {loading ? "Cargando..." : isLoginMode ? "Iniciar sesion" : "Registrar"}
            
            </button>

          </form>
          {message && (
              <div className={`message-box ${message.includes('correctamente') ?  'success' : 'error'}`}>

              </div>

          )}

        </div>



    </div>
  );

};

export default App;