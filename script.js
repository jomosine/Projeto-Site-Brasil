// Dados das 5 Regiões do Brasil
const REGIOES = {
    norte: {
        nome: 'Região Norte',
        estados: 'AC, AM, AP, PA, RO, RR, TO',
        descricao: 'A maior região em extensão territorial do Brasil, berço da Floresta Amazônica e da maior bacia hidrográfica do planeta.',
        bioma: 'Amazônia',
        clima: 'Equatorial quente e úmido',
        cultura: 'Festival de Parintins, Círio de Nazaré, Carimbó',
        culinaria: 'Tacacá, Pato no Tucupi, Açaí com peixe'
    },
    nordeste: {
        nome: 'Região Nordeste',
        estados: 'AL, BA, CE, MA, PB, PE, PI, RN, SE',
        descricao: 'Conhecida pelas praias paradisíacas, pelo sertão resistente, pela história colonial e por manifestações culturais vibrantes.',
        bioma: 'Caatinga e Mata Atlântica',
        clima: 'Tropical e Semiárido',
        cultura: 'São João, Frevo, Maracatu, Capoeira',
        culinaria: 'Acarajé, Baião de Dois, Moqueca, Cuscuz'
    },
    'centro-oeste': {
        nome: 'Região Centro-Oeste',
        estados: 'GO, MT, MS e Distrito Federal',
        descricao: 'Coração geográfico do país, potência do agronegócio brasileiro e lar do Pantanal, a maior planície alagável do mundo.',
        bioma: 'Cerrado e Pantanal',
        clima: 'Tropical com estação seca e chuvosa',
        cultura: 'Cavalhadas, Música Sertaneja, Arquitetura de Brasília',
        culinaria: 'Arroz com Pequi, Galinhada, Pacu assado'
    },
    sudeste: {
        nome: 'Região Sudeste',
        estados: 'ES, MG, RJ, SP',
        descricao: 'Principal polo econômico, industrial e financeiro do Brasil, combinando metrópoles globais, montanhas históricas e litoral.',
        bioma: 'Mata Atlântica e Cerrado',
        clima: 'Tropical de altitude e Litorâneo',
        cultura: 'Carnaval, Samba, Bossa Nova, Arte Barroca',
        culinaria: 'Feijoada, Pão de Queijo, Virado à Paulista, Moqueca Capixaba'
    },
    sul: {
        nome: 'Região Sul',
        estados: 'PR, RS, SC',
        descricao: 'Região marcada pelas quatro estações bem definidas, influência de imigrantes europeus, serras e as Cataratas do Iguaçu.',
        bioma: 'Pampa e Mata de Araucárias',
        clima: 'Subtropical',
        cultura: 'Tradição Gaúcha, Oktoberfest, Fandango',
        culinaria: 'Churrasco, Chimarrão, Barreado, Polenta'
    }
};

// Banco expandido de 10 perguntas do Quiz
const PERGUNTAS_QUIZ = [
    {
        pergunta: 'Quantos biomas principais existem no Brasil?',
        opcoes: ['4 biomas', '6 biomas', '8 biomas', '3 biomas'],
        correta: 1,
        explicacao: 'O Brasil possui 6 biomas: Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal.'
    },
    {
        pergunta: 'Qual é a maior região do Brasil em área territorial?',
        opcoes: ['Nordeste', 'Centro-Oeste', 'Norte', 'Sudeste'],
        correta: 2,
        explicacao: 'A Região Norte ocupa cerca de 45% do território brasileiro, abrigando a Floresta Amazônica.'
    },
    {
        pergunta: 'Em qual região ficam as famosas Cataratas do Iguaçu?',
        opcoes: ['Região Sul', 'Região Sudeste', 'Região Centro-Oeste', 'Região Norte'],
        correta: 0,
        explicacao: 'As Cataratas do Iguaçu ficam em Foz do Iguaçu, no Paraná (Região Sul).'
    },
    {
        pergunta: 'Qual prato típico amazônico leva tucupi, jambu e camarão seco?',
        opcoes: ['Acarajé', 'Barreado', 'Tacacá', 'Baião de Dois'],
        correta: 2,
        explicacao: 'O Tacacá é um caldo tradicional da culinária do Norte do Brasil.'
    },
    {
        pergunta: 'Qual é a posição do Brasil entre os maiores países do mundo em área?',
        opcoes: ['3º maior', '5º maior', '7º maior', '2º maior'],
        correta: 1,
        explicacao: 'Com cerca de 8,5 milhões de km², o Brasil é o 5º maior país do mundo.'
    },
    {
        pergunta: 'Qual bioma brasileiro é considerado a maior planície alagável do planeta?',
        opcoes: ['Cerrado', 'Caatinga', 'Pantanal', 'Pampa'],
        correta: 2,
        explicacao: 'O Pantanal, localizado no Centro-Oeste, é a maior área úmida continental do mundo.'
    },
    {
        pergunta: 'Qual cidade foi a primeira capital do Brasil?',
        opcoes: ['Rio de Janeiro', 'Salvador', 'Brasília', 'São Paulo'],
        correta: 1,
        explicacao: 'Salvador, na Bahia, foi a primeira capital do Brasil (de 1549 a 1763).'
    },
    {
        pergunta: 'Qual fruto típico do Cerrado é estrela de um prato tradicional de Goiás?',
        opcoes: ['Açaí', 'Cupuaçu', 'Pequi', 'Guaraná'],
        correta: 2,
        explicacao: 'O arroz com pequi é um dos maiores símbolos da culinária do Centro-Oeste.'
    },
    {
        pergunta: 'Qual ritmo musical nasceu em Pernambuco e é Patrimônio Cultural Imaterial da Humanidade?',
        opcoes: ['Frevo', 'Bossa Nova', 'Choro', 'Carimbó'],
        correta: 0,
        explicacao: 'O Frevo pernambucano recebeu o título da UNESCO em 2012.'
    },
    {
        pergunta: 'Quantos estados compõem o Brasil (além do Distrito Federal)?',
        opcoes: ['24 estados', '25 estados', '26 estados', '27 estados'],
        correta: 2,
        explicacao: 'O Brasil tem 26 estados mais o Distrito Federal, totalizando 27 unidades federativas.'
    }
];

const STORAGE_TEMA = 'brasil_tema';
const STORAGE_RECORDE = 'brasil_quiz_recorde';

let selecionarFiltroCulinariaGlobal = null;

document.addEventListener('DOMContentLoaded', () => {
    iniciarTopografiaHero();
    iniciarTema();
    iniciarMenuMobile();
    iniciarProgressoEScrollspy();
    iniciarBotaoTopo();
    iniciarScrollReveal();
    iniciarContadores();
    iniciarGaleria();
    iniciarRegioes();
    iniciarCulinaria();
    iniciarQuiz();
});

function iniciarTopografiaHero() {
    const container = document.getElementById('heroTopography');
    if (!container || typeof window.createTopography !== 'function') return;

    window.createTopography(container, {
        color: '#1ed760',
        majorColor: '#ffdf00',
        lineCount: 22,
        lineWidth: 1.25,
        majorLines: true,
        elevation: 1.05,
        foreground: 0.2,
        scale: 1,
        detail: 0.35,
        tilt: 32,
        speed: 0.22,
        direction: 'forward',
        morph: 0.18,
        glow: 0.62,
        depthOfField: 0.4,
        fog: 0.36,
        brightness: 1.05,
        opacity: 0.92,
        mouseInteraction: true,
        hoverEffect: 'lift',
        mouseRadius: 1,
        mouseStrength: 0.6,
        trail: 0.3,
        parallax: 0.45,
        clickEffect: 'pulse',
        markers: 'none',
        glitch: 0,
        intro: true,
        lightMode: false
    });
}

function normalizarTexto(texto) {
    return String(texto || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function prefereMenosAnimacao() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function criarFallbackImagemSVG(titulo) {
    const seguro = String(titulo || 'Brasil').replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#033318"/>
                <stop offset="55%" stop-color="#006b2b"/>
                <stop offset="100%" stop-color="#002776"/>
            </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <polygon points="400,105 565,215 400,325 235,215" fill="#ffdf00" opacity="0.22"/>
        <text x="400" y="235" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-size="30" font-weight="700">${seguro}</text>
        <text x="400" y="275" text-anchor="middle" fill="#ffdf00" font-family="Inter, sans-serif" font-size="16">Imagem indisponível offline</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* 1. Modo Escuro / Claro */
function iniciarTema() {
    const btn = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!btn) return;

    const icone = btn.querySelector('.theme_icone');

    const aplicarTema = (tema) => {
        const escuro = tema === 'dark';
        if (escuro) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        if (icone) icone.textContent = escuro ? '☀️' : '🌙';
        btn.setAttribute('aria-pressed', String(escuro));
        btn.setAttribute('aria-label', escuro ? 'Ativar modo claro' : 'Ativar modo escuro');
        if (metaTheme) metaTheme.setAttribute('content', escuro ? '#0f172a' : '#009c3b');
    };

    const temaInicial = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    aplicarTema(temaInicial);

    btn.addEventListener('click', () => {
        const atualEscuro = document.documentElement.getAttribute('data-theme') === 'dark';
        const proximo = atualEscuro ? 'light' : 'dark';
        aplicarTema(proximo);
        try {
            localStorage.setItem(STORAGE_TEMA, proximo);
        } catch (_) {}
    });
}

/* 2. Menu Mobile (animação X, fechar ao clicar fora e Esc) */
function iniciarMenuMobile() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('navMenu');
    if (!toggle || !nav) return;

    const fecharMenu = () => {
        if (!nav.classList.contains('aberto')) return;
        nav.classList.remove('aberto');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu de navegação');
    };

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const aberto = nav.classList.toggle('aberto');
        toggle.setAttribute('aria-expanded', String(aberto));
        toggle.setAttribute('aria-label', aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', fecharMenu);
    });

    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) {
            fecharMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fecharMenu();
    });
}

/* 3. Barra de progresso de leitura + Scrollspy no menu */
function iniciarProgressoEScrollspy() {
    const barra = document.getElementById('barraLeitura');
    const links = Array.from(document.querySelectorAll('.cabecalho_lista a[data-section]'));
    const secoes = links
        .map((link) => document.getElementById(link.dataset.section))
        .filter(Boolean);

    const atualizar = () => {
        if (barra) {
            const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
            const progresso = scrollMax > 0 ? Math.min(Math.max((window.scrollY / scrollMax) * 100, 0), 100) : 0;
            barra.style.width = `${progresso}%`;
        }

        if (!secoes.length) return;
        const linhaReferencia = window.scrollY + 140;
        let secaoAtual = secoes[0].id;

        secoes.forEach((secao) => {
            if (secao.offsetTop <= linhaReferencia) {
                secaoAtual = secao.id;
            }
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
            secaoAtual = secoes[secoes.length - 1].id;
        }

        links.forEach((link) => {
            const ativo = link.dataset.section === secaoAtual;
            link.classList.toggle('ativo', ativo);
            if (ativo) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    window.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar, { passive: true });
    atualizar();
}

/* 4. Botão Voltar ao Topo */
function iniciarBotaoTopo() {
    const btnTopo = document.getElementById('btnTopo');
    if (!btnTopo) return;

    window.addEventListener(
        'scroll',
        () => {
            btnTopo.classList.toggle('visivel', window.scrollY > 400);
        },
        { passive: true }
    );

    btnTopo.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: prefereMenosAnimacao() ? 'auto' : 'smooth'
        });
    });
}

/* 5. Scroll Reveal */
function iniciarScrollReveal() {
    const elementos = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || prefereMenosAnimacao()) {
        elementos.forEach((el) => el.classList.add('visivel'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visivel');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    elementos.forEach((el) => observer.observe(el));
}

/* 6. Contadores com fallback e respeito a prefers-reduced-motion */
function iniciarContadores() {
    const valores = document.querySelectorAll('.numero_valor');
    if (!valores.length) return;

    const definirFinal = (el) => {
        const alvo = Number(el.dataset.target || 0);
        const sufixo = el.dataset.suffix || '';
        el.textContent = alvo.toLocaleString('pt-BR') + sufixo;
    };

    if (!('IntersectionObserver' in window) || prefereMenosAnimacao()) {
        valores.forEach(definirFinal);
        return;
    }

    const animar = (el) => {
        const alvo = Number(el.dataset.target || 0);
        const sufixo = el.dataset.suffix || '';
        const duracao = 1100;
        const inicio = performance.now();

        const atualizar = (agora) => {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            const suavizado = 1 - Math.pow(1 - progresso, 3);
            const valorAtual = Math.floor(suavizado * alvo);
            el.textContent = valorAtual.toLocaleString('pt-BR') + sufixo;
            if (progresso < 1) {
                requestAnimationFrame(atualizar);
            } else {
                definirFinal(el);
            }
        };
        requestAnimationFrame(atualizar);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animar(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.35 }
    );

    valores.forEach((el) => {
        el.textContent = '0' + (el.dataset.suffix || '');
        observer.observe(el);
    });
}

/* 7. Galeria com filtro acessível, fallback de imagem e Lightbox completo */
function iniciarGaleria() {
    const botoes = document.querySelectorAll('#fotos .filtro_btn');
    const cards = Array.from(document.querySelectorAll('.foto_card'));
    const status = document.getElementById('galeriaStatus');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTag = document.getElementById('lightboxTag');
    const lightboxContador = document.getElementById('lightboxContador');
    const lightboxTitulo = document.getElementById('lightboxTitulo');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const btnFechar = document.getElementById('lightboxFechar');
    const btnPrev = document.getElementById('lightboxPrev');
    const btnNext = document.getElementById('lightboxNext');

    if (!cards.length || !lightbox) return;

    let indiceAtual = 0;
    let ultimoElementoFocado = null;

    // Fallback elegante caso alguma imagem externa falhe offline/por bloqueio
    cards.forEach((card) => {
        const img = card.querySelector('img');
        const titulo = card.querySelector('figcaption strong')?.textContent || 'Brasil';
        if (!img) return;

        const aplicarFallback = () => {
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = 'true';
            img.src = criarFallbackImagemSVG(titulo);
        };

        img.addEventListener('error', aplicarFallback);
        if (img.complete && img.naturalWidth === 0) {
            aplicarFallback();
        }
    });

    const visiveis = () => cards.filter((c) => !c.classList.contains('oculto'));

    botoes.forEach((btn) => {
        btn.addEventListener('click', () => {
            botoes.forEach((b) => {
                b.classList.remove('ativo');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('ativo');
            btn.setAttribute('aria-pressed', 'true');

            const filtro = btn.dataset.filter;
            let totalVisiveis = 0;

            cards.forEach((card) => {
                const mostrar = filtro === 'todas' || card.dataset.category === filtro;
                card.classList.toggle('oculto', !mostrar);
                if (mostrar) totalVisiveis++;
            });

            if (status) {
                status.textContent = `Exibindo ${totalVisiveis} ${totalVisiveis === 1 ? 'foto' : 'fotos'} na categoria ${btn.textContent}.`;
            }
        });
    });

    const atualizarNavegacaoLightbox = (lista) => {
        const mostrarSetas = lista.length > 1;
        btnPrev?.classList.toggle('oculto', !mostrarSetas);
        btnNext?.classList.toggle('oculto', !mostrarSetas);
        if (lightboxContador) {
            lightboxContador.textContent = `${indiceAtual + 1} / ${lista.length}`;
        }
    };

    const preencherLightbox = (card) => {
        const lista = visiveis();
        const img = card.querySelector('img');
        const tag = card.querySelector('.foto_tag');
        const titulo = card.querySelector('figcaption strong');
        const desc = card.querySelector('figcaption span:last-child');

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTag.textContent = tag ? tag.textContent : '';
        lightboxTitulo.textContent = titulo ? titulo.textContent : '';
        lightboxDesc.textContent = desc ? desc.textContent : '';
        atualizarNavegacaoLightbox(lista);
    };

    const abrirLightbox = (card) => {
        const lista = visiveis();
        indiceAtual = lista.indexOf(card);
        if (indiceAtual < 0) return;

        ultimoElementoFocado = document.activeElement;
        preencherLightbox(card);
        lightbox.classList.add('aberto');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal_aberto');
        btnFechar?.focus();
    };

    const fecharLightbox = () => {
        if (!lightbox.classList.contains('aberto')) return;
        lightbox.classList.remove('aberto');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal_aberto');
        if (ultimoElementoFocado && typeof ultimoElementoFocado.focus === 'function') {
            ultimoElementoFocado.focus();
        }
    };

    const navegar = (direcao) => {
        const lista = visiveis();
        if (lista.length <= 1) return;
        indiceAtual = (indiceAtual + direcao + lista.length) % lista.length;
        preencherLightbox(lista[indiceAtual]);
    };

    cards.forEach((card) => {
        card.addEventListener('click', () => abrirLightbox(card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                abrirLightbox(card);
            }
        });
    });

    btnFechar?.addEventListener('click', fecharLightbox);
    btnPrev?.addEventListener('click', () => navegar(-1));
    btnNext?.addEventListener('click', () => navegar(1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) fecharLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('aberto')) return;

        if (e.key === 'Escape') {
            fecharLightbox();
        } else if (e.key === 'ArrowLeft') {
            navegar(-1);
        } else if (e.key === 'ArrowRight') {
            navegar(1);
        } else if (e.key === 'Tab') {
            const focaveis = [btnFechar, btnPrev, btnNext].filter(
                (el) => el && !el.classList.contains('oculto')
            );
            if (!focaveis.length) return;
            const primeiro = focaveis[0];
            const ultimo = focaveis[focaveis.length - 1];

            if (e.shiftKey && document.activeElement === primeiro) {
                e.preventDefault();
                ultimo.focus();
            } else if (!e.shiftKey && document.activeElement === ultimo) {
                e.preventDefault();
                primeiro.focus();
            }
        }
    });
}

/* 8. Regiões Interativas + Mapa SVG sincronizado */
function iniciarRegioes() {
    const tabs = Array.from(document.querySelectorAll('.regiao_tab'));
    const regioesMapa = Array.from(document.querySelectorAll('.mapa_regiao'));
    const labelsMapa = Array.from(document.querySelectorAll('.mapa_labels text'));
    const painel = document.getElementById('regiaoPainel');
    if (!tabs.length || !painel) return;

    const selecionarRegiao = (chave, moverFocoTab = false) => {
        const dados = REGIOES[chave];
        if (!dados) return;

        tabs.forEach((tab) => {
            const ativa = tab.dataset.region === chave;
            tab.classList.toggle('ativo', ativa);
            tab.setAttribute('aria-selected', String(ativa));
            tab.tabIndex = ativa ? 0 : -1;
            if (ativa && moverFocoTab) tab.focus();
        });

        regioesMapa.forEach((path) => {
            const ativa = path.dataset.region === chave;
            path.classList.toggle('ativo', ativa);
            path.setAttribute('aria-pressed', String(ativa));
        });

        labelsMapa.forEach((label) => {
            label.classList.toggle('ativo', label.dataset.label === chave);
        });

        painel.setAttribute('aria-labelledby', `tab-${chave}`);
        painel.innerHTML = `
            <div class="regiao_header">
                <h3>${dados.nome}</h3>
                <span class="regiao_estados">${dados.estados}</span>
            </div>
            <p class="regiao_desc">${dados.descricao}</p>
            <div class="regiao_detalhes">
                <div class="regiao_item">
                    <span>Bioma Principal</span>
                    <strong>${dados.bioma}</strong>
                </div>
                <div class="regiao_item">
                    <span>Clima</span>
                    <strong>${dados.clima}</strong>
                </div>
                <div class="regiao_item">
                    <span>Cultura &amp; Festas</span>
                    <strong>${dados.cultura}</strong>
                </div>
                <div class="regiao_item">
                    <span>Gastronomia</span>
                    <strong>${dados.culinaria}</strong>
                </div>
            </div>
            <div class="regiao_rodape_acao">
                <button type="button" class="regiao_link_culinaria" data-ir-culinaria="${chave}">
                    Ver sabores desta região →
                </button>
            </div>
        `;

        const btnCulinaria = painel.querySelector('[data-ir-culinaria]');
        btnCulinaria?.addEventListener('click', () => {
            if (typeof selecionarFiltroCulinariaGlobal === 'function') {
                selecionarFiltroCulinariaGlobal(chave);
            }
            document.getElementById('culinaria')?.scrollIntoView({
                behavior: prefereMenosAnimacao() ? 'auto' : 'smooth'
            });
        });
    };

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selecionarRegiao(tab.dataset.region));
        tab.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                const prox = tabs[(index + 1) % tabs.length];
                selecionarRegiao(prox.dataset.region, true);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                const ant = tabs[(index - 1 + tabs.length) % tabs.length];
                selecionarRegiao(ant.dataset.region, true);
            } else if (e.key === 'Home') {
                e.preventDefault();
                selecionarRegiao(tabs[0].dataset.region, true);
            } else if (e.key === 'End') {
                e.preventDefault();
                selecionarRegiao(tabs[tabs.length - 1].dataset.region, true);
            }
        });
    });

    regioesMapa.forEach((path) => {
        path.addEventListener('click', () => selecionarRegiao(path.dataset.region));
        path.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selecionarRegiao(path.dataset.region);
            }
        });
    });

    selecionarRegiao('norte');
}

/* 9. Filtro por região + busca na Culinária */
function iniciarCulinaria() {
    const botoes = Array.from(document.querySelectorAll('.culinaria_filtro_btn'));
    const cards = Array.from(document.querySelectorAll('.culinaria_card'));
    const buscaInput = document.getElementById('culinariaBusca');
    const vazio = document.getElementById('culinariaVazio');
    const status = document.getElementById('culinariaStatus');

    if (!botoes.length || !cards.length) return;

    let regiaoAtual = 'todas';

    const aplicarFiltros = () => {
        const termo = normalizarTexto(buscaInput?.value.trim() || '');
        let total = 0;

        cards.forEach((card) => {
            const regiaoCard = card.dataset.region;
            const combinaRegiao = regiaoAtual === 'todas' || regiaoCard === regiaoAtual;
            const textoCard = normalizarTexto(card.textContent);
            const combinaBusca = !termo || textoCard.includes(termo);
            const mostrar = combinaRegiao && combinaBusca;

            card.classList.toggle('oculto', !mostrar);
            if (mostrar) total++;
        });

        vazio?.classList.toggle('oculto', total > 0);
        if (status) {
            status.textContent =
                total > 0
                    ? `Exibindo ${total} ${total === 1 ? 'item' : 'itens'} de cultura e culinária.`
                    : 'Nenhum prato ou tradição encontrado.';
        }
    };

    const selecionarRegiaoCulinaria = (regiao) => {
        regiaoAtual = regiao;
        botoes.forEach((btn) => {
            const ativo = btn.dataset.culinariaFilter === regiao;
            btn.classList.toggle('ativo', ativo);
            btn.setAttribute('aria-pressed', String(ativo));
        });
        if (buscaInput && buscaInput.value) buscaInput.value = '';
        aplicarFiltros();
    };

    selecionarFiltroCulinariaGlobal = selecionarRegiaoCulinaria;

    botoes.forEach((btn) => {
        btn.addEventListener('click', () => {
            regiaoAtual = btn.dataset.culinariaFilter;
            botoes.forEach((b) => {
                const ativo = b === btn;
                b.classList.toggle('ativo', ativo);
                b.setAttribute('aria-pressed', String(ativo));
            });
            aplicarFiltros();
        });
    });

    buscaInput?.addEventListener('input', aplicarFiltros);
}

/* 10. Quiz Evoluído (10 perguntas, placar em tempo real, recorde salvo e resumo final) */
function iniciarQuiz() {
    const box = document.getElementById('quizBox');
    if (!box) return;

    const IMAGENS_STACK = [
        { src: 'https://www.greenpeace.org/static/planet4-brasil-stateless/2024/05/6b9d1310-jaguar-panthera-onca-1024x681.jpg', alt: 'Onça-pintada' },
        { src: './assets/agronegocio.jpg', alt: 'Agronegócio Brasileiro' },
        { src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/1d/92/71/praia-do-futuro.jpg?w=700&h=400&s=1', alt: 'Praia do Futuro' },
        { src: './assets/cataratas.jpg', alt: 'Cataratas do Iguaçu' },
        { src: './assets/rio.jpg', alt: 'Rio de Janeiro' },
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pelourinho,_Salvador.jpg?width=800', alt: 'Pelourinho, Salvador' }
    ];

    let indice = 0;
    let pontuacao = 0;
    let respondida = false;
    let respostas = [];

    const lerRecorde = () => {
        try {
            const salvo = Number(localStorage.getItem(STORAGE_RECORDE) || 0);
            return Number.isFinite(salvo) && salvo >= 0 ? salvo : 0;
        } catch (_) {
            return 0;
        }
    };

    const salvarRecorde = (valor) => {
        try {
            localStorage.setItem(STORAGE_RECORDE, String(valor));
        } catch (_) {}
    };

    const renderizarCircleStack = (idx) => {
        const items = [0, 1, 2].map((offset) => {
            const img = IMAGENS_STACK[(idx + offset) % IMAGENS_STACK.length];
            return `
                <div class="circle_stack_item pos-${offset}">
                    <img src="${img.src}" alt="${img.alt}">
                </div>
            `;
        }).join('');

        return `
            <div class="circle_stack" aria-hidden="true">
                ${items}
                <span class="circle_stack_badge">${idx + 1}/${PERGUNTAS_QUIZ.length}</span>
            </div>
        `;
    };

    const renderizarPergunta = (animarEntrada = false) => {
        if (indice >= PERGUNTAS_QUIZ.length) {
            renderizarResultado(animarEntrada);
            return;
        }

        respondida = false;
        const atual = PERGUNTAS_QUIZ[indice];
        const recorde = lerRecorde();
        const porcentagemInicial = (indice / PERGUNTAS_QUIZ.length) * 100;

        box.innerHTML = `
            <div class="quiz_topo_stack">
                <div class="quiz_topo_info">
                    <div class="quiz_progresso">
                        <span>Pergunta ${indice + 1} de ${PERGUNTAS_QUIZ.length}</span>
                        <div class="quiz_badges">
                            <span id="quizPontos">Pontos: ${pontuacao}</span>
                            <span class="quiz_recorde_badge">Recorde: ${recorde}/${PERGUNTAS_QUIZ.length}</span>
                        </div>
                    </div>
                    <div class="quiz_barra" aria-hidden="true">
                        <div class="quiz_barra_fill" id="quizBarraFill" style="width: ${porcentagemInicial}%"></div>
                    </div>
                </div>
                ${renderizarCircleStack(indice)}
            </div>
            <div class="quiz_stage ${animarEntrada ? 'entrando' : ''}" id="quizStage">
                <h3 class="quiz_pergunta">${atual.pergunta}</h3>
                <div class="quiz_opcoes">
                    ${atual.opcoes
                        .map(
                            (opcao, i) =>
                                `<button type="button" class="quiz_opcao" data-index="${i}">${opcao}</button>`
                        )
                        .join('')}
                </div>
                <div id="quizFeedbackArea" aria-live="polite"></div>
            </div>
        `;

        box.querySelectorAll('.quiz_opcao').forEach((btn) => {
            btn.addEventListener('click', () => selecionarResposta(Number(btn.dataset.index)));
        });
    };

    const avancarComCircleStack = () => {
        const stage = document.getElementById('quizStage');
        const stackItems = box.querySelectorAll('.circle_stack_item');
        const reduzMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!stage || reduzMovimento) {
            indice++;
            renderizarPergunta(false);
            return;
        }

        // Cicla os círculos da pilha inclinada e anima a saída da pergunta
        if (stackItems.length >= 3) {
            stackItems[0].classList.remove('pos-0');
            stackItems[0].classList.add('pos-saindo');
            stackItems[1].classList.remove('pos-1');
            stackItems[1].classList.add('pos-0');
            stackItems[2].classList.remove('pos-2');
            stackItems[2].classList.add('pos-1');
        }
        stage.classList.add('saindo');

        window.setTimeout(() => {
            indice++;
            renderizarPergunta(true);
        }, 330);
    };

    const selecionarResposta = (escolha) => {
        if (respondida) return;
        respondida = true;

        const atual = PERGUNTAS_QUIZ[indice];
        const botoes = box.querySelectorAll('.quiz_opcao');
        const acertou = escolha === atual.correta;
        if (acertou) pontuacao++;

        respostas.push({
            pergunta: atual.pergunta,
            escolhaTexto: atual.opcoes[escolha],
            corretaTexto: atual.opcoes[atual.correta],
            acertou,
            explicacao: atual.explicacao
        });

        // Atualiza placar e barra imediatamente
        const pontosEl = document.getElementById('quizPontos');
        if (pontosEl) pontosEl.textContent = `Pontos: ${pontuacao}`;

        const barraEl = document.getElementById('quizBarraFill');
        if (barraEl) {
            const porcentagem = ((indice + 1) / PERGUNTAS_QUIZ.length) * 100;
            barraEl.style.width = `${porcentagem}%`;
        }

        botoes.forEach((btn, i) => {
            btn.disabled = true;
            if (i === atual.correta) btn.classList.add('correta');
            if (i === escolha && !acertou) btn.classList.add('errada');
        });

        const feedbackArea = document.getElementById('quizFeedbackArea');
        feedbackArea.innerHTML = `
            <div class="quiz_feedback">
                <strong>${acertou ? '✅ Resposta correta!' : '❌ Quase lá!'}</strong> ${atual.explicacao}
            </div>
            <button type="button" class="quiz_btn_acao" id="quizProximo">
                ${indice + 1 < PERGUNTAS_QUIZ.length ? 'Próxima pergunta' : 'Ver resultado'}
            </button>
        `;

        const btnProximo = document.getElementById('quizProximo');
        btnProximo?.addEventListener('click', avancarComCircleStack);
        btnProximo?.focus();
    };

    const renderizarResultado = (animarEntrada = false) => {
        const recordeAnterior = lerRecorde();
        const bateuRecorde = pontuacao > recordeAnterior;
        const recordeAtual = bateuRecorde ? pontuacao : recordeAnterior;
        if (bateuRecorde) salvarRecorde(pontuacao);

        const percentual = pontuacao / PERGUNTAS_QUIZ.length;
        const mensagem =
            percentual === 1
                ? 'Perfeito! Você domina tudo sobre o Brasil!'
                : percentual >= 0.7
                ? 'Muito bom! Você conhece bastante sobre o nosso país.'
                : 'Vale explorar as seções acima e tentar bater seu recorde!';

        const resumoHTML = respostas
            .map(
                (item, i) => `
                    <li class="quiz_resumo_item ${item.acertou ? 'correto' : 'errado'}">
                        <strong>${item.acertou ? '✅' : '❌'} ${i + 1}. ${item.pergunta}</strong>
                        <span>Sua resposta: ${item.escolhaTexto}${item.acertou ? '' : ` • Correta: ${item.corretaTexto}`}</span>
                    </li>
                `
            )
            .join('');

        box.innerHTML = `
            <div class="quiz_resultado ${animarEntrada ? 'entrando quiz_stage' : ''}">
                ${bateuRecorde ? '<span class="quiz_novo_recorde">🏆 Novo recorde pessoal!</span>' : ''}
                <h3>Você acertou ${pontuacao} de ${PERGUNTAS_QUIZ.length}!</h3>
                <p>${mensagem} (Melhor marca: ${recordeAtual}/${PERGUNTAS_QUIZ.length})</p>
                <ul class="quiz_resumo_lista" aria-label="Resumo das suas respostas">
                    ${resumoHTML}
                </ul>
                <button type="button" class="quiz_btn_acao" id="quizReiniciar">Jogar novamente</button>
            </div>
        `;

        document.getElementById('quizReiniciar')?.addEventListener('click', () => {
            indice = 0;
            pontuacao = 0;
            respostas = [];
            renderizarPergunta();
        });
    };

    renderizarPergunta();
}
