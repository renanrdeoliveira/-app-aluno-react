# App Aluno - React

Trabalho final (N3) da disciplina de Front-end. A ideia foi pegar o App Aluno que a gente desenvolveu em HTML/CSS/JS nas aulas de Fundamentos e refazer ele em React, usando os conceitos das aulas de Frameworks e Bibliotecas (componentes, hooks, rotas, Context API e consumo de API).

## O que tem no projeto

- Login, cadastro (em duas etapas), recuperar senha e nova senha
- Depois do login, dá pra navegar entre Dashboard, Disciplinas, Perfil e TutorIA sem recarregar a página
- O nome do usuário fica disponível em várias telas através do Context, sem precisar passar como prop em cada componente
- A tela de Disciplinas separa as matérias em curso das do próximo semestre
- A TutorIA busca dados reais da API do GitHub (dá pra digitar qualquer usuário e buscar), mostrando os estados de carregando, erro e dados
- Layout responsivo, funciona em desktop e mobile

## Tecnologias

- React + Vite
- React Router (react-router-dom)
- Context API
- Fetch API
- CSS

## Rodando o projeto

1- Clonar o repositório:
```
git clone https://github.com/renanrdeoliveira/-app-aluno-react.git
```

2- Entrar na pasta:
```
cd -app-aluno-react
```

3- Instalar as dependências:
```
npm install
```

4- Rodar:
```
npm run dev
```

5- Depois disso abre o link que aparece no terminal (geralmente http://localhost:5173).

## Autores

Renan da Rosa de Oliveira e Luiz Gustavo Olivo.