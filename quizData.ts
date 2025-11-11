import type { Quiz } from '../types';

export const quizData: Quiz[] = [
    {
        level: 'Fácil',
        questions: [
            {
                question: "O que é mais importante para um bom salto em distância?",
                options: ["Correr o mais rápido possível", "Pular o mais alto possível", "Uma combinação de velocidade e força na impulsão", "Gritar bem alto na hora do salto"],
                correctAnswer: "Uma combinação de velocidade e força na impulsão",
                explanation: "A corrida de aproximação gera o momento, e a força na impulsão converte essa velocidade em distância no ar."
            },
            {
                question: "No salto triplo, os dois primeiros saltos são feitos com qual perna?",
                options: ["Cada salto com uma perna diferente", "Com a mesma perna", "Com as duas pernas juntas", "Com a perna mais fraca"],
                correctAnswer: "Com a mesma perna",
                explanation: "A regra do salto triplo exige uma sequência de 'hop' e 'step' com a mesma perna, seguida pelo 'jump' com a perna oposta."
            },
            {
                question: "Caminhar de forma coordenada ajuda em quê?",
                options: ["Apenas a chegar mais rápido nos lugares", "A economizar energia e prevenir lesões", "A ficar mais alto", "A não precisar de sapatos"],
                correctAnswer: "A economizar energia e prevenir lesões",
                explanation: "Uma marcha eficiente distribui o peso corretamente e usa os músculos de forma otimizada, reduzindo o estresse nas articulações."
            }
        ]
    },
    {
        level: 'Médio',
        questions: [
            {
                question: "Qual é a sequência correta de fases do salto triplo?",
                options: ["Salto, Corrida e Pulo", "Hop, Step e Jump (Salto, Passada e Pulo)", "Pulo, Salto e Aterrissagem", "Corrida, Pulo e Rotação"],
                correctAnswer: "Hop, Step e Jump (Salto, Passada e Pulo)",
                explanation: "Esta é a terminologia técnica que descreve os três saltos consecutivos que compõem a prova."
            },
            {
                question: "A 'variabilidade da prática', como treinar saltos com distâncias diferentes, ajuda principalmente em quê?",
                options: ["Deixa o treino mais confuso", "Aumenta a capacidade de adaptação do corpo a diferentes situações", "Fortalece apenas uma perna", "Diminui a força do atleta"],
                correctAnswer: "Aumenta a capacidade de adaptação do corpo a diferentes situações",
                explanation: "Conforme a Teoria do Esquema, variar a prática ajuda o sistema nervoso a criar um plano motor mais robusto e adaptável."
            },
            {
                question: "Qual o papel dos braços durante a caminhada e a corrida?",
                options: ["Não têm papel, ficam parados", "Ajudam no equilíbrio e na propulsão", "Servem apenas para segurar objetos", "Devem ficar cruzados no peito"],
                correctAnswer: "Ajudam no equilíbrio e na propulsão",
                explanation: "O movimento coordenado dos braços em oposição às pernas ajuda a manter o equilíbrio e a impulsionar o corpo para a frente."
            }
        ]
    },
    {
        level: 'Difícil',
        questions: [
            {
                question: "No salto triplo, qual fase geralmente cobre a maior distância para um atleta de elite?",
                options: ["A fase do 'Hop' (primeiro salto)", "A fase do 'Step' (segundo salto)", "A fase do 'Jump' (terceiro salto)", "Todas as fases têm a mesma distância"],
                correctAnswer: "A fase do 'Jump' (terceiro salto)",
                explanation: "Embora a distribuição varie, a fase final ('Jump') geralmente é a mais longa, pois o atleta busca converter a velocidade horizontal restante na máxima distância."
            },
            {
                question: "O 'Ciclo da Marcha' (caminhada) é dividido em duas fases principais. Quais são elas?",
                options: ["Fase Rápida e Fase Lenta", "Fase de Apoio e Fase de Balanço", "Fase de Impulso e Fase de Voo", "Fase de Descanso e Fase de Atividade"],
                correctAnswer: "Fase de Apoio e Fase de Balanço",
                explanation: "A fase de apoio é quando o pé está em contato com o solo, e a fase de balanço é quando o mesmo pé está no ar, avançando para o próximo passo."
            },
            {
                question: "A capacidade de ajustar rapidamente um movimento (ex: tropeçar e recuperar o equilíbrio) é conhecida como qual tipo de controle motor?",
                options: ["Controle em Circuito Aberto", "Controle em Circuito Fechado (feedback)", "Controle Rítmico", "Controle Estático"],
                correctAnswer: "Controle em Circuito Fechado (feedback)",
                explanation: "O controle em circuito fechado utiliza o feedback sensorial (visual, proprioceptivo) para fazer ajustes em tempo real durante a execução de um movimento."
            }
        ]
    }
];