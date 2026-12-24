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

// Perguntas do Quiz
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
    }
];

document.addEventListener('DOMContentLoaded', () => {
    iniciarMenuMobile();
    iniciarBotaoTopo();
    iniciarScrollReveal();
    iniciarContadores();
    iniciarGaleria();
    iniciarRegioes();
    iniciarQuiz();
});

function iniciarMenuMobile() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('navMenu');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        const aberto = nav.classList.toggle('aberto');
        toggle.setAttribute('aria-expanded', String(aberto));
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('aberto');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function iniciarBotaoTopo() {
    const btnTopo = document.getElementById('btnTopo');
    if (!btnTopo) return;

    window.addEventListener('scroll', () => {
        btnTopo.classList.toggle('visivel', window.scrollY > 400);
    });

    btnTopo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function iniciarScrollReveal() {
    const elementos = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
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
        { threshold: 0.12 }
    );

    elementos.forEach((el) => observer.observe(el));
}

function iniciarContadores() {
    const valores = document.querySelectorAll('.numero_valor');
    if (!valores.length) return;

    const animar = (el) => {
        const alvo = Number(el.dataset.target || 0);
        const sufixo = el.dataset.suffix || '';
        const duracao = 1200;
        const inicio = performance.now();

        const atualizar = (agora) => {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            const valorAtual = Math.floor(progresso * alvo);
            el.textContent = valorAtual.toLocaleString('pt-BR') + sufixo;
            if (progresso < 1) {
                requestAnimationFrame(atualizar);
            } else {
                el.textContent = alvo.toLocaleString('pt-BR') + sufixo;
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
        { threshold: 0.4 }
    );

    valores.forEach((el) => observer.observe(el));
}

function iniciarGaleria() {
    const botoes = document.querySelectorAll('.filtro_btn');
    const cards = Array.from(document.querySelectorAll('.foto_card'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTag = document.getElementById('lightboxTag');
    const lightboxTitulo = document.getElementById('lightboxTitulo');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const btnFechar = document.getElementById('lightboxFechar');
    const btnPrev = document.getElementById('lightboxPrev');
    const btnNext = document.getElementById('lightboxNext');

    let indiceAtual = 0;

    botoes.forEach((btn) => {
        btn.addEventListener('click', () => {
            botoes.forEach((b) => b.classList.remove('ativo'));
            btn.classList.add('ativo');
            const filtro = btn.dataset.filter;

            cards.forEach((card) => {
                const mostrar = filtro === 'todas' || card.dataset.category === filtro;
                card.classList.toggle('oculto', !mostrar);
            });
        });
    });

    const visiveis = () => cards.filter((c) => !c.classList.contains('oculto'));

    const abrirLightbox = (card) => {
        const lista = visiveis();
        indiceAtual = lista.indexOf(card);
        preencherLightbox(card);
        lightbox.classList.add('aberto');
        lightbox.setAttribute('aria-hidden', 'false');
    };

    const preencherLightbox = (card) => {
        const img = card.querySelector('img');
        const tag = card.querySelector('.foto_tag');
        const titulo = card.querySelector('figcaption strong');
        const desc = card.querySelector('figcaption span:last-child');

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTag.textContent = tag ? tag.textContent : '';
        lightboxTitulo.textContent = titulo ? titulo.textContent : '';
        lightboxDesc.textContent = desc ? desc.textContent : '';
    };

    const fecharLightbox = () => {
        lightbox.classList.remove('aberto');
        lightbox.setAttribute('aria-hidden', 'true');
    };

    const navegar = (direcao) => {
        const lista = visiveis();
        if (!lista.length) return;
        indiceAtual = (indiceAtual + direcao + lista.length) % lista.length;
        preencherLightbox(lista[indiceAtual]);
    };

    cards.forEach((card) => {
        card.addEventListener('click', () => abrirLightbox(card));
    });

    btnFechar?.addEventListener('click', fecharLightbox);
    btnPrev?.addEventListener('click', () => navegar(-1));
    btnNext?.addEventListener('click', () => navegar(1));

    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) fecharLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('aberto')) return;
        if (e.key === 'Escape') fecharLightbox();
        if (e.key === 'ArrowLeft') navegar(-1);
        if (e.key === 'ArrowRight') navegar(1);
    });
}

function iniciarRegioes() {
    const tabs = document.querySelectorAll('.regiao_tab');
    const painel = document.getElementById('regiaoPainel');
    if (!tabs.length || !painel) return;

    const renderizar = (chave) => {
        const dados = REGIOES[chave];
        if (!dados) return;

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
        `;
    };

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((t) => {
                t.classList.remove('ativo');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('ativo');
            tab.setAttribute('aria-selected', 'true');
            renderizar(tab.dataset.region);
        });
    });

    renderizar('norte');
}

function iniciarQuiz() {
    const box = document.getElementById('quizBox');
    if (!box) return;

    let indice = 0;
    let pontuacao = 0;
    let respondida = false;

    const renderizarPergunta = () => {
        if (indice >= PERGUNTAS_QUIZ.length) {
            renderizarResultado();
            return;
        }

        respondida = false;
        const atual = PERGUNTAS_QUIZ[indice];
        const porcentagem = ((indice + 1) / PERGUNTAS_QUIZ.length) * 100;

        box.innerHTML = `
            <div class="quiz_progresso">
                <span>Pergunta ${indice + 1} de ${PERGUNTAS_QUIZ.length}</span>
                <span>Pontos: ${pontuacao}</span>
            </div>
            <div class="quiz_barra">
                <div class="quiz_barra_fill" style="width: ${porcentagem}%"></div>
            </div>
            <h3 class="quiz_pergunta">${atual.pergunta}</h3>
            <div class="quiz_opcoes">
                ${atual.opcoes
                    .map(
                        (opcao, i) =>
                            `<button class="quiz_opcao" data-index="${i}">${opcao}</button>`
                    )
                    .join('')}
            </div>
            <div id="quizFeedbackArea"></div>
        `;

        box.querySelectorAll('.quiz_opcao').forEach((btn) => {
            btn.addEventListener('click', () => selecionarResposta(Number(btn.dataset.index)));
        });
    };

    const selecionarResposta = (escolha) => {
        if (respondida) return;
        respondida = true;

        const atual = PERGUNTAS_QUIZ[indice];
        const botoes = box.querySelectorAll('.quiz_opcao');
        const acertou = escolha === atual.correta;
        if (acertou) pontuacao++;

        botoes.forEach((btn, i) => {
            btn.disabled = true;
            if (i === atual.correta) btn.classList.add('correta');
            if (i === escolha && !acertou) btn.classList.add('errada');
        });

        const feedbackArea = document.getElementById('quizFeedbackArea');
        feedbackArea.innerHTML = `
            <div class="quiz_feedback">
                <strong>${acertou ? 'Resposta correta!' : 'Quase lá!'}</strong> ${atual.explicacao}
            </div>
            <button class="quiz_btn_acao" id="quizProximo">
                ${indice + 1 < PERGUNTAS_QUIZ.length ? 'Próxima pergunta' : 'Ver resultado'}
            </button>
        `;

        document.getElementById('quizProximo').addEventListener('click', () => {
            indice++;
            renderizarPergunta();
        });
    };

    const renderizarResultado = () => {
        const mensagem =
            pontuacao === PERGUNTAS_QUIZ.length
                ? 'Parabéns! Você domina tudo sobre o Brasil!'
                : pontuacao >= 3
                ? 'Muito bom! Você conhece bastante sobre o nosso país.'
                : 'Vale explorar as seções acima e tentar novamente!';

        box.innerHTML = `
            <div class="quiz_resultado">
                <h3>Você acertou ${pontuacao} de ${PERGUNTAS_QUIZ.length}!</h3>
                <p>${mensagem}</p>
                <button class="quiz_btn_acao" id="quizReiniciar">Jogar novamente</button>
            </div>
        `;

        document.getElementById('quizReiniciar').addEventListener('click', () => {
            indice = 0;
            pontuacao = 0;
            renderizarPergunta();
        });
    };

    renderizarPergunta();
}
