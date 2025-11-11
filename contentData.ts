
import type { ContentData } from '../types';

export const initialContentData: ContentData = {
    header: {
        navLinks: [
            { label: 'Habilidades', href: '#habilidades-motoras' },
            { label: 'Benefícios', href: '#beneficios' },
            { label: 'Atividades', href: '#atividades' },
            { label: 'Quiz', href: '#quiz' },
            { label: 'Pesquisa', href: '#pesquisa' },
            { label: 'Estágios', href: '#estagios' },
            { label: 'Capacidade', href: '#capacidade-motora' },
            { label: 'Atividades do Site', href: '#site-atividades' },
        ],
        panelButton: { label: 'Painel', href: '#' },
    },
    motorSkills: {
        title: "Classificando as Habilidades Motoras",
        introduction: "Uma habilidade motora é uma ação voluntária e com um objetivo específico que envolve o movimento do corpo, cabeça e/ou membros. Essas habilidades precisam ser aprendidas ou reaprendidas e sua classificação deve ser vista como um <strong>continuum dinâmico</strong>, não algo estático.",
        definition: {
            title: "O que define uma Habilidade Motora?",
            points: [
                "Há um objetivo a ser alcançado;",
                "O objetivo está relacionado a alguma AÇÃO;",
                "É realizada voluntariamente;",
                "Requer movimento da cabeça, corpo e/ou membros;",
                "Precisa ser aprendida ou reaprendida."
            ]
        },
        classificationsTitle: "Sistemas de Classificação",
        classifications: [
            { 
                title: "Músculos Ativados", 
                description: "<strong>Habilidade Grossa:</strong> Utiliza grandes grupos musculares para movimentos amplos como correr e pular. <br/><strong>Habilidade Fina:</strong> Requer o uso de pequenos músculos (mãos, dedos) para ações precisas como escrever ou desenhar." 
            },
            { 
                title: "Estabilidade do Ambiente", 
                description: `<div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                                <div class="bg-blue-100 p-3 rounded-lg border border-blue-200">
                                    <h5 class="font-bold text-blue-800">Habilidades Abertas</h5>
                                    <p class="text-sm">Superfície, objetos e/ou pessoas em movimento.</p>
                                    <p class="text-sm mt-2"><strong>Ex:</strong> Dirigir, pegar bola arremessada, andar em calçada cheia.</p>
                                </div>
                                <div class="bg-green-100 p-3 rounded-lg border border-green-200">
                                    <h5 class="font-bold text-green-800">Habilidades Fechadas</h5>
                                    <p class="text-sm">Superfície, objetos e/ou pessoas imóveis (estáticas).</p>
                                    <p class="text-sm mt-2"><strong>Ex:</strong> Pegar uma xícara, abotoar camisa, arremesso livre no basquete.</p>
                                </div>
                             </div>`
            },
            { 
                title: "Início e Fim do Movimento", 
                description: `<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-left text-sm">
                                <div class="bg-purple-100 p-2 rounded-lg border border-purple-200">
                                    <h5 class="font-bold text-purple-800">Discretas</h5>
                                    <p>Início e fim bem definidos. Movimento único.</p>
                                    <p class="mt-1"><strong>Ex:</strong> Ligar interruptor, pressionar freio.</p>
                                </div>
                                <div class="bg-yellow-100 p-2 rounded-lg border border-yellow-200">
                                    <h5 class="font-bold text-yellow-800">Seriadas</h5>
                                    <p>Sequência de movimentos discretos.</p>
                                    <p class="mt-1"><strong>Ex:</strong> Digitar, mudar marcha, tocar violão.</p>
                                </div>
                                <div class="bg-red-100 p-2 rounded-lg border border-red-200">
                                    <h5 class="font-bold text-red-800">Contínuas</h5>
                                    <p>Sem início ou fim definidos, repetitivas.</p>
                                    <p class="mt-1"><strong>Ex:</strong> Nadar, pedalar, dirigir.</p>
                                </div>
                             </div>`
            },
            { 
                title: "Habilidades Motoras Fundamentais", 
                description: `<div class="text-left">
                                <p class="mb-4 text-center">São os blocos de construção para movimentos mais complexos e especializados.</p>
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <h5 class="font-bold text-lg text-center text-blue-700 mb-2">LOCOMOÇÃO</h5>
                                        <div class="bg-blue-50 p-2 rounded mt-1 border border-blue-200"><strong>Básicas:</strong> Caminhar, correr, pular, saltar, etc.</div>
                                        <div class="bg-blue-50 p-2 rounded mt-1 border border-blue-200"><strong>Combinações:</strong> Galopar, deslizar, escalar, etc.</div>
                                    </div>
                                    <div>
                                        <h5 class="font-bold text-lg text-center text-green-700 mb-2">ESTABILIZAÇÃO</h5>
                                        <div class="bg-green-50 p-2 rounded mt-1 border border-green-200"><strong>Axiais:</strong> Inclinar-se, alongar-se, virar, girar, etc.</div>
                                        <div class="bg-green-50 p-2 rounded mt-1 border border-green-200"><strong>Estáticas/Dinâmicas:</strong> Apoios, rolamentos, equilibrar-se, etc.</div>
                                    </div>
                                    <div>
                                        <h5 class="font-bold text-lg text-center text-orange-700 mb-2">MANIPULAÇÃO</h5>
                                        <div class="bg-orange-50 p-2 rounded mt-1 border border-orange-200"><strong>Propulsores:</strong> Arremessar, chutar, rebater, rolar, etc.</div>
                                        <div class="bg-orange-50 p-2 rounded mt-1 border border-orange-200"><strong>Amortecedores:</strong> Apanhar, driblar, etc.</div>
                                    </div>
                                </div>
                             </div>`
            },
        ],
        practiceVariability: {
            title: "Variabilidade e Estrutura da Prática",
            introduction: "O conceito de <strong>variabilidade da prática</strong> é essencial para a aprendizagem de habilidades motoras, pois diz respeito à diversidade de movimentos e contextos que o aprendiz vivencia durante a prática de uma habilidade. Essa variação é determinante para o aprimoramento do desempenho futuro, conforme proposto pela <strong>Teoria do Esquema (Schmidt, 1975)</strong>.<br/><br/>De acordo com essa teoria, o desempenho bem-sucedido de uma habilidade posterior depende diretamente da <strong>quantidade de variabilidade</strong> que o aprendiz vivencia durante a prática e que o possibilita interpretar diferentes contextos e graus de liberdade que a ação propõe.",
            importanceTitle: "Importância da Variabilidade",
            importancePoints: [
                "Adaptabilidade das respostas a diferentes contextos",
                "Menor risco de lesões",
                "Aumento da sensibilidade dos mecanismo de percepção",
                "Transferência intra-tarefa",
            ],
            structureTitle: "Estrutura de Prática",
            structureIntro: "A estrutura da prática das habilidades motoras pode ser desenvolvida em bloco, de forma randômica (aleatória), ou ainda seriada.",
            blockedPractice: {
                title: "Prática em Bloco",
                description: "Nesta proposta o indivíduo é estimulado a realizar a repetição da mesma habilidade sem haver imprevisibilidade.",
                advantage: "<strong>Vantagem:</strong> aumenta-se o desempenho da habilidade específica.",
                disadvantage: "<strong>Desvantagem:</strong> a habilidade não é retida a longo prazo e possui baixa transferência desta habilidade para outros contextos."
            },
            randomPractice: {
                title: "Prática Randômica",
                description: "A randomização da prática exige do indivíduo a alternância de diferentes habilidades de maneira imprevisível.",
                advantage: "<strong>Vantagem:</strong> as habilidades aprendidas são melhor retidas a longo prazo e permite que estas sejam transferidas a outros contextos.",
                disadvantage: "<strong>Desvantagens:</strong> o praticante pode sentir maior dificuldade durante a prática refletindo menor desempenho das habilidades requeridas."
            },
            serialPractice: {
                title: "Prática Seriada",
                description: "Permite um equilíbrio entre uma proposta em bloco e randômica, alternando entre atividades mais repetidas de uma mesma habilidade e atividades mais variadas com múltiplas ações envolvidas.",
                advantage: "<strong>Vantagem:</strong> é poder oferecer os benefícios de ambas práticas, trazendo a retenção ao longo prazo das habilidades e desempenho mais sustentado. Entretanto, parece que a prática randômica é mais capaz de possibilitar a transferência para outros contextos."
            }
        },
        motorCapacity: {
            title: "Capacidade Motora",
            introduction: "Capacidade motora é o conjunto de atributos físicos e fisiológicos que permitem ao indivíduo executar diferentes movimentos e desempenhar habilidades motoras com eficiência. Elas representam o potencial corporal que serve de base para o aprendizado e a realização das habilidades motoras (como correr, saltar, lançar, equilibrar-se, entre outras).",
            components: "A capacidade motora do indivíduo, então, envolve a <strong>coordenação multimembros, precisão de controle, orientação da reação, tempo de reação, grau de controle,</strong> entre outras capacidades motoras. Por fim, a atividade de saltar que será proposta vai de encontro com algumas dessas capacidades motoras, permitindo que o aprendiz seja confrontado com diferentes desafios e assim tenha que se adaptar e produzir diferentes respostas motoras."
        }
    },
    benefits: {
        title: "Benefícios de uma Boa Coordenação Motora",
        cards: [
            { title: "Saúde e Bem-estar Físico", description: "Desenvolve força, resistência e flexibilidade, promovendo um estilo de vida ativo e prevenindo lesões." },
            { title: "Desenvolvimento Cognitivo", description: "Estimula o cérebro, melhorando a concentração, a memória e a capacidade de resolver problemas através do planejamento de movimentos." },
            { title: "Autoconfiança e Independência", description: "Dominar novas habilidades físicas aumenta a autoestima e a autonomia para explorar novas atividades." },
            { title: "Interação Social", description: "Facilita a participação em esportes e atividades em grupo, ensinando sobre cooperação e trabalho em equipe." },
        ]
    },
    video: {
        title: "Veja em Ação",
        description: "Assista a um vídeo demonstrativo de como o movimento pode transformar o aprendizado e o desenvolvimento de forma lúdica e eficaz para todas as idades.",
        buttonText: "Assistir no YouTube",
        youtubeUrl: "https://youtu.be/q37C5WnCjjE?si=d6jnYZ3741ZhhLJ1"
    },
    activities: {
        title: "Atividades Práticas",
        description: "A teoria é importante, mas a prática é transformadora! Use nosso gerador de atividades com IA para criar exercícios divertidos e educativos para aprimorar sua coordenação.",
        buttonText: "Gerar Atividade Criativa",
    },
    quiz: {
        title: "Teste Seus Conhecimentos",
        description: "Escolha um nível e veja o quanto você aprendeu sobre coordenação e desenvolvimento motor.",
        playAgainButton: "Jogar Novamente",
        nextQuestionButton: "Próxima Pergunta",
        viewResultButton: "Ver Resultado",
    },
    research: {
        title: "Base Acadêmica",
        items: [
            { title: "Neurociência e Movimento", content: "Estudos de neuroimagem mostram que a prática de movimentos coordenados ativa e fortalece áreas cerebrais essenciais para o planejamento motor e a execução de tarefas, como o cerebelo e os gânglios da base. Esse processo cria 'mapas' neurais que tornam os movimentos mais automáticos e eficientes." },
            { title: "Desenvolvimento Psicomotor", content: "Teóricos do desenvolvimento como Jean Piaget e Lev Vygotsky destacam a importância da interação ativa com o ambiente. Atividades que desafiam a coordenação integram percepção sensorial, cognição e ação motora, promovendo um desenvolvimento holístico." },
            { title: "Coordenação e Cognição", content: "O desenvolvimento da coordenação motora está diretamente ligado ao desenvolvimento cognitivo. Planejar e executar um movimento exige atenção, memória e resolução de problemas, habilidades que são transferidas para outras áreas da aprendizagem." },
        ]
    },
    adminPanel: {
        title: "Painel do Usuário",
        description: "Esta área será destinada ao gerenciamento de conteúdos. Faça login para criar e editar atividades, artigos e mais.",
        loginButton: "Login (em breve)",
        saveButton: "Salvar Alterações",
    },
    creators: {
        title: "Desenvolvido Por",
        people: [
            { name: "Seu Nome Aqui", role: "Desenvolvedor Full-Stack" },
            { name: "Nome do Colaborador", role: "Designer UX/UI & Pesquisador" },
            { name: "Novo Colaborador 1", role: "Função" },
            { name: "Novo Colaborador 2", role: "Função" },
            { name: "Novo Colaborador 3", role: "Função" },
            { name: "Novo Colaborador 4", role: "Função" },
            { name: "Novo Colaborador 5", role: "Função" },
        ],
    },
    footer: {
        tagline: "Aprimorando o movimento, melhorando a vida."
    },
    authorsPage: {
        title: "Estágios da Aprendizagem Motora",
        intro1: "O que são os Estágios? São características do desempenho que mudam durante a prática de uma habilidade motora.",
        intro2: "São essenciais para um instrutor ou professor adequar a prática ao nível do aluno.",
        mainModelsTitle: "Modelos Principais",
        fittsAndPosner: {
            title: "A. Fitts e Posner (1967) - Três Estágios:",
            stages: [
                { stage: "1. Cognitivo", focus: "Entender o que fazer (Tentativa e Erro).", characteristics: "Muitos erros grandes, movimento rígido e lento. Depende muito do feedback do instrutor." },
                { stage: "2. Associativo", focus: "Refinar o movimento (Acertando).", characteristics: "Menos erros. O aprendiz começa a detectar seus próprios erros e o movimento fica mais fluente." },
                { stage: "3. Autônomo", focus: "Execução automática (Livre e Fácil).", characteristics: "Movimento preciso, consistente e adaptável. Consegue fazer outras tarefas ao mesmo tempo e corrige os erros sozinho." }
            ]
        },
        gentile: {
            title: "B. Gentile (1972) - Duas Metas:",
            stages: [
                { stage: "1. Ideia do Movimento", goal: "Captar o padrão adequado para a meta da habilidade.", focus: "Discriminação dos aspectos ambientais." },
                { stage: "2. Fixação/Diversificação", goal: "Refinar o movimento e aumentar a consistência.", focus: "Fixação (Habilidades Fechadas) ou Diversificação (Habilidades Abertas)." }
            ]
        },
        connection: {
            title: "Conexão com a Prática",
            beginner: "Iniciante (Cognitivo): O aprendiz precisa de instrução clara para entender os passos e comete muitos erros na sequência de um movimento complexo.",
            advanced: "Avançado (Autônomo): O movimento é automático, permitindo que o praticante se expresse sem pensar nos passos individuais."
        }
    },
    siteActivities: {
        title: "SITE APRENDIZAGEM MOTORA",
        introduction: "PROPOSTA DE ENSINO DA HABILIDADE MOTORA DE SALTAR UTILIZANDO A PROVA DE SALTO TRIPLO DO ATLETISMO. Esta prova horizontal e de marca é uma combinação de três saltos sucessivos executados após a corrida de aproximação. A regra crucial para a validade do salto exige que os dois primeiros saltos sejam realizados com o mesmo membro e o terceiro salto seja feito com o membro oposto, terminando com a aterrissagem na caixa de areia, a fim de se obter a máxima distância de salto.",
        activities: [
            {
                title: "1. SALTAR APENAS COM O MEMBRO ESQUERDO",
                description: "Haverá bambolês dispostos juntos no chão um a frente do outro. Os aprendizes deverão fazer uma corrida de aproximação até os bambolês e saltar apenas com o membro esquerdo em cada bambolê consecutivo."
            },
            {
                title: "2. SALTAR APENAS COM O MEMBRO DIREITO",
                description: "Haverá bambolês dispostos juntos no chão um a frente do outro. Os aprendizes deverão fazer uma corrida de aproximação até os bambolês e saltar apenas com o membro direito em cada bambolê consecutivo."
            },
            {
                title: "3. SALTAR APENAS COM O MEMBRO ESQUERDO EM DISTÂNCIAS VARIADAS",
                description: "Os bambolês serão afastados uns dos outros para que o ritmo dos saltos seja alterado. Com diferentes distâncias entre eles, a velocidade e a força exigida para o salto também é alterada, variando, assim, a tarefa. A distância deve ser alterada de forma randômica, mas que vá de encontro com a maior distância possível de um passo de acordo com a especificidade biológica e capacidade do praticante. Exemplo: 0cm de distância entre os bambolês; 15 cm entre eles; 30 cm entre eles; 40 cm entre eles; 30 cm entre eles; 50 cm entre eles;"
            },
            {
                title: "4. SALTAR APENAS COM O MEMBRO DIREITO EM DISTÂNCIAS VARIADAS",
                description: "Os bambolês serão afastados uns dos outros para que o ritmo dos saltos seja alterado. Com diferentes distâncias entre eles, a velocidade e a força exigida para o salto também é alterada, variando, assim, a tarefa. A distância deve ser alterada de forma randômica, mas que vá de encontro com a maior distância possível de um passo de acordo com a especificidade biológica e capacidade do praticante. Exemplo: 0cm de distância entre os bambolês; 15 cm entre eles; 30 cm entre eles; 40 cm entre eles; 30 cm entre eles; 50 cm entre eles."
            },
            {
                title: "5. SALTAR CONSECUTIVAMENTE COM O MESMO MEMBRO E FINALIZAR COM O MEMBRO OPOSTO (2:1) - FINALIZAR COM O MEMBRO DIREITO.",
                description: "O aprendiz se aproxima dos bambolês com a corrida inicial. Serão utilizados três bambolês para cada sequência. Dois bambolês estarão consecutivos unidos ou separados com diferentes distâncias (0 cm, 15 cm, 30 cm...) para serem saltados pelo membro esquerdo; e um terceiro bambolê ao lado oposto, simulando o membro direito que vai finalizar o salto triplo."
            },
            {
                title: "6. SALTAR CONSECUTIVamente COM O MESMO MEMBRO E FINALIZAR COM O MEMBRO OPOSTO (2:1) - FINALIZAR COM O MEMBRO ESQUERDO.",
                description: "O aprendiz se aproxima dos bambolês com a corrida inicial. Serão utilizados três bambolês para cada sequência. Dois bambolês estarão consecutivos unidos ou separados com diferentes distâncias (0 cm, 15 cm, 30 cm...) para serem saltados pelo membro direito; e um terceiro bambolê ao lado oposto, simulando o membro esquerdo que vai finalizar o salto triplo."
            },
            {
                title: "7. SALTO TRIPLO COM FINALIZAÇÃO ALEATÓRIA",
                description: "Agora sem utilizar os bambolês, o aprendiz fará a corrida de aproximação por alguns metros. Em seguida, o professor deverá sinalizar verbalmente se o salto deve ser finalizado com o membro direito ou esquerdo. Dessa forma, o aprendiz é colocada a uma forma de imprevisibilidade na momento de realizar o salto triplo exigindo que este se adapte internamente a diferentes respostas que a atividade exige. Uma segunda forma de deixar imprevisível o salto é sinalizar visualmente por cores a perna que deverá finalizar o salto. A exemplo, se o treinador mostrar um cone azul, o membro final a saltar deverá ser o direito; se for um cone amarelo, o membro esquerdo deverá finalizar o salto."
            },
            {
                title: "8. SALTAR O MÁXIMO POSSÍvel",
                description: "Nesta atividade, não haverá o salto triplo. O aprendiz fará a corrida de aproximação e em seguida saltará com uma vez com um dos membros a fim de obter a máxima distância possível. O professor deverá sinalizar de forma verbal ou visual qual deverá ser o membro utilizado no salto."
            },
            {
                title: "9. SALTO TRIPLO FINALIZADO COM O MEMBRO DOMINANTE",
                description: "O aprendiz fará a corrida de aproximação e fará o salto finalizando com o membro dominante."
            },
            {
                title: "10. SALTO TRIPLO FINALIZADO COM A PERNA NÃO DOMINANTE",
                description: "O aprendiz fará a corrida de aproximação e fará o salto finalizando com o membro não dominante."
            }
        ]
    }
};