const TITLE_OVERRIDES = {
    'A Criacao do Mal': 'A Criação do Mal',
    'A Ordem do Demonio': 'A Ordem do Demônio',
    'As Cronicas de Narnia: A Viagem do Peregrino da Alvorada': 'As Crônicas de Nárnia: A Viagem do Peregrino da Alvorada',
    'As Cronicas de Narnia: O Leao, a Feiticeira e o Guarda-Roupa': 'As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa',
    'As Cronicas de Narnia: Principe Caspian': 'As Crônicas de Nárnia: Príncipe Caspian',
    'Atividade Paranormal: Dimensao Fantasma': 'Atividade Paranormal: Dimensão Fantasma',
    'Atividade Paranormal: Ente Proximo': 'Atividade Paranormal: Ente Próximo',
    'Atividade Paranormal: Marcados pelo Mal': 'Atividade Paranormal: Marcados pelo Mal',
    'Branca de Neve e o Cacador': 'Branca de Neve e o Caçador',
    'Como Treinar o Seu Dragao': 'Como Treinar o Seu Dragão',
    'Como Treinar o Seu Dragao 2': 'Como Treinar o Seu Dragão 2',
    'Como Treinar o Seu Dragao 3': 'Como Treinar o Seu Dragão 3',
    'Harry Potter e a Camara Secreta': 'Harry Potter e a Câmara Secreta',
    'Harry Potter e a Ordem da Fenix': 'Harry Potter e a Ordem da Fênix',
    'Harry Potter e a Pedra Filosofal': 'Harry Potter e a Pedra Filosofal',
    'Harry Potter e as Reliquias da Morte - Parte 1': 'Harry Potter e as Relíquias da Morte - Parte 1',
    'Harry Potter e as Reliquias da Morte - Parte 2': 'Harry Potter e as Relíquias da Morte - Parte 2',
    'Harry Potter e o Calice de Fogo': 'Harry Potter e o Cálice de Fogo',
    'Harry Potter e o Enigma do Principe': 'Harry Potter e o Enigma do Príncipe',
    'Harry Potter e o Prisioneiro de Azkaban': 'Harry Potter e o Prisioneiro de Azkaban',
    'Homem-Aranha: Atraves do Aranhaverso': 'Homem-Aranha: Através do Aranhaverso',
    'Hotel Transilvania 3: Ferias Monstruosas': 'Hotel Transilvânia 3: Férias Monstruosas',
    'Hotel Transilvania: Transformonstrao': 'Hotel Transilvânia: Transformonstrão',
    'Invocacao do Mal': 'Invocação do Mal',
    'Invocacao do Mal 2': 'Invocação do Mal 2',
    'Invocacao do Mal 3: A Ordem do Demonio': 'Invocação do Mal 3: A Ordem do Demônio',
    'Lua Nova': 'Lua Nova',
    'Malevola': 'Malévola',
    'Malevola: Dona do Mal': 'Malévola: Dona do Mal',
    'O Cacador e a Rainha do Gelo': 'O Caçador e a Rainha do Gelo',
    'Panico': 'Pânico',
    'Panico 2': 'Pânico 2',
    'Panico 3': 'Pânico 3',
    'Panico 4': 'Pânico 4',
    'Panico VI': 'Pânico VI',
    'Programa de Protecao para Princesas': 'Programa de Proteção para Princesas',
    'Todo Mundo em Panico': 'Todo Mundo em Pânico',
    'Todo Mundo em Panico 2': 'Todo Mundo em Pânico 2',
    'Todo Mundo em Panico 3': 'Todo Mundo em Pânico 3',
    'Todo Mundo em Panico 4': 'Todo Mundo em Pânico 4',
    'Todo Mundo em Panico 5': 'Todo Mundo em Pânico 5',
    Crepusculo: 'Crepúsculo',
    Eclipse: 'Eclipse',
    'A Saga Crepusculo': 'A Saga Crepúsculo'
};

const FRANCHISE_OVERRIDES = {
    'A Saga Crepusculo': 'A Saga Crepúsculo',
    'As Cronicas de Narnia': 'As Crônicas de Nárnia',
    'Como Treinar o Seu Dragao': 'Como Treinar o Seu Dragão',
    'Invocacao do Mal': 'Invocação do Mal',
    'Malevola': 'Malévola',
    'Panico': 'Pânico',
    'Programa de Protecao para Princesas': 'Programa de Proteção para Princesas',
    'Hotel Transilvania': 'Hotel Transilvânia',
    'Todo Mundo em Panico': 'Todo Mundo em Pânico'
};

const THEME_LABELS = {
    'terror-sobrenatural': 'Terror sobrenatural',
    'terror-psicologico': 'Terror psicológico',
    'horror-classico': 'Horror clássico',
    'horror-teen': 'Horror teen',
    fantasia: 'Fantasia',
    romance: 'Romance',
    aventura: 'Aventura',
    animacao: 'Animação',
    familia: 'Família',
    suspense: 'Suspense',
    comedia: 'Comédia'
};

const GENERIC_COPY_RE = /(integra a colecao|faz parte da curadoria premium|dados publicos consolidados|biblioteca pessoal premium|plataforma com dados publicos consolidados)/i;

function normalizePortugueseText(value) {
    return String(value || '')
        .replace(/Criacao/g, 'Criação')
        .replace(/Cronicas/g, 'Crônicas')
        .replace(/Leao/g, 'Leão')
        .replace(/Camara/g, 'Câmara')
        .replace(/Fenix/g, 'Fênix')
        .replace(/Reliquias/g, 'Relíquias')
        .replace(/Calice/g, 'Cálice')
        .replace(/Dimensao/g, 'Dimensão')
        .replace(/Proximo/g, 'Próximo')
        .replace(/Ferias/g, 'Férias')
        .replace(/Atrav(es|és)/g, 'Através')
        .replace(/Invocacao/g, 'Invocação')
        .replace(/Panico/g, 'Pânico')
        .replace(/Dragono/g, 'Dragão')
        .replace(/Dragao/g, 'Dragão')
        .replace(/Protecao/g, 'Proteção')
        .replace(/Cacador/g, 'Caçador')
        .replace(/Cinderela/g, 'Cinderela')
        .replace(/Malefica/g, 'Maléfica')
        .replace(/Malevola/g, 'Malévola')
        .replace(/Narnia/g, 'Nárnia')
        .replace(/Crepusculo/g, 'Crepúsculo')
        .replace(/Transilvania/g, 'Transilvânia')
        .replace(/Portolio/g, 'Portfólio');
}

export function displayTitle(movie) {
    const raw = typeof movie === 'string' ? movie : movie?.title || '';
    return TITLE_OVERRIDES[raw] || normalizePortugueseText(raw);
}

export function displayFranchise(franchise) {
    return FRANCHISE_OVERRIDES[franchise] || normalizePortugueseText(franchise);
}

export function displayTheme(theme) {
    const raw = String(theme || '');
    return THEME_LABELS[raw] || normalizePortugueseText(raw.replace(/-/g, ' '));
}

function joinGenres(movie) {
    const genres = Array.isArray(movie?.genres) ? movie.genres : [];
    return genres
        .map((genre) => displayTheme(String(genre || '').toLowerCase()) || normalizePortugueseText(genre))
        .filter(Boolean)
        .join(' e ');
}

function buildMovieLead(movie) {
    const title = displayTitle(movie);
    const franchise = displayFranchise(movie?.franchise || movie?.saga || '');
    const genres = joinGenres(movie);
    const year = movie?.releaseYear ? `Lançado em ${movie.releaseYear}, ` : '';
    const runtime = movie?.runtime ? `${movie.runtime} min` : 'duração característica da obra';
    const genrePhrase = genres ? `une ${genres}` : 'combina atmosfera e identidade visual';
    return `${year}${title} amplia o universo de ${franchise} com ${genrePhrase}, em uma experiência de ${runtime}.`;
}

export function polishSynopsis(movie) {
    const synopsis = String(movie?.synopsis || '').trim();
    if (!synopsis || GENERIC_COPY_RE.test(synopsis)) {
        return buildMovieLead(movie);
    }
    return normalizePortugueseText(synopsis);
}

export function polishDescription(movie) {
    const description = String(movie?.fullDescription || '').trim();
    if (!description || GENERIC_COPY_RE.test(description)) {
        const title = displayTitle(movie);
        const franchise = displayFranchise(movie?.franchise || movie?.saga || '');
        const year = movie?.releaseYear ? `${movie.releaseYear}` : 'o período de lançamento';
        const runtime = movie?.runtime ? `${movie.runtime} minutos` : 'tempo de tela sob medida';
        const genres = joinGenres(movie);
        const genrePhrase = genres ? `Mistura ${genres}` : 'Constrói uma atmosfera própria';
        return `${title} se destaca em ${franchise} com uma leitura mais cinematográfica e refinada. ${genrePhrase}. A produção, lançada em ${year}, entrega ${runtime} com foco em atmosfera, ritmo e identidade visual.`;
    }
    return normalizePortugueseText(description);
}

export function slugifyText(value) {
    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .toLowerCase();
}
