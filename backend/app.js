const path = require('path');
const express = require('express');
const cors = require('cors');
const libraryRoutes = require('./routes/libraryRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'noctora-vault-api' });
});

app.use('/api', libraryRoutes);

app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'Endpoint nao encontrado.' });
  }
  return res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.use((error, _req, res, _next) => {
  console.error('[NoctoraVaultError]', error);
  res.status(error.status || 500).json({ message: error.message || 'Erro interno no servidor.' });
});

module.exports = app;
