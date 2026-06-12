document.addEventListener("DOMContentLoaded", () => {
    // Captura de elementos DOM
    const txtNivel = document.getElementById('txt-nivel');
    const txtMes = document.getElementById('txt-mes');
    const txtBadgeNivel = document.getElementById('txt-badge-nivel');
    const valDinheiro = document.getElementById('val-dinheiro');
    const valProducao = document.getElementById('val-producao');
    const valSustentabilidade = document.getElementById('val-sustentabilidade');
    const barraSustentabilidade = document.getElementById('barra-sustentabilidade');
    const tituloEvento = document.getElementById('titulo-evento');
    const msgEvento = document.getElementById('msg-evento');
    const containerOpcoes = document.getElementById('container-opcoes');
    
    // Modal
    const modalFim = document.getElementById('modal-fim');
    const tituloFim = document.getElementById('titulo-fim');
    const msgFim = document.getElementById('msg-fim');
    const modalIconEnd = document.getElementById('modal-icon-end');
    const btnReiniciar = document.getElementById('btn-reiniciar');
    
    // Missão Diária
    const txtMissaoDesc = document.getElementById('txt-missao-desc');

    // Estado Geral do Jogo
    let nivelAtual = 1; 
    let mesAtual = 1;
    let dinheiro = 1200;
    let producaoAcumulada = 0;
    let sustentabilidade = 100;
    let missaoDoDiaAtiva = null;

    // Banco de Missões Diárias
    const bancoMissoesDiarias = [
        { desc: "Mantenha a Saúde Ambiental acima de 80% neste turno.", tipo: "sustentabilidade", meta: 80 },
        { desc: "Não deixe suas reservas financeiras caírem abaixo de R$ 1000 após a escolha.", tipo: "dinheiro", meta: 1000 },
        { desc: "Faça uma escolha ecologicamente positiva (+ Natureza) neste turno.", tipo: "escolha_verde" }
    ];

    // Base de Dados de Desafios (Estruturada conforme o seu modelo original)
    const desafiosPorNivel = {
        1: {
            nome: "Nível 1: Fazenda Familiar Tradicional",
            OrcamentoInicial: 1200,
            SustentabilidadeInicial: 100,
            cronograma: {
                1: { t: "Nutrição da Terra", d: "Preparação inicial do solo para o plantio. Qual seu plano?", o: [
                    { txt: "Adubo químico industrial pesado (Custo: R$ 200 | +50kg | -15% Natureza)", custo: 200, prod: 50, sust: -15, verde: false },
                    { txt: "Compostagem orgânica natural (Custo: R$ 150 | +30kg | +10% Natureza)", custo: 150, prod: 30, sust: 10, verde: true }
                ]},
                2: { t: "Irrigação de Verão", d: "A estiagem chegou mais cedo este ano na região.", o: [
                    { txt: "Bombear água do rio sem parar (Custo: R$ 100 | +40kg | -20% Natureza)", custo: 100, prod: 40, sust: -20, verde: false },
                    { txt: "Gotejamento de alta eficiência (Custo: R$ 300 | +35kg | +15% Natureza)", custo: 300, prod: 35, sust: 15, verde: true }
                ]},
                3: { t: "Manejo de Pragas", d: "Lagartas apareceram nas folhas jovens da cultura.", o: [
                    { txt: "Pulverização química total (Custo: R$ 150 | +50kg | -20% Natureza)", custo: 150, prod: 50, sust: -20, verde: false },
                    { txt: "Defensivos biológicos integrados (Custo: R$ 250 | +35kg | +10% Natureza)", custo: 250, prod: 35, sust: 10, verde: true }
                ]}
            }
        },
        2: {
            nome: "Nível 2: Crise Climática e Escassez",
            OrcamentoInicial: 800, 
            SustentabilidadeInicial: 80, 
            cronograma: {
                1: { t: "Recuperação de Erosão", d: "Chuvas pesadas abriram valas enormes nas encostas da fazenda.", o: [
                    { txt: "Construir barreiras de plástico rápidas (Custo: R$ 100 | +20kg | -15% Natureza)", custo: 100, prod: 20, sust: -15, verde: false },
                    { txt: "Plantar curvas de nível verdes (Custo: R$ 250 | +30kg | +20% Natureza)", custo: 250, prod: 30, sust: 20, verde: true }
                ]},
                2: { t: "Crise Hídrica Severa", d: "O poço principal da propriedade secou por completo.", o: [
                    { txt: "Trazer caminhão pipa poluente (Custo: R$ 200 | +15kg | -10% Natureza)", custo: 200, prod: 15, sust: -10, verde: false },
                    { txt: "Instalar captador de água da chuva (Custo: R$ 350 | +25kg | +25% Natureza)", custo: 350, prod: 25, sust: 25, verde: true }
                ]},
                3: { t: "Mata Ciliar Ameaçada", d: "Fiscais alertam sobre falta de árvores na margem do córrego.", o: [
                    { txt: "Ignorar o alerta e expandir área útil (Custo: R$ 0 | +60kg | -30% Natureza)", custo: 0, prod: 60, sust: -30, verde: false },
                    { txt: "Reflorestar com mudas nativas (Custo: R$ 180 | +10kg | +20% Natureza)", custo: 180, prod: 10, sust: 20, verde: true }
                ]}
            }
        },
        3: {
            nome: "Nível 3: Agro 5.0 e Alta Tecnologia",
            OrcamentoInicial: 1500, 
            SustentabilidadeInicial: 90,
            cronograma: {
                1: { t: "Transição Energética", d: "A conta de luz das máquinas rurais está alta demais.", o: [
                    { txt: "Instalar painéis solares digitais (Custo: R$ 400 | +40kg | +20% Natureza)", custo: 400, prod: 40, sust: 20, verde: true },
                    { txt: "Manter gerador a Diesel poluente (Custo: R$ 150 | +30kg | -15% Natureza)", custo: 150, prod: 30, sust: -15, verde: false }
                ]},
                2: { t: "Monitoramento por Drones", d: "Como faremos o mapeamento de saúde da safra?", o: [
                    { txt: "Sensoriamento remoto por Inteligência Artificial (Custo: R$ 300 | +50kg | +10% Natureza)", custo: 300, prod: 50, sust: 10, verde: true },
                    { txt: "Fazer vistoria visual humana antiga (Custo: R$ 50 | +10kg | -5% Natureza)", custo: 50, prod: 10, sust: -5, verde: false }
                ]},
                3: { t: "Mercado de Carbono", d: "Uma empresa internacional quer comprar créditos verdes da sua fazenda.", o: [
                    { txt: "Assinar contrato certificando proteção ecológica (Custo: R$ 200 | +20kg | +25% Natureza)", custo: 200, prod: 20, sust: 25, verde: true },
                    { txt: "Rejeitar para focar em superprodução química (Custo: R$ 100 | +70kg | -25% Natureza)", custo: 100, prod: 70, sust: -25, verde: false }
                ]}
            }
        }
    };

    function sortearMissaoDiaria() {
        const indice = Math.floor(Math.random() * bancoMissoesDiarias.length);
        missaoDoDiaAtiva = bancoMissoesDiarias[indice];
        txtMissaoDesc.textContent = missaoDoDiaAtiva.desc;
    }

    function inicializarNivel(nivel) {
        nivelAtual = nivel;
        mesAtual = 1;
        
        const config = desafiosPorNivel[nivelAtual];
        dinheiro = config.OrcamentoInicial;
        sustentabilidade = config.SustentabilidadeInicial;
        
        txtNivel.textContent = nivelAtual;
        txtBadgeNivel.textContent = `NÍVEL ${nivelAtual}`;
        
        sortearMissaoDiaria();
        atualizarPainelGrafico();
        carregarMesAtual();
    }

    function atualizarPainelGrafico() {
        valDinheiro.textContent = dinheiro.toLocaleString('pt-BR');
        valProducao.textContent = producaoAcumulada;
        valSustentabilidade.textContent = sustentabilidade;
        barraSustentabilidade.style.width = sustentabilidade + "%";

        if (sustentabilidade < 35) barraSustentabilidade.style.backgroundColor = "#c0392b";
        else if (sustentabilidade < 70) barraSustentabilidade.style.backgroundColor = "#d35400";
        else barraSustentabilidade.style.backgroundColor = "#27ae60";
    }

    function carregarMesAtual() {
        txtMes.textContent = mesAtual;
        const configNivel = desafiosPorNivel[nivelAtual];
        const dadosMes = configNivel.cronograma[mesAtual];

        tituloEvento.textContent = dadosMes.t;
        msgEvento.textContent = dadosMes.d;

        containerOpcoes.innerHTML = "";

        dadosMes.o.forEach((opcao) => {
            const btn = document.createElement('button');
            btn.className = "btn-decisao";
            btn.textContent = opcao.txt;
            
            // Bloqueia a opção se o jogador não tiver dinheiro suficiente
            if (dinheiro < opcao.custo) {
                btn.disabled = true;
                btn.style.opacity = "0.5";
                btn.textContent += " (Saldo Insuficiente)";
            }

            btn.addEventListener('click', () => processarDecisao(opcao));
            containerOpcoes.appendChild(btn);
        });
    }

    function processarDecisao(opcao) {
        // Aplica os impactos imediatos da escolha
        dinheiro -= opcao.custo;
        producaoAcumulada += opcao.prod;
        sustentabilidade += opcao.sust;

        // Garante os limites da sustentabilidade entre 0 e 100
        if (sustentabilidade > 100) sustentabilidade = 100;
        if (sustentabilidade < 0) sustentabilidade = 0;

        // Validação da Missão Diária
        let missaoCumprida = false;
        if (missaoDoDiaAtiva.tipo === "sustentabilidade" && sustentabilidade >= missaoDoDiaAtiva.meta) {
            missaoCumprida = true;
        } else if (missaoDoDiaAtiva.tipo === "dinheiro" && dinheiro >= missaoDoDiaAtiva.meta) {
            missaoCumprida = true;
        } else if (missaoDoDiaAtiva.tipo === "escolha_verde" && opcao.verde === true) {
            missaoCumprida = true;
        }

        let mensagemMissaoEspecial = "";
        if (missaoCumprida) {
            dinheiro += 300; // Bônus em dinheiro
            mensagemMissaoEspecial = "<br><br><strong>✨ Missão Cumprida!</strong> Você faturou +R$ 300 de bônus ecológico sustentável.";
        } else {
            mensagemMissaoEspecial = "<br><br>❌ A Missão do Dia não foi alcançada neste turno.";
        }

        atualizarPainelGrafico();

        // Checa Condição de Game Over Imediato (0% de Natureza)
        if (sustentabilidade <= 0) {
            finalizarJogo(false, "Sua fazenda sofreu um colapso ecológico total devido ao uso excessivo de químicos e desgaste do solo. O ecossistema não resistiu.");
            return;
        }

        // Avança o turno ou encerra o nível
        if (mesAtual < 3) {
            mesAtual++;
            sortearMissaoDiaria();
            carregarMesAtual();
        } else {
            // Fim do Nível Atual - Avaliação de performance
            checarFimDeNivel(mensagemMissaoEspecial);
        }
    }

    function checarFimDeNivel(msgMissao) {
        if (sustentabilidade >= 60) {
            if (nivelAtual < 3) {
                exibirModal("🏆 Nível Concluído!", `Parabéns! Você equilibrou bem a sua produção na fase "${desafiosPorNivel[nivelAtual].nome}". Pronto para o próximo desafio? ${msgMissao}`, "Avançar de Nível");
            } else {
                exibirModal("👑 Mestre da Agro-Sustentabilidade!", `Incrível! Você concluiu todos os níveis do EcoFarm Simulator, acumulou ${producaoAcumulada}kg de safra e protegeu o meio ambiente para as próximas gerações no Concurso Agrinho 2026!`, "Jogar Novamente");
            }
        } else {
            exibirModal("❌ Reprovado na Sustentabilidade", `Seu nível terminou, mas a saúde ambiental ficou em ${sustentabilidade}%. O mínimo exigido para certificação é 60%. Tente novamente esta fase para balancear melhor suas decisões.`, "Tentar Novamente");
        }
    }

    function exibirModal(titulo, mensagem, textoBotao) {
        tituloFim.textContent = titulo;
        msgFim.innerHTML = mensagem;
        btnReiniciar.textContent = textoBotao;
        modalFim.className = "modal-visible";
    }

    btnReiniciar.addEventListener('click', () => {
        modalFim.className = "modal-hidden";
        if (sustentabilidade <= 0) {
            // Reinicia do Nível 1 se perdeu de vez
            producaoAcumulada = 0;
            inicializarNivel(1);
        } else if (sustentabilidade < 60) {
            // Repete o nível atual se não bateu a meta ecológica
            inicializarNivel(nivelAtual);
        } else {
            // Avança ou reinicia o jogo completo
            if (nivelAtual < 3) {
                inicializarNivel(nivelAtual + 1);
            } else {
                producaoAcumulada = 0;
                inicializarNivel(1);
            }
        }
    });

    function finalizarJogo(vitoria, mensagem) {
        modalIconEnd.textContent = "☠️";
        exibirModal("Fim de Jogo (Game Over)", mensagem, "Recomeçar do Nível 1");
        sustentabilidade = 0; // Gatilho interno para reset total
    }

    // Início imediato do Jogo
    inicializarNivel(1);
});