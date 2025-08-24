# Construindo um Coletor GTD Inteligente com Node.js e Ollama

O objetivo deste projeto é **construir uma aplicação web simples**, que utiliza uma **Inteligência Artificial rodando localmente** para capturar e categorizar notas, tarefas e ideias, seguindo a metodologia GTD (Getting Things Done).

Este projeto é um ponto de partida prático para integrar modelos de IA (LLMs) em suas aplicações Node.js de forma privada e gratuita, usando a ferramenta [Ollama](https://ollama.com/).

## 🎯 O Que Você Vai Aprender?

  * **Criar uma API RESTful simples** com Node.js e Express.
  * **Integrar uma IA local (LLM)** em uma aplicação backend.
  * Os fundamentos do **Prompt Engineering** para obter respostas estruturadas de uma IA.
  * Como fazer **requisições HTTP** de um backend para outro serviço (Ollama).
  * Criar uma **interface de usuário (frontend)** básica para interagir com a sua API.
  * Usar um arquivo JSON como um **banco de dados simples** para persistir dados.


## 🤔 O Que é GTD e a Etapa de Coleta?

Para entender a utilidade da nossa aplicação, é importante conhecer um pouco sobre a metodologia GTD.

### O Que é o GTD (Getting Things Done)?

GTD (Getting Things Done) é um método de produtividade criado pelo consultor americano **David Allen**. A filosofia central do GTD é baseada em uma premissa simples, mas poderosa:

> **"Sua mente serve para ter ideias, e não para guardá-las."**

O objetivo do GTD é liberar sua mente do peso de ter que lembrar de tudo (tarefas, compromissos, ideias, preocupações), permitindo que você se concentre totalmente na tarefa que está executando no momento. Ao externalizar 100% dos seus "loops abertos" para um sistema externo confiável, você alcança um estado de clareza e controle que Allen chama de "mente como a água".

O método se baseia em cinco etapas principais:
1.  **Coletar:** Capturar tudo que chama sua atenção.
2.  **Esclarecer (ou Processar):** Entender o que é cada item e o que precisa ser feito.
3.  **Organizar:** Colocar os itens onde eles pertencem (em listas de projetos, próximas ações, calendário, etc.).
4.  **Refletir:** Revisar seu sistema regularmente para manter a confiança e o controle.
5.  **Engajar:** Simplesmente fazer, com a confiança de que você está trabalhando na coisa certa.

### A Coleta: O Hábito Fundamental

A primeira e mais crítica etapa do GTD é a **Coleta** (ou Captura). Este é o processo de tirar *tudo* da sua cabeça e colocar em uma "caixa de entrada" (inbox).

O que é "tudo"?
* Uma tarefa que você precisa fazer ("Ligar para o cliente X").
* Uma ideia genial que surgiu no meio da noite ("E se fizéssemos um app para organizar receitas?").
* O lembrete de comprar pão na volta para casa.
* Um link interessante que um colega enviou.
* Uma preocupação sobre um projeto futuro.

As regras da coleta são simples:
* **Capture 100% das coisas:** Não deixe nada na sua cabeça. Se pensar em algo, anote.
* **Use poucas caixas de entrada:** Quanto menos lugares para coletar, mais fácil é processar depois.
* **Esvazie suas caixas de entrada regularmente:** A coleta não é organização. É apenas o ato de depositar. A organização vem depois, na etapa de Esclarecimento.

Quando seu cérebro confia que tudo está anotado de forma segura em um sistema que você irá revisar, ele finalmente pode relaxar e parar de te lembrar das mesmas coisas repetidamente.

### Como Nosso Projeto se Encaixa?

Nossa aplicação, o **"Coletor Inteligente GTD"**, atua exatamente como uma **ferramenta de coleta digital**, permitindo que você capture um pensamento no momento em que ele surge.

O diferencial aqui é o uso da IA do Ollama. Em vez de ser uma caixa de entrada "burra" que apenas armazena o texto, dando o passo inicial na fase de **Esclarecimento/Organização**. Ao usar o `llama3` para analisar e pré-categorizar cada item como `Ideia`, `Tarefa` ou `Compromisso`, a ferramenta já faz parte do trabalho pesado por você. Isso acelera imensamente a próxima etapa do fluxo GTD, que é processar sua caixa de entrada.

## 🏛️ Arquitetura do Projeto

O fluxo da nossa aplicação será bem direto:

1.  **Frontend (HTML + JS):** Uma página web simples onde o usuário digita uma nota.
2.  **Backend (Node.js + Express):** Nossa API recebe o texto, prepara uma instrução (prompt) para a IA e a envia para o Ollama.
3.  **IA (Ollama):** O modelo de linguagem (ex: Llama 3) recebe o texto, o analisa, categoriza e extrai as informações solicitadas, retornando um objeto JSON estruturado.
4.  **Persistência (Arquivo JSON):** O backend recebe a resposta da IA e a armazena em um arquivo `inbox.json`, que funciona como nossa "Caixa de Entrada" do GTD.

```mermaid
graph TD
    subgraph "Usuário"
        A[💻 Navegador Web]
    end

    subgraph "Nosso Servidor"
        B[API Backend - Node.js/Express]
        D[(📄 Arquivo inbox.json)]
    end

    subgraph "Inteligência Artificial (Local)"
        C[🧠 Servidor Ollama com Llama 3]
    end

    A -- "1. Digita a nota e envia (Requisição POST)" --> B
    B -- "2. Monta o prompt e envia para análise" --> C
    C -- "3. Processa o texto e retorna o JSON categorizado" --> B
    B -- "4. Adiciona o novo item e salva no arquivo" --> D
    B -- "5. Retorna status de sucesso para o Navegador" --> A
```

## ✅ Pré-requisitos

Antes de começarmos, garanta que você tenha o seguinte instalado e funcionando:

1.  **Node.js:** (Versão 18.x ou superior). [Baixe aqui](https://nodejs.org/).
    ```bash
    # Verifique sua versão
    node -v
    ```
2.  **Ollama:** Siga o guia de instalação para o seu sistema operacional. [Baixe aqui](https://ollama.com/).
3.  **Um Modelo de Linguagem:** Vamos usar o `llama3`, que é excelente para seguir instruções. Após instalar o Ollama, rode no seu terminal:
    ```bash
    # Este comando fará o download do modelo (pode levar alguns minutos)
    ollama pull llama3
    ```
    Garanta que o Ollama esteja rodando em segundo plano antes de iniciar o projeto.



## 🚀 Passo a Passo da Construção

Vamos colocar a mão na massa\!

### Passo 1: Configurando o Ambiente do Projeto

Primeiro, vamos criar a pasta do projeto e inicializar o Node.js.

```bash
# Crie a pasta e entre nela
mkdir gtd-collector
cd gtd-collector

# Inicie um projeto Node.js (o -y aceita todas as opções padrão)
npm init -y
```

Agora, vamos instalar as bibliotecas (dependências) que utilizaremos:

```bash
npm install express axios cors
```

Vamos entender o papel de cada uma:

  * `express`: É um framework minimalista para Node.js que nos ajuda a criar um servidor web e definir as rotas (endpoints) da nossa API de forma muito simples.
  * `axios`: É um cliente HTTP que facilita muito a tarefa de fazer requisições para outros serviços, como a API do Ollama.
  * `cors`: É um pacote que habilita uma política de segurança chamada CORS. Na prática, ele permite que nossa aplicação frontend, rodando no navegador, possa fazer chamadas para nossa API backend sem ser bloqueada.

### Passo 2: Estrutura de Arquivos

Crie os seguintes arquivos e pastas na raiz do seu projeto. Nossa estrutura ficará assim:

```
gtd-collector/
├── public/
│   └── index.html  # Nosso frontend
├── index.js        # Nosso servidor backend
└── inbox.json      # Nosso "banco de dados"
```

1.  Crie o arquivo `index.js`.
2.  Crie a pasta `public` e, dentro dela, o arquivo `index.html`.
3.  Crie o arquivo `inbox.json` e adicione o seguinte conteúdo para inicializá-lo como um array vazio:
    ```json
    []
    ```

### Passo 3: Criando o Servidor Backend (`index.js`)

Este arquivo é o cérebro da nossa aplicação. Vamos começar com a estrutura básica de um servidor Express.

```javascript
// index.js
const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;

const app = express();
const port = 3000;

// Middlewares: Funções que preparam nossa aplicação para receber requisições
app.use(cors()); // Habilita o CORS para todas as rotas
app.use(express.json()); // Habilita o servidor a entender requisições com corpo em JSON
app.use(express.static('public')); // Serve os arquivos da pasta 'public' (nosso frontend)

// Rota de teste para ver se o servidor está no ar
app.get('/', (req, res) => {
  res.send('Servidor GTD Collector está funcionando!');
});

// Inicia o servidor e o faz "escutar" por requisições na porta definida
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
```

**Para testar:** Salve o arquivo e rode `node index.js` no terminal. Se você acessar `http://localhost:3000` no seu navegador, deverá ver a mensagem "Servidor GTD Collector está funcionando\!".

### Passo 4: A Mágica - Conectando com o Ollama

Agora, vamos criar a função que se comunica com a IA. É aqui que o conceito de **Prompt Engineering** entra em jogo. O prompt é a instrução que damos ao modelo para que ele nos retorne exatamente o que queremos.

Adicione o `axios` e a função `analyzeTextWithOllama` no seu `index.js`:

```javascript
// index.js (adicionar no topo do arquivo)
const axios = require('axios');

// ... (código do express) ...

// Função para interagir com a IA do Ollama
async function analyzeTextWithOllama(text) {
  const ollamaEndpoint = 'http://localhost:11434/api/generate';

  // --- O CORAÇÃO DO PROJETO: PROMPT ENGINEERING ---
  // Aqui, instruímos a IA de forma detalhada sobre seu papel, a tarefa
  // e, mais importante, o formato exato da saída que esperamos.
  const prompt = `
    Você é um assistente especialista na metodologia GTD (Getting Things Done).
    Sua tarefa é analisar o texto do usuário e categorizá-lo.
    O texto é: "${text}"

    Classifique o texto em uma das três categorias: "Ideia", "Tarefa" ou "Compromisso".
    - "Ideia": Algo a ser talvez explorado no futuro, sem ação imediata.
    - "Tarefa": Uma ação concreta que precisa ser feita.
    - "Compromisso": Algo com data e/hora marcada.

    Extraia a descrição principal e, se houver, uma data ou prazo.
    Responda APENAS com um objeto JSON válido, sem nenhum texto ou explicação adicional.
    O formato deve ser:
    {
      "categoria": "...",
      "descricao": "...",
      "prazo": "..."
    }

    Se não encontrar um prazo, o valor de "prazo" deve ser null.
  `;

  try {
    console.log("Enviando prompt para o Ollama...");
    const response = await axios.post(ollamaEndpoint, {
      model: 'llama3',   // O modelo que baixamos
      prompt: prompt,    // Nossa instrução detalhada
      stream: false,     // Queremos a resposta completa de uma vez
      format: 'json'     // Instrução para o Ollama garantir que a saída seja um JSON válido
    });

    // A resposta do Ollama vem como uma string, então precisamos convertê-la para um objeto JS
    return JSON.parse(response.data.response);
  } catch (error) {
    console.error('Erro ao contatar o Ollama:', error.message);
    throw new Error('Falha ao processar o texto com a IA.');
  }
}

// ... (código do app.listen) ...
```

**Conceito-chave:** Forçar a saída em JSON (`format: 'json'`) e dar um exemplo claro no prompt é a técnica mais eficaz para fazer com que a IA retorne dados que sua aplicação pode usar diretamente, sem precisar de parsing complexo de texto.

### Passo 5: Criando a API de Captura e Salvando os Dados

Agora vamos criar o endpoint `/capture` que irá receber o texto do frontend, usar nossa função para analisá-lo e, por fim, salvar o resultado no arquivo `inbox.json`.

Adicione esta rota no seu `index.js`, antes do `app.listen`:

```javascript
// index.js

// ... (função analyzeTextWithOllama) ...

const DB_FILE = './inbox.json';

// Rota principal para capturar uma nova entrada
app.post('/capture', async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'O texto não pode ser vazio.' });
  }

  try {
    // 1. Analisa o texto com o Ollama
    const categorizedItem = await analyzeTextWithOllama(text);
    categorizedItem.original = text; // Guardamos o texto original também
    categorizedItem.criado_em = new Date().toISOString();

    // 2. Lê o arquivo de "banco de dados" atual
    let inbox = [];
    try {
      const data = await fs.readFile(DB_FILE, 'utf8');
      inbox = JSON.parse(data);
    } catch (error) {
      // Se o arquivo não existe ou está vazio, iniciamos um array vazio.
      console.log('Arquivo de inbox não encontrado ou vazio, criando um novo.');
    }

    // 3. Adiciona o novo item e salva o arquivo
    inbox.push(categorizedItem);
    await fs.writeFile(DB_FILE, JSON.stringify(inbox, null, 2));

    res.status(201).json({ message: 'Item capturado com sucesso!', data: categorizedItem });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Rota para ver todos os itens da caixa de entrada
app.get('/inbox', async (req, res) => {
    try {
        const data = await fs.readFile(DB_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.json([]); // Retorna array vazio se o arquivo não existir
    }
});


// ... (código do app.listen) ...
```

### Passo 6: Construindo o Frontend (`public/index.html`)

Por último, precisamos de uma interface para interagir com nossa API. Copie e cole o código abaixo no seu arquivo `public/index.html`.

```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GTD Collector com Ollama</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 700px; margin: 40px auto; padding: 20px; background-color: #f5f5f7; color: #1d1d1f; }
        h1, h2 { text-align: center; color: #1d1d1f; }
        textarea { width: 100%; min-height: 90px; margin-bottom: 10px; padding: 12px; box-sizing: border-box; border-radius: 8px; border: 1px solid #d2d2d7; font-size: 16px; }
        button { width: 100%; padding: 15px; background-color: #007aff; color: white; border: none; cursor: pointer; font-size: 16px; border-radius: 8px; transition: background-color 0.2s; }
        button:disabled { background-color: #a0a0a5; cursor: not-allowed; }
        #status { margin-top: 15px; text-align: center; font-style: italic; color: #6e6e73; }
        #inbox { margin-top: 30px; }
        .item { background-color: white; border: 1px solid #d2d2d7; padding: 15px; margin-bottom: 10px; border-left: 5px solid; border-radius: 8px; }
        .item-Ideia { border-left-color: #ff9500; }
        .item-Tarefa { border-left-color: #ff3b30; }
        .item-Compromisso { border-left-color: #34c759; }
        .item p { margin: 0 0 5px 0; }
        .item .categoria { font-weight: bold; }
        .item .prazo { color: #6e6e73; font-size: 0.9em; }
    </style>
</head>
<body>

    <h1>Coletor Inteligente GTD</h1>
    <p>Digite sua ideia, tarefa ou compromisso abaixo e deixe a IA organizar para você.</p>

    <textarea id="inputText" placeholder="Ex: Marcar reunião com a equipe na próxima quarta-feira às 10h..."></textarea>
    <button id="submitBtn">Capturar</button>
    <div id="status"></div>

    <h2>Caixa de Entrada</h2>
    <div id="inbox"></div>

    <script>
        const inputText = document.getElementById('inputText');
        const submitBtn = document.getElementById('submitBtn');
        const statusDiv = document.getElementById('status');
        const inboxDiv = document.getElementById('inbox');

        // Função para enviar o texto para a nossa API
        async function captureItem() {
            const text = inputText.value.trim();
            if (!text) return;

            setLoading(true);

            try {
                const response = await fetch('http://localhost:3000/capture', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text: text })
                });

                if (!response.ok) throw new Error('Falha no servidor.');

                inputText.value = '';
                await loadInbox();
            } catch (error) {
                statusDiv.textContent = 'Erro: ' + error.message;
            } finally {
                setLoading(false);
            }
        }
        
        // Função para carregar e exibir os itens da caixa de entrada
        async function loadInbox() {
            try {
                const response = await fetch('http://localhost:3000/inbox');
                const items = await response.json();
                inboxDiv.innerHTML = ''; // Limpa a lista atual

                items.reverse().forEach(item => { // Mostra os mais recentes primeiro
                    const itemDiv = document.createElement('div');
                    itemDiv.className = `item item-${item.categoria}`;
                    itemDiv.innerHTML = `
                        <p><span class="categoria">${item.categoria}</span></p>
                        <p>${item.descricao}</p>
                        ${item.prazo ? `<p class="prazo">Prazo: ${item.prazo}</p>` : ''}
                    `;
                    inboxDiv.appendChild(itemDiv);
                });
            } catch (error) {
                inboxDiv.innerHTML = 'Não foi possível carregar a caixa de entrada.';
            }
        }

        function setLoading(isLoading) {
            submitBtn.disabled = isLoading;
            statusDiv.textContent = isLoading ? 'Analisando com a IA...' : '';
        }

        submitBtn.addEventListener('click', captureItem);
        document.addEventListener('DOMContentLoaded', loadInbox); // Carrega a lista ao abrir a página
    </script>

</body>
</html>
```

Este frontend usa a função `fetch` do JavaScript para fazer uma requisição `POST` para o nosso backend, enviando o texto digitado dentro de um corpo JSON.

### Passo 7: Rodando a Aplicação Completa

Agora que todas as peças estão no lugar, vamos rodar o projeto\!

1.  **Garanta que o Ollama está rodando** em segundo plano.
2.  No terminal, na pasta do projeto, inicie o servidor backend:
    ```bash
    node index.js
    ```
3.  Abra seu navegador e acesse `http://localhost:3000`.

Você verá a interface. Tente inserir diferentes tipos de notas para testar a categorização da IA:

  * `Lembrar de comprar pão e leite`
  * `Reunião com o time de design amanhã às 14h`
  * `Será que uma plataforma de gamificação para estudos seria uma boa ideia?`

A cada captura, você verá o item aparecer na sua Caixa de Entrada, já classificado e com o prazo extraído\!

## 🎓 Conclusão e Próximos Passos

Parabéns\! Você construiu uma aplicação full-stack que integra uma Inteligência Artificial poderosa rodando 100% local. Este projeto demonstra como o Ollama pode ser uma ferramenta fantástica para adicionar inteligência a qualquer aplicação, de forma privada e sem custos de API.

A partir daqui, as possibilidades são imensas:

  * Substituir o arquivo `inbox.json` por um banco de dados real (SQLite, PostgreSQL, MongoDB).
  * Adicionar autenticação de usuários.
  * Criar um sistema para processar os itens da "Caixa de Entrada", movendo-os para outras listas (Próximas Ações, Projetos, etc.).
  * Expandir as categorias ou os dados extraídos, simplesmente ajustando o prompt no backend.

Esperamos que este guia tenha sido um ótimo ponto de partida para suas explorações com IA e desenvolvimento de software.