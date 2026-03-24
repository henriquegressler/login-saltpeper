import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';

const app = express();

// Habilita CORS com opções para permitir comunicação entre o frontend (3000) e o backend (3002)
app.use(cors({
  origin: '*', // Permite todas as origens (ideal para dev local)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// rotas de Exemplo
app.get('/', (req, res) => {
  res.send('API de Login com Salt & Pepper rodando!');
});

app.use('/api/auth', authRoutes);

// Log de erro centralizado para depuração
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('❌ Erro detectado no backend:', err.message);
  console.error(err.stack);
  res.status(500).json({ error: 'Erro interno do servidor', details: err.message });
});

export default app;
