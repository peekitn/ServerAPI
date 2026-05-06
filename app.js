const express = require('express');
const app = express();

const tarefaRoutes = require('./routes/tarefaRoutes');

const PORT = process.env.PORT || 3000;

// middlewares to read body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api', tarefaRoutes);

app.get('/', (req, res) => {
    res.send('Bem-vindo à API de tarefas!');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});