👤 API de Gerenciamento de Pessoas – app01
---
Este repositório contém o app01, uma API REST desenvolvida para realizar o gerenciamento de pessoas. A aplicação permite cadastrar, consultar e excluir registros de pessoas, utilizando uma arquitetura organizada em diferentes camadas do projeto.

A aplicação foi desenvolvida utilizando Node.js, Express, PostgreSQL e Sequelize, além de possuir integração com RabbitMQ para comunicação por mensageria. O projeto também conta com uma configuração utilizando Docker, permitindo a criação de containers para facilitar a execução e padronização do ambiente da aplicação.

📌 Objetivo do Projeto:
---

O objetivo do projeto é desenvolver uma **API REST para gerenciamento de pessoas**, aplicando conceitos de desenvolvimento de back-end, criação de rotas HTTP, persistência de dados em banco de dados relacional e utilização de um ORM.

O projeto também busca aplicar boas práticas de organização de código, separando as responsabilidades entre **rotas, modelos, objetos de acesso a dados (DAO), migrations e componentes de mensageria**.

Além disso, a aplicação utiliza **Docker** para facilitar a configuração do ambiente e **RabbitMQ** para implementar comunicação assíncrona por meio de mensagens.

🛠️ Tecnologias Utilizadas:
---

* **Node.js** – Ambiente de execução JavaScript no back-end
* **Express** – Framework utilizado para criação da API REST e gerenciamento das rotas
* **PostgreSQL** – Banco de dados relacional utilizado para armazenamento das informações
* **Sequelize** – ORM utilizado para comunicação entre a aplicação e o banco de dados
* **Sequelize CLI** – Ferramenta utilizada para gerenciamento de migrations
* **RabbitMQ** – Sistema de mensageria utilizado para comunicação assíncrona
* **amqplib** – Biblioteca Node.js utilizada para comunicação com o RabbitMQ
* **Docker** – Containerização e configuração do ambiente de execução
* **Git/GitHub** – Controle de versão e gerenciamento do código-fonte

📁 Estrutura do Projeto:
---

```text
app01/
│
├── config/
│   └── config.json – Configurações de conexão e ambientes do Sequelize
│
├── daos/
│   └── PessoaDao.js – Camada responsável pelo acesso aos dados de pessoas
│
├── migrations/
│   └── 20260807212300-create-pessoa.js – Migration responsável pela criação da tabela Pessoa
│
├── models/
│   ├── index.js – Configuração dos modelos e conexão com o banco
│   └── pessoa.js – Modelo da entidade Pessoa
│
├── rotas/
│   └── pessoas-rotas.js – Rotas da API relacionadas às pessoas
│
├── sender/
│   └── rabbit-sender.js – Componente responsável pelo envio de mensagens ao RabbitMQ
│
├── .dockerignore – Arquivos e diretórios ignorados durante a criação da imagem Docker
├── .gitignore – Arquivos e diretórios ignorados pelo Git
├── Dockerfile – Configuração para criação da imagem Docker
├── index.js – Arquivo principal da aplicação
├── package.json – Dependências e scripts do projeto
├── package-lock.json – Registro das versões das dependências
└── README.md – Documentação do projeto
```

🚀 Funcionalidades:
---

* Cadastro de pessoas
* Consulta de pessoas cadastradas
* Exclusão de pessoas
* Persistência dos dados utilizando PostgreSQL
* Mapeamento das entidades utilizando Sequelize
* Gerenciamento do banco de dados utilizando migrations
* Organização da aplicação utilizando rotas e DAO
* Integração com RabbitMQ
* Envio de mensagens utilizando RabbitMQ
* Criação de ambiente utilizando Docker
* Disponibilização de uma API REST para comunicação com a aplicação
* Controle de versão utilizando Git

🔗 Principais Rotas:
---

A API disponibiliza endpoints para gerenciamento dos registros de pessoas.

### Consultar pessoas:

```http
GET /pessoas
```

Retorna a lista de pessoas cadastradas no banco de dados.

### Cadastrar pessoa:

```http
POST /pessoas
```

Utilizado para cadastrar uma nova pessoa.

### Excluir pessoa:

```http
DELETE /pessoas/:id
```

Utilizado para excluir uma pessoa específica através do seu identificador.

> As rotas podem variar de acordo com a configuração atual do arquivo `rotas/pessoas-rotas.js`.

▶️ Como Executar o Projeto:
---

### 1. Clone este repositório:

```bash
git clone https://github.com/Esdra-Fontes/app01.git
```

### 2. Acesse a pasta do projeto:

```bash
cd app01
```

### 3. Instale as dependências:

```bash
npm install
```

### 4. Configure o PostgreSQL:

Certifique-se de que o **PostgreSQL** esteja em execução e que as informações de conexão estejam configuradas corretamente no arquivo:

```text
config/config.json
```

### 5. Execute as migrations:

```bash
npx sequelize-cli db:migrate
```

Esse comando cria no banco de dados as estruturas definidas nas migrations do projeto.

### 6. Inicie a aplicação:

```bash
npm start
```

A API ficará disponível na porta configurada no arquivo `index.js`.

🐳 Execução utilizando Docker:
---

O projeto possui um `Dockerfile` que permite criar uma imagem Docker contendo a aplicação e suas dependências.

### 1. Criar a imagem Docker:

```bash
docker build -t app01 .
```

### 2. Executar o container:

```bash
docker run -p 49160:3000 --name serv1 app01
```

> O comando acima considera que a aplicação Node.js está configurada para utilizar a porta `3000` dentro do container.

Caso o PostgreSQL e o RabbitMQ também estejam sendo executados em containers, é necessário configurar a rede Docker e as respectivas conexões entre os containers.

🐇 Integração com RabbitMQ:
---

O projeto possui integração com **RabbitMQ** para permitir o envio de mensagens entre componentes da aplicação.

O arquivo:

```text
sender/rabbit-sender.js
```

é responsável pela comunicação com o servidor RabbitMQ e pelo envio das mensagens.

Essa integração permite aplicar conceitos de **mensageria e comunicação assíncrona**, possibilitando que determinadas informações sejam enviadas para processamento por outros serviços.

A interface administrativa do RabbitMQ normalmente pode ser acessada pela porta:

```text
http://localhost:15672
```

🔄 Funcionamento da Aplicação:
---

O funcionamento da aplicação ocorre de maneira organizada em diferentes camadas:

1. O cliente realiza uma requisição HTTP para a API.
2. O **Express** recebe a requisição através das rotas configuradas.
3. A rota direciona a operação para o **PessoaDao**.
4. O DAO utiliza o **Sequelize** para realizar operações no PostgreSQL.
5. O banco de dados armazena ou retorna as informações solicitadas.
6. Quando necessário, a aplicação pode utilizar o **RabbitMQ** para envio de mensagens.
7. A API retorna uma resposta HTTP ao cliente.

Esse fluxo permite demonstrar na prática conceitos importantes do desenvolvimento back-end, como **APIs REST, requisições HTTP, persistência de dados, ORM, migrations, Docker e mensageria**.

📚 Aprendizados:
---

* Desenvolvimento de APIs REST utilizando Node.js e Express
* Criação e organização de rotas HTTP
* Utilização do PostgreSQL como banco de dados
* Utilização do Sequelize como ORM
* Criação e execução de migrations
* Implementação de operações CRUD
* Organização de aplicações utilizando padrão DAO
* Comunicação entre aplicação e banco de dados
* Utilização do RabbitMQ para mensageria
* Envio de mensagens utilizando Node.js
* Criação de imagens Docker
* Execução de aplicações em containers
* Configuração de redes entre containers
* Utilização de `.dockerignore` e `.gitignore`
* Controle de versão utilizando Git
* Utilização do GitHub para gerenciamento do código-fonte

👤 Autor:
**Esdra Fontes**
