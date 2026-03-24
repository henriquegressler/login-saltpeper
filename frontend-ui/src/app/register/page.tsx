'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ThemeToggle from '../components/ThemeToggle';

export default function Register() {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    email: '',
    login: '',
    password: ''
  });
  
  const [error, setError] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();



  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (formData.password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
      const res = await fetch(`${apiUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erro no registro');
      }

      alert('Cadastro efetuado com sucesso!');
      router.push('/login');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-body-tertiary py-5">
      <ThemeToggle />
      
      <div className="card shadow-lg p-4 border-0" style={{ maxWidth: '600px', width: '100%', borderRadius: '1rem' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">Criar Conta</h2>
          <p className="text-secondary">Preencha os dados abaixo para se cadastrar</p>
        </div>
        
        {error && <div className="alert alert-danger py-2">{error}</div>}
        
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-medium" htmlFor="nomeInput">Nome Completo</label>
            <input id="nomeInput" type="text" className="form-control" placeholder="Seu nome completo" required 
              onChange={(e) => setFormData({...formData, nome: e.target.value})} />
          </div>
 
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-medium" htmlFor="cpfInput">CPF</label>
              <input id="cpfInput" type="text" className="form-control" placeholder="Apenas números" required maxLength={11}
                onChange={(e) => setFormData({...formData, cpf: e.target.value})} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-medium" htmlFor="loginInput">Login</label>
              <input id="loginInput" type="text" className="form-control" placeholder="Nome de usuário" required
                onChange={(e) => setFormData({...formData, login: e.target.value})} />
            </div>
          </div>
 
          <div className="mb-3">
            <label className="form-label fw-medium" htmlFor="emailInput">Email</label>
            <input id="emailInput" type="email" className="form-control" placeholder="exemplo@email.com" required
              onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>
 
          <div className="mb-3">
            <label className="form-label fw-medium" htmlFor="passwordInput">Senha</label>
            <input id="passwordInput" type="password" className="form-control" placeholder="Crie uma senha forte" required
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium" htmlFor="confirmPasswordInput">Confirmar Senha</label>
            <input id="confirmPasswordInput" type="password" className="form-control" placeholder="Digite a senha novamente" required
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>
 
          <button type="submit" className="btn btn-success w-100 py-2 fw-bold mt-4 shadow-sm rounded-pill text-white">Finalizar Cadastro</button>
        </form>

        <div className="mt-4 text-center">
          <button className="btn btn-link link-secondary" onClick={() => router.push('/login')}>
            Já tem uma conta? Faça login
          </button>
        </div>
      </div>
    </div>
  );
}
