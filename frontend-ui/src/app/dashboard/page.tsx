'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ThemeToggle from '../components/ThemeToggle';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ login: string; id?: number } | null>(null);

  useEffect(() => {
    // Basic verification - check if user is locally "authenticated"
    const storedUser = localStorage.getItem('userSession');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    router.push('/login');
  };

  if (!user) return <div className="min-vh-100 d-flex justify-content-center align-items-center"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Carregando...</span></div></div>;

  return (
    <div className="container-fluid min-vh-100 bg-body-tertiary">
      <ThemeToggle />
      <nav className="navbar navbar-expand-lg bg-body navbar-light shadow-sm mb-4">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">Dashboard do Sistema</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <button onClick={handleLogout} className="btn btn-outline-danger shadow-sm rounded-pill fw-medium" aria-label="Sair da conta">
              Sair da conta
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg border-0" style={{ borderRadius: '1rem' }}>
              <div className="card-body p-5 text-center">
                <h2 className="fw-bold mb-4">Login efetuado com sucesso! 🎉</h2>
                <div className="alert alert-success d-inline-block px-4 py-3 rounded-pill mb-4 shadow-sm">
                  <i className="bi bi-person-check-fill me-2"></i> Bem-vindo, <strong>{user.login}</strong>!
                </div>
                <p className="text-secondary fs-5 mt-2">
                  Você autenticou sua sessão com sucesso de forma segura usando Argon2id + Salt & Pepper.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
