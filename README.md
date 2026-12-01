# Dev Movies

Catálogo de filmes e séries com dados da [TMDB](https://www.themoviedb.org/), em português.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-DB7093?style=flat-square&logo=styledcomponents&logoColor=white)

## Funcionalidades

- Destaque do filme mais popular, com trailer em janela modal (YouTube)
- Carrosséis de filmes populares, mais bem avaliados, séries e artistas populares
- Página de detalhes do filme (em desenvolvimento): já busca em paralelo, com `Promise.all`, os dados do filme, os trailers, o elenco e os títulos parecidos

## Tecnologias

React 19 · Vite · React Router · Axios · styled-components · Swiper · ESLint · Prettier

## Como rodar

```bash
npm install
npm run dev               # http://localhost:5173
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run lint` / `npm run lint:fix` | Confere / corrige o código com ESLint |
| `npm run format` | Formata com Prettier |

## Estrutura

```
src/
  containers/   páginas: Home, Detail, Movies, Series
  components/   Header, Slider, Card, Modal, Button
  services/     cliente da API TMDB e funções de busca
  layout/       layout padrão com o cabeçalho
  routes/       rotas da aplicação
```

---

Projeto desenvolvido na formação Full Stack da DevClub, por [Laércio Rodrigues](https://github.com/Laercio-Rodrigues) · [LinkedIn](https://www.linkedin.com/in/laerrciorodriguess)
