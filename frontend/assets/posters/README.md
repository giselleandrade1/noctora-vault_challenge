# Banco de pôsters

Estrutura local para organização do acervo visual do Noctora Vault.

Convenção recomendada:
- `frontend/assets/posters/<franquia>/<titulo>.jpg`
- `frontend/assets/posters/<franquia>/<titulo>.webp`
- `frontend/assets/posters/<franquia>/thumbs/<titulo>.jpg`

Campos esperados no mapeamento:
- `id`
- `titlePt`
- `franchisePt`
- `posterPath`
- `sourceUrl`
- `language`
- `status`
- `fallback`

A página de conferência usa esse padrão para escalar o acervo para mais de 2000 imagens.