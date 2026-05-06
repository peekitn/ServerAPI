// Array simulando uma lista de tarefas
let tarefas = [];

// Listar tarefas
const listarTarefas = (req, res) => {
  res.json(tarefas);
};

// Criar tarefa
const criarTarefa = (req, res) => {
  if (!req.body) {
    return res.status(400).json({ mensagem: 'Body não enviado' });
  }

  const { descricao } = req.body;

  if (!descricao) {
    return res.status(400).json({ mensagem: 'Descrição obrigatória' });
  }

  const novaTarefa = {
    id: tarefas.length + 1,
    descricao
  };

  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
};

// Atualizar tarefa
const atualizarTarefa = (req, res) => {
  const { id } = req.params;

  if (!req.body) {
    return res.status(400).json({ mensagem: 'Body não enviado' });
  }

  const { descricao } = req.body;

  if (!descricao) {
    return res.status(400).json({ mensagem: 'Descrição obrigatória' });
  }

  const index = tarefas.findIndex(
    tarefa => tarefa.id === parseInt(id)
  );

  if (index !== -1) {
    tarefas[index].descricao = descricao;
    res.json(tarefas[index]);
  } else {
    res.status(404).json({ mensagem: 'Tarefa não encontrada' });
  }
};

// Excluir tarefa
const excluirTarefa = (req, res) => {
  const { id } = req.params;

  const index = tarefas.findIndex(
    tarefa => tarefa.id === parseInt(id)
  );

  if (index !== -1) {
    tarefas.splice(index, 1);
    res.json({ mensagem: 'Tarefa excluída com sucesso' });
  } else {
    res.status(404).json({ mensagem: 'Tarefa não encontrada' });
  }
};

module.exports = {
  listarTarefas,
  criarTarefa,
  atualizarTarefa,
  excluirTarefa
};