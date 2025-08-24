const express = require('express');
const cors = require('cors');
const axios = require('axios');
const fs = require('fs').promises;

const app = express();
const port = 3000;
const DB_FILE = './inbox.json';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));


async function analizaTextoLLM(text) {
  const ollamaEndpoint = 'http://localhost:11434/api/generate';

  // Instruímos a IA sobre seu papel, o que ela deve fazer e o formato exato da saída.
  const prompt = `
    Você é um assistente especialista na metodologia GTD (Getting Things Done).
    Sua tarefa é analisar o texto do usuário e categorizá-lo.
    O texto é: "${text}"

    Classifique o texto em uma das três categorias: "Ideia", "Tarefa" ou "Compromisso".
    - "Ideia": Algo a ser talvez explorado no futuro, sem ação imediata.
    - "Tarefa": Uma ação concreta que precisa ser feita.
    - "Compromisso": Algo com data e/hora marcada.

    Extraia a descrição principal e, se houver, uma data ou prazo.
    Responda APENAS com um objeto JSON válido, sem nenhum texto adicional.
    O formato deve ser:
    {
      "categoria": "...",
      "descricao": "...",
      "prazo": "..."
    }

    Se não encontrar um prazo, o valor de "prazo" deve ser null.
    Se o texto for muito vago para categorizar, use a categoria "Ideia".
  `;

  try {
    const response = await axios.post(ollamaEndpoint, {
      model: 'llama3',
      prompt: prompt,
      // Queremos a resposta completa de uma vez
      stream: false, 
      format: 'json'
    });

    return JSON.parse(response.data.response);
  } catch (error) {
    console.error('Erro ao contatar o Ollama:', error.message);
    throw new Error('Não foi possível processar a solicitação com a IA.');
  }
}

app.post('/capture', async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'O texto não pode ser vazio.' });
  }

  try {
    const categorizedItem = await analizaTextoLLM(text);
    categorizedItem.original = text;
    categorizedItem.criado_em = new Date().toISOString();

    let inbox = [];
    try {
      const data = await fs.readFile(DB_FILE, 'utf8');
      inbox = JSON.parse(data);
    } catch (error) {
      console.log('Arquivo de inbox não encontrado, criando um novo.');
    }

    inbox.push(categorizedItem);
    await fs.writeFile(DB_FILE, JSON.stringify(inbox, null, 2));

    res.status(201).json({ message: 'Item capturado com sucesso!', data: categorizedItem });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/inbox', async (req, res) => {
    try {
        const data = await fs.readFile(DB_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.json([]);
    }
});


app.listen(port, () => {
  console.log(`Servidor GTD Collector rodando em http://localhost:${port}`);
});