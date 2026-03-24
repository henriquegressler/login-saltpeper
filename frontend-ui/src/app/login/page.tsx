'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ThemeToggle from '../components/ThemeToggle';

export default function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erro no login');
      }

      // Salva dados básicos da sessão do usuário
      localStorage.setItem('userSession', JSON.stringify({ 
        login, 
        token: data.token // se o backend retornar
      }));

      // Redireciona para o painel principal
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-body-tertiary">
      <ThemeToggle />
      
      <div className="card shadow-lg p-4 border-0" style={{ maxWidth: '400px', width: '100%', borderRadius: '1rem' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">Bem-vindo</h2>
          <p className="text-secondary">Faça login para continuar</p>
        </div>
        
        {error && <div className="alert alert-danger py-2">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-medium" htmlFor="loginInput">Usuário (Login)</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-secondary">👤</span>
              <input 
                id="loginInput"
                type="text" 
                className="form-control border-start-0 ps-0" 
                placeholder="Seu login"
                value={login} 
                onChange={(e) => setLogin(e.target.value)} 
                required 
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium" htmlFor="passwordInput">Senha</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-secondary">🔒</span>
              <input 
                id="passwordInput"
                type="password" 
                className="form-control border-start-0 ps-0" 
                placeholder="Sua senha"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100 py-2 fw-bold mt-2 shadow-sm rounded-pill">Entrar</button>
        </form>

        <div className="mt-4 text-center">
          <button className="btn btn-link link-secondary" onClick={() => router.push('/register')}>
            Não tem uma conta? Registre-se
          </button>
        </div>
      </div>
    </div>
  );
}
