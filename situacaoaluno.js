/**
 * Função principal */
function verificarSituacaoAluno() {

    // 1. SOLICITAÇÃO DOS DADOS DE ENTRADA
    
    const numeroAulasSemestre = parseInt(prompt("Digite o número de aulas do semestre:"));
    const quantidadeFaltas = parseInt(prompt("Digite a quantidade de faltas do aluno:"));
    const notaP1 = parseFloat(prompt("Digite a nota da primeira prova (P1):"));
    const notaP2 = parseFloat(prompt("Digite a nota da segunda prova (P2):"));

    // Validação para garantir que os números digitados são válidos.
    // Se o usuário cancelar ou inserir um texto, a função para.
    if (isNaN(numeroAulasSemestre) || isNaN(quantidadeFaltas) || isNaN(notaP1) || isNaN(notaP2)) {
        alert("Por favor, insira valores numéricos válidos. Operação cancelada.");
        return; 
    }

    // 2. CÁLCULO DA FREQUÊNCIA
    .
    const percentualPresenca = ((numeroAulasSemestre - quantidadeFaltas) / numeroAulasSemestre) * 100;
    
    // Variáveis para armazenar os resultados que serão definidos na lógica abaixo.
    let situacaoFinal = "";
    let notaRecuperacao = "Não se aplica"; // Valor padrão

    // 3. LÓGICA DE APROVAÇÃO/REPROVAÇÃO
    
    if (percentualPresenca < 75) {
        situacaoFinal = "Reprovado por Falta";
    } else {
        // Se a frequência for suficiente, verificamos as notas.
        const mediaAritmetica = (notaP1 + notaP2) / 2;

        if (mediaAritmetica >= 7.0) {
            situacaoFinal = "Aprovado";
        } else if (mediaAritmetica < 5.0) {
            situacaoFinal = "Reprovado por Média";
        } else {
            // Se a média estiver entre 5.0 (incluso) e 7.0 (excluso), o aluno está em recuperação.
            situacaoFinal = "Em Recuperação";
            
            // Solicitamos a nota da recuperação.
            notaRecuperacao = parseFloat(prompt("O aluno precisa de recuperação. Digite a nota da prova complementar:"));

            if (isNaN(notaRecuperacao)) {
                alert("Nota de recuperação inválida. Operação cancelada.");
                return;
            }

            const mediaFinal = (mediaAritmetica + notaRecuperacao) / 2;

            // Verificação final após a recuperação.
            if (mediaFinal >= 5.0) {
                situacaoFinal = "Aprovado na Recuperação";
            } else {
                situacaoFinal = "Reprovado na Recuperação";
            }
        }
    }

    // 4. EXIBIÇÃO DO RESULTADO FINAL
    
    const resultadoFormatado = `
        -------------------------------------------
        RELATÓRIO FINAL DO ALUNO
        -------------------------------------------
        Número de aulas do semestre: ${numeroAulasSemestre}
        Número de faltas do aluno:   ${quantidadeFaltas}
        Percentual de presença:      ${percentualPresenca.toFixed(2)}%
        
        Primeira nota (P1):          ${notaP1.toFixed(1)}
        Segunda nota (P2):           ${notaP2.toFixed(1)}
        Nota complementar:           ${typeof notaRecuperacao === 'number' ? notaRecuperacao.toFixed(1) : notaRecuperacao}

        ===========================================
        Situação final do aluno: ${situacaoFinal}
        ===========================================
    `;

    // Selecionamos o elemento com id "resultado" no HTML e inserimos nosso texto formatado.
    document.getElementById('resultado').textContent = resultadoFormatado;
}