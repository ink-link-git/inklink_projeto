# InkLink 🖋️

Sistema web de gerenciamento e agendamento para **tatuadores autônomos**, que conecta clientes e tatuadores em um só lugar: cadastro, perfil, agendamentos, contato por WhatsApp e controle de estoque.

🔗 **Acesse o projeto online:** [inklink-projeto.vercel.app](https://inklink-projeto.vercel.app)

> Trabalho de Conclusão de Curso (TCC) — Turma 3º DS (Desenolvimento de sistemas)- ETEC SJC

---

## 📌 Sobre o projeto

Tatuadores autônomos costumam organizar agenda, clientes e materiais por conversas soltas e anotações. O InkLink centraliza isso em duas áreas:

- **Área do Cliente**: encontrar tatuadores, pedir agendamentos e acompanhar os pedidos.
- **Área do Tatuador**: gerenciar o perfil, os agendamentos recebidos e o estoque de materiais.

---

## ✨ Funcionalidades

### 👤 Cliente
- Cadastro com validação de dados (CPF, telefone e e-mail) e autenticação via Supabase Auth
- Tela inicial com próximo agendamento e artistas em destaque
- Meu Perfil e Configurações, com foto de perfil
- Lista de tatuadores e solicitação de agendamento
- Botão **"Contatar tatuador no WhatsApp"** com mensagem pronta (nome, data, período e pedido de orçamento), disponível uma única vez por agendamento pendente
- **Ink.feed**: feed com tatuagens dos portfólios dos tatuadores, para quem nunca se tatuou conhecer estilos

### 🎨 Tatuador
- Cadastro com foto de perfil (armazenada no Supabase Storage)
- Meu Perfil e Configurações
- Gerenciamento dos agendamentos recebidos
- **Estoque**: listagem de produtos, registro de uso e edição da quantidade

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Backend | Python, Flask |
| Banco de dados e autenticação | Supabase (PostgreSQL, Auth e Storage) |
| Frontend | HTML, CSS (custom properties) e JavaScript puro |
| Hospedagem | Vercel |
| Versionamento | Git e GitHub |

---

## 📁 Estrutura do projeto

```
inklink_projeto/
├── api/
│   └── index.py          # ponto de entrada usado pela Vercel
├── shared/
│   └── auth.py           # funções de autenticação compartilhadas
├── static/
│   ├── css/
│   │   └── style.css     # tema do projeto (fundo escuro, destaque vermelho)
│   └── js/               # scripts de cada tela
├── templates/            # páginas HTML
├── app.py                # aplicação Flask e registro das rotas
├── vercel.json           # configuração de deploy
├── requirements.txt      # dependências Python
└── .env.example          # modelo das variáveis de ambiente
```

---

## 🚀 Como rodar localmente

**Pré-requisitos:** Python 3.10+ e uma conta no [Supabase](https://supabase.com).

1. Clone o repositório:
   ```bash
   git clone https://github.com/ink-link-git/inklink_projeto.git
   cd inklink_projeto
   ```

2. Crie e ative um ambiente virtual:
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Linux/macOS
   source venv/bin/activate
   ```

3. Instale as dependências:
   ```bash
   pip install -r requirements.txt
   ```

4. Copie o `.env.example` para `.env` e preencha com as suas credenciais (veja a próxima seção).

5. Execute a aplicação:
   ```bash
   python app.py
   ```

6. Abra `http://localhost:5000` no navegador.

---

## 🔐 Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com:

```env
SUPABASE_URL=
SUPABASE_KEY=
SECRET_KEY=
```

> ⚠️ **Nunca envie o arquivo `.env` para o GitHub.** Ele deve estar listado no `.gitignore`.

---

## 🗄️ Banco de dados

1. Crie um projeto no Supabase.
2. No **SQL Editor**, execute os arquivos de migração (`.sql`) do projeto em ordem numérica (`01_...`, `02_...`, e assim por diante).
3. Em **Storage**, crie o bucket público `avatars`, usado nas fotos de perfil.
4. Em **Authentication**, ative a confirmação de e-mail.

---

## ☁️ Deploy

O projeto é publicado na **Vercel**. O arquivo `vercel.json` aponta as rotas para `api/index.py`. As variáveis de ambiente devem ser cadastradas no painel da Vercel (*Settings → Environment Variables*).

---

## 🔮 Próximos passos

- Envio automático da confirmação de agendamento por WhatsApp via API
- Verificação de e-mail por código
- Validação de CPF com dígitos verificadores

---

## 👥 Equipe

| Nome |
|---|
| Caio Paiva |
| Eduardo Aguiar |
| Juliana Rodrigues |
| Milena Guido |

---

## 📄 Licença

Projeto acadêmico desenvolvido para fins educacionais.
