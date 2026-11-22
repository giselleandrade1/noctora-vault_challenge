# Noctora Vault 

Noctora Vault e uma plataforma fullstack premium de recomendacao e biblioteca de filmes com foco em terror, fantasia, romance teen, animacao, aventura e sagas iconicas. O projeto combina experiencia cinematografica autoral com organizacao por franquia, saga, ordem alfabetica e similaridade.

## Conceito

- Design Ultra Premium, dark luxury e visual editorial de cinema
- Biblioteca pessoal curada com identidade roxa
- Estrutura escalavel para evoluir de dezenas para ate 2000 titulos
- Navegacao por saga, franquia, letra e afinidade

## Objetivo

Entregar uma base profissional de portfolio para catalogo de filmes, com arquitetura limpa e extensivel, sem depender de APIs externas obrigatorias, utilizando JSON local estruturado e backend em Express.

## Stack

### Frontend
- HTML5
- CSS3 modular
- JavaScript puro (ES Modules)
- Fetch API
- localStorage (tema e favoritos)

### Backend
- Node.js
- Express.js
- CORS

### Persistencia
- JSON local estruturado em `backend/data`

## Estrutura de Pastas

```text
noctora-vault/
  backend/
    app.js
    server.js
    controllers/
      libraryController.js
    routes/
      libraryRoutes.js
    services/
      libraryService.js
    data/
      movies.json
      sagas.json
      franchises.json
      categories.json
  frontend/
    index.html
    catalog.html
    movie.html
    sagas.html
    favorites.html
    recommendations.html
    discover.html
    about.html
    css/
      reset.css
      variables.css
      global.css
      layout.css
      components.css
      pages.css
      themes.css
      responsive.css
    js/
      app.js
      api.js
      theme.js
      filters.js
      search.js
      favorites.js
      recommendations.js
      details.js
      alphabetical.js
      sagas.js
      carousel.js
      catalog.js
      discover.js
      favorites-page.js
      render.js
      about.js
    assets/
      images/
      posters/
      backdrops/
      icons/
  README.md
  package.json
```

## Endpoints da API

- `GET /api/movies`
- `GET /api/movies/:id`
- `GET /api/franchises`
- `GET /api/sagas`
- `GET /api/categories`
- `GET /api/recommendations`
- `GET /api/search`
- `GET /api/alphabetical`
- `GET /api/featured`
- `GET /api/trending`

### Filtros suportados
Query params em `/api/movies` e `/api/search`:
- `q`
- `franchise`
- `saga`
- `genre`
- `theme`
- `year`
- `ageRating`
- `letter`
- `page`
- `limit`

## Funcionalidades Implementadas

- Home premium com hero cinematografico
- Secoes tematicas e carrosseis editoriais
- Catalogo completo com filtros e paginacao
- Pagina de detalhes com ordem da franquia e similares
- Pagina de sagas/franquias
- Pagina de favoritos (localStorage)
- Pagina de recomendacoes por afinidade
- Pagina “Descubra algo parecido” por ID
- Busca por filme/franquia/saga/genero
- Navegacao alfabetica A-Z
- Tema claro e escuro persistente
- Layout responsivo para desktop, tablet e mobile

## Dados Iniciais

- 81 filmes reais de franquias e titulos obrigatorios
- 24 sagas/franquias
- Categorias com cores tematicas
- Campos padronizados para evolucao do catalogo

## Como Executar

1. Instale dependencias:

```bash
npm install
```

2. Rode o servidor:

```bash
npm run start
```

3. Abra no navegador:

```text
http://localhost:3000
```

## Como Expandir para 2000 Titulos

1. Padronize novos registros seguindo o schema de `movies.json`.
2. Atualize `franchises.json` e `sagas.json` por script de consolidacao.
3. Use paginacao (`page` e `limit`) para manter performance.
4. Crie indexacao por campos quentes (titulo, saga, franquia, tags).
5. Migre para SQLite/PostgreSQL quando o volume exigir escrita concorrente.

## Boas Praticas Aplicadas

- Separacao por camadas (routes/controllers/services)
- JS modular por responsabilidade
- CSS organizado por escopo
- Componentes reutilizaveis de card/render
- Tratamento de erros no backend e frontend
- Estrutura pronta para manutencao incremental

## Ideias Futuras

- Painel administrativo para curadoria
- Importador batch de catalogo
- Sistema de usuario/perfil
- Ranking por mood tags
- Comparador de filmes similares
- Lazy loading com skeletons por sessao
- Busca semantica e recomendacao assistida
