import 'dotenv/config';
import app from './app';

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor rodando em todas as interfaces na porta ${PORT}`);
  console.log(`🔗 Local: http://127.0.0.1:${PORT}`);
});
