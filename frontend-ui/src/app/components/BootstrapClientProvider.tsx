'use client';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';

export default function BootstrapClientProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    require('bootstrap/dist/js/bootstrap.bundle.min.js');
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, []);

  return <>{children}</>;
}
