# App Aluno - React

Portabilidade da aplicação App Aluno (originalmente em HTML/CSS/JS) para React, desenvolvida como Projeto Final (N3) da disciplina de Front-end.

## Tecnologias utilizadas

- React + Vite
- React Router DOM (roteamento entre telas)
- Context API (compartilhamento de dados do usuário)
- Fetch API (consumo da API pública do GitHub)
- CSS puro (responsivo para desktop e mobile)

## Funcionalidades

- Fluxo de autenticação completo: Login, Cadastro (passo 1 e 2), Recuperar senha e Nova senha
- Navegação entre telas via rotas (SPA), sem recarregar a página
- Dashboard com saudação e informações do usuário logado
- Disciplinas: lista de disciplinas renderizada a partir de uma coleção de dados
- Perfil: exibição dos dados do usuário
- TutorIA: consumo de dados de uma API externa (GitHub API), com tratamento dos estados de carregamento, erro e dados
- Formulários controlados com validação simples e exibição de mensagens de erro
- Menu de navegação com indicação visual da rota ativa

## Como instalar e executar o projeto

1. Clone o repositório:

```
git clone <URL_DO_REPOSITORIO>
```

2. Acesse a pasta do projeto:

```
cd app-aluno-react
```

3. Instale as dependências:

```
npm install
```

4. Execute o projeto em modo de desenvolvimento:

```
npm run dev
```

5. Acesse no navegador o endereço exibido no terminal (geralmente `http://localhost:5173`)

## Autores

- Renan da Rosa de Oliveira e Luiz Gustavo Olivo.