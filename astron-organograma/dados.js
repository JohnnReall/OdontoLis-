/* =========================================================
   ORGANOGRAMA ASTRON · dados
   Tudo mora aqui. Cada item é um nó da árvore:
     tipo  'grupo' | 'frente' | 'area' | 'pessoa'
     pai   id do nó de cima (o conselho tem pai null)
     frente  de qual empresa/frente o nó é (define a cor)
   Para mudar alguém de lugar, mexer em "pai".
   Para dar foto a alguém: pôr fotos/<id>.webp e marcar foto:true.
   Quem não tem foto aparece com as iniciais.
   ========================================================= */

/* Papéis que se repetem: a mesma função, escrita uma vez só. */
var EDITOR = {
  cargo:'Editor de vídeo', nivel:'time',
  objetivo:'Transformar o material bruto em vídeo que vende: criativos de anúncio, VSLs e conteúdo, no ritmo que o tráfego pede.',
  faz:['Edição e finalização de criativos e VSLs',
       'Cortes, legendas, motion e trilha',
       'Versões de cada peça para teste de criativo',
       'Organização do material bruto e das versões',
       'Cumprir a fila e o prazo de entrega']
};
var COPY = {
  cargo:'Copywriter', nivel:'time',
  objetivo:'Escrever o que faz a oferta vender: a promessa, o roteiro e as palavras de cada peça.',
  faz:['Roteiros de VSL e de criativos',
       'Páginas de vendas e de captura',
       'Sequências de e-mail e de WhatsApp',
       'Ângulos e ganchos novos para teste',
       'Ajustar a copy a partir dos números do tráfego']
};
var SUPORTE = {
  cargo:'Suporte ao cliente', nivel:'time',
  objetivo:'Ser a primeira resposta para quem comprou: resolver rápido e não deixar ninguém sem retorno.',
  faz:['Atendimento por WhatsApp, e-mail e plataformas',
       'Dúvidas de acesso, compra e reembolso',
       'Registro e encaminhamento de problemas',
       'Recuperar cliente insatisfeito antes do chargeback',
       'Devolver ao time o que os clientes mais perguntam']
};
var CONSELHO = {
  cargo:'Sócio · Conselho', nivel:'conselho',
  objetivo:'Definir para onde a Astron vai e onde o capital do grupo entra, sem operar o dia a dia.',
  faz:['Direção estratégica do grupo e das frentes',
       'Aprovação de investimentos e de novas empresas',
       'Governança e prestação de contas entre os sócios',
       'Acesso a mercado, parceiros e capital',
       'Escolha e acompanhamento das lideranças']
};
var CRIATIVO = {
  cargo:'Criativo', nivel:'time',
  objetivo:'Criar o que faz a Kognition ser vista e lembrada: conceito, peças e conteúdo com a energia da marca.',
  faz:['Conceito e direção criativa das campanhas',
       'Peças para redes, anúncios e ponto de venda',
       'Conteúdo gravado com creators',
       'Materiais de lançamento e de produto',
       'Manter a identidade da Kognition consistente']
};
function P(base, extra){ var o={}, k; for(k in base) o[k]=base[k]; for(k in extra) o[k]=extra[k]; o.tipo='pessoa'; return o; }

window.FRENTES = {
  astron   : { nome:'Astron',    cor:'#0A0C12', tinta:'#FFFFFF', texto:'#0A0C12' },
  coldclick: { nome:'ColdClick', cor:'#2E5BFF', tinta:'#FFFFFF', texto:'#1D46DE' },
  branding : { nome:'Branding',  cor:'#F26A2E', tinta:'#FFFFFF', texto:'#C24710' },
  devs     : { nome:'DEVS',      cor:'#10B3A0', tinta:'#FFFFFF', texto:'#0A7D70' },
  kognition: { nome:'Kognition', cor:'#B9E51E', tinta:'#0A0C12', texto:'#5A7800' }
};

window.NIVEIS = { conselho:'Conselho', lideranca:'Liderança', time:'Time' };

window.NOS = [

  /* ---------- grupo e conselho ---------- */
  { id:'astron', tipo:'grupo', nome:'Astron', pai:null, frente:'astron',
    cargo:'Grupo',
    resumo:'O grupo que reúne ColdClick, Branding, DEVS e Kognition.',
    objetivo:'Ser a casa das empresas: capital, direção e as áreas que todas usam, para que cada frente cuide só do que sabe fazer.',
    faz:['Direção e capital do grupo','Branding e desenvolvimento compartilhados entre as frentes','Abertura de novas frentes de negócio'] },

  P(CONSELHO,{ id:'gabriel-saraiva', nome:'Gabriel Saraiva', pai:null, frente:'astron', area:'Conselho' }),
  P(CONSELHO,{ id:'rafael-lima',     nome:'Rafael Lima',     pai:null, frente:'astron', area:'Conselho' }),

  /* ================= COLDCLICK ================= */
  { id:'coldclick', tipo:'frente', nome:'ColdClick', pai:'astron', frente:'coldclick',
    cargo:'Frente',
    resumo:'Operação de ofertas digitais: copy, vídeo e tráfego, com suporte, RH e tecnologia próprios.',
    objetivo:'Criar, testar e escalar ofertas de resposta direta, e cuidar de quem compra e de quem entra no time.',
    faz:['Produção de ofertas: copy, edição e tráfego','Suporte ao cliente','Gente e cultura','Tecnologia e onboarding da operação'] },

  P({}, { id:'leonardo', nome:'Leonardo', pai:'coldclick', frente:'coldclick', area:'Direção ColdClick',
    cargo:'Head da ColdClick', nivel:'lideranca',
    objetivo:'Responder pelo resultado da ColdClick inteira: a operação de ofertas rodando, o time andando junto e o número subindo.',
    faz:['Metas e prioridades da operação',
         'Liderança de produção, RH, suporte e tecnologia',
         'Decidir quais ofertas entram, escalam ou saem',
         'Rituais de gestão e acompanhamento dos indicadores',
         'Ponte entre a ColdClick e o conselho da Astron'] }),

  { id:'producao', tipo:'area', nome:'Produção de Ofertas', pai:'leonardo', frente:'coldclick',
    resumo:'O motor da ColdClick: copy escreve, edição vira vídeo, tráfego põe no ar e devolve o número.',
    objetivo:'Fazer a oferta sair do papel e chegar na frente de quem compra, num ciclo curto entre dado e peça nova.',
    faz:['Criativos e VSLs no ritmo dos testes','Páginas e roteiros de venda','Campanhas pagas e escala','Leitura de números que volta para a criação'] },

  { id:'edicao', tipo:'area', nome:'Edição', pai:'producao', frente:'coldclick',
    resumo:'Vídeo que vende: criativos, VSLs e conteúdo.',
    objetivo:'Entregar vídeo pronto para anúncio, no volume e no prazo que o tráfego precisa para testar.',
    faz:['Criativos de anúncio','VSLs','Variações para teste','Biblioteca de material e versões'] },
  P(EDITOR,{ id:'dinho',   nome:'Dinho',   pai:'edicao', frente:'coldclick', area:'Edição' }),
  P(EDITOR,{ id:'maiara',  nome:'Maiara',  pai:'edicao', frente:'coldclick', area:'Edição' }),
  P(EDITOR,{ id:'luiz',    nome:'Luiz',    pai:'edicao', frente:'coldclick', area:'Edição' }),
  P(EDITOR,{ id:'will',    nome:'Will',    pai:'edicao', frente:'coldclick', area:'Edição' }),
  P(EDITOR,{ id:'gabriel', nome:'Gabriel', pai:'edicao', frente:'coldclick', area:'Edição' }),

  { id:'copy', tipo:'area', nome:'Copy', pai:'producao', frente:'coldclick',
    resumo:'As palavras da oferta: roteiro, página e mensagem.',
    objetivo:'Escrever a promessa e o argumento de cada oferta, e reescrever com base no que o número mostra.',
    faz:['Roteiros de VSL e criativos','Páginas de vendas','E-mail e WhatsApp','Ângulos para teste'] },
  P(COPY,{ id:'larissa',     nome:'Larissa',     pai:'copy', frente:'coldclick', area:'Copy' }),
  P(COPY,{ id:'rodrigo',     nome:'Rodrigo',     pai:'copy', frente:'coldclick', area:'Copy' }),
  P(COPY,{ id:'felipe-lara', nome:'Felipe Lara', pai:'copy', frente:'coldclick', area:'Copy' }),
  P(COPY,{ id:'lorenzo',     nome:'Lorenzo',     pai:'copy', frente:'coldclick', area:'Copy' }),

  { id:'trafego', tipo:'area', nome:'Tráfego', pai:'producao', frente:'coldclick',
    resumo:'Mídia paga: põe a oferta no ar e diz o que funciona.',
    objetivo:'Comprar atenção pelo menor custo e transformar cada campanha em aprendizado para a criação.',
    faz:['Campanhas pagas','Testes de criativo e público','Escala','Relatório de métricas'] },
  P({}, { id:'barreto', nome:'Barreto', pai:'trafego', frente:'coldclick', area:'Tráfego',
    cargo:'Gestor de tráfego', nivel:'time',
    objetivo:'Colocar a oferta na frente das pessoas certas pelo menor custo, e dizer com número o que funciona.',
    faz:['Estrutura e gestão das campanhas pagas',
         'Testes de criativo, público e oferta',
         'Leitura diária de CPA, ROAS e CTR',
         'Escalar o que dá resultado e cortar o que não dá',
         'Devolver para copy e edição o que os dados mostram'] }),

  { id:'rh', tipo:'area', nome:'RH', pai:'leonardo', frente:'coldclick',
    resumo:'Gente e cultura: quem entra, como fica e como cresce.',
    objetivo:'Trazer as pessoas certas e manter o time inteiro e andando.',
    faz:['Recrutamento','Integração','Rotinas de pessoal','Clima e desenvolvimento'] },
  P({}, { id:'marina', nome:'Marina', pai:'rh', frente:'coldclick', area:'RH',
    cargo:'Recursos Humanos', nivel:'time',
    objetivo:'Cuidar de quem faz a ColdClick: trazer as pessoas certas, receber bem e manter o time inteiro.',
    faz:['Recrutamento e seleção',
         'Integração de quem chega',
         'Rotinas de pessoal, contratos e benefícios',
         'Clima, feedback e desenvolvimento',
         'Apoio aos líderes nas questões de time'] }),

  { id:'suporte', tipo:'area', nome:'Suporte', pai:'leonardo', frente:'coldclick',
    resumo:'Quem responde o cliente depois da compra.',
    objetivo:'Resolver rápido o que o cliente precisa e proteger a receita de reembolso e chargeback.',
    faz:['Atendimento','Acesso e reembolso','Registro de problemas','Retorno ao time'] },
  P(SUPORTE,{ id:'juliana', nome:'Juliana', pai:'suporte', frente:'coldclick', area:'Suporte' }),
  P(SUPORTE,{ id:'raul',    nome:'Raul',    pai:'suporte', frente:'coldclick', area:'Suporte' }),

  { id:'backend', tipo:'area', nome:'Backend', pai:'leonardo', frente:'coldclick',
    resumo:'O que roda por trás das ofertas: integrações, automações e dados.',
    objetivo:'Manter a operação ligada: checkout, CRM, automações e dados conversando entre si.',
    faz:['Integrações','Automações e webhooks','Banco de dados','Monitoramento'] },
  P({}, { id:'elaine', nome:'Elaine', pai:'backend', frente:'coldclick', area:'Backend',
    cargo:'Desenvolvedora backend', nivel:'time',
    objetivo:'Construir e manter o que roda por trás das ofertas: integrações, automações e dados.',
    faz:['Integrações com checkouts, CRMs e plataformas',
         'Automações e webhooks da operação',
         'Banco de dados e integridade das informações',
         'Monitoramento e correção de falhas',
         'Segurança e controle de acesso'] }),

  { id:'onboarding', tipo:'area', nome:'Onboarding / Dev', pai:'leonardo', frente:'coldclick',
    resumo:'A entrada de quem chega, com a parte técnica pronta.',
    objetivo:'Fazer cliente e parceiro novo começar a operar rápido e sem atrito.',
    faz:['Onboarding','Configuração técnica','Ajustes de front-end','Documentação'] },
  P({}, { id:'thiago-melim', nome:'Thiago Melim', pai:'onboarding', frente:'coldclick', area:'Onboarding / Dev',
    cargo:'Onboarding e desenvolvimento', nivel:'time',
    objetivo:'Fazer quem entra, cliente ou parceiro, começar a operar rápido e sem atrito, com a parte técnica pronta.',
    faz:['Onboarding de novos clientes e parceiros',
         'Configuração de contas, pixels e integrações',
         'Páginas e ajustes de front-end',
         'Documentação dos processos de entrada',
         'Ponte entre o comercial e o time técnico'] }),

  /* ================= BRANDING ================= */
  { id:'branding', tipo:'frente', nome:'Branding', pai:'astron', frente:'branding',
    cargo:'Frente',
    resumo:'A marca do grupo: identidade, sites e o material que ajuda a vender.',
    objetivo:'Dar a cada empresa do grupo uma cara própria e consistente, e pôr essa marca a serviço da venda.',
    faz:['Identidade e sistema de marca das frentes','Sites e landing pages','Material comercial e apresentações'] },

  { id:'sales', tipo:'area', nome:'Sales', pai:'branding', frente:'branding',
    resumo:'Marca aplicada no que fecha negócio: páginas, propostas e apresentações.',
    objetivo:'Transformar a marca em material que vende: o que o comercial e as ofertas usam na frente do cliente.',
    faz:['Páginas de venda','Propostas e apresentações','Peças de campanha','Padrão visual das frentes'] },
  P({}, { id:'jonathan', nome:'Jonathan', pai:'sales', frente:'branding', area:'Sales',
    cargo:'Head de Branding', nivel:'lideranca',
    objetivo:'Responder pela cara de cada empresa do grupo e por tudo que o cliente vê: marca, site, material de venda e apresentação.',
    faz:['Sistema de marca e consistência visual das frentes',
         'Sites, landing pages e produtos digitais',
         'Material de venda e apresentações comerciais',
         'Direção de arte das campanhas',
         'Padrão de design para quem entrar depois'] }),
  P({}, { id:'matheus', nome:'Matheus', pai:'sales', frente:'branding', area:'Sales',
    cargo:'Designer', nivel:'time',
    objetivo:'Dar forma ao que a marca e o comercial precisam: peças, páginas e materiais com acabamento de marca.',
    faz:['Peças para redes e anúncios',
         'Layouts de páginas e apresentações',
         'Aplicação do sistema de marca',
         'Adaptação de peças por formato e canal',
         'Organização da biblioteca de arquivos'] }),

  /* ================= DEVS ================= */
  { id:'devs', tipo:'frente', nome:'DEVS', pai:'astron', frente:'devs',
    cargo:'Frente',
    resumo:'O time de desenvolvimento do grupo: sistemas, automações e produtos digitais.',
    objetivo:'Construir e manter a tecnologia que as frentes usam, sem que cada uma precise de um time próprio.',
    faz:['Sistemas internos e painéis','Automações e integrações','Produtos digitais do grupo'] },

  P({}, { id:'otavio', nome:'Otavio', pai:'devs', frente:'devs', area:'DEVS',
    cargo:'Tech Lead', nivel:'lideranca',
    objetivo:'Responder pelos sistemas do grupo: que funcionem, aguentem volume e saiam no prazo.',
    faz:['Arquitetura e decisões técnicas',
         'Prioridade do backlog e planejamento das entregas',
         'Revisão de código e padrão de qualidade',
         'Estabilidade, desempenho e segurança',
         'Formação técnica do time'] }),
  P({}, { id:'iago', nome:'Iago', pai:'otavio', frente:'devs', area:'DEVS',
    cargo:'Desenvolvedor', nivel:'time',
    objetivo:'Construir as funcionalidades que o grupo usa, do painel interno às automações.',
    faz:['Desenvolvimento de funcionalidades, front e back',
         'Integrações e APIs',
         'Correção de bugs e melhorias',
         'Testes e documentação do que entrega',
         'Apoio às frentes nas demandas técnicas'] }),

  /* ================= KOGNITION ================= */
  { id:'kognition', tipo:'frente', nome:'Kognition', pai:'astron', frente:'kognition',
    cargo:'Frente',
    resumo:'A marca Kognition e o seu hub de creators: criação, relações públicas e tecnologia.',
    objetivo:'Fazer a Kognition ser vista, falada e comprada, com creators no centro da estratégia.',
    faz:['Criação e conteúdo da marca','Relações com creators e imprensa','Loja e plataforma do Creator Hub'] },

  { id:'creative', tipo:'area', nome:'Creative', pai:'kognition', frente:'kognition',
    resumo:'Conceito, peças e conteúdo da marca.',
    objetivo:'Dar à Kognition uma presença que se reconhece de longe.',
    faz:['Campanhas','Peças e conteúdo','Lançamentos'] },
  P(CRIATIVO,{ id:'joao-saraiva', nome:'João Saraiva', pai:'creative', frente:'kognition', area:'Creative' }),
  P(CRIATIVO,{ id:'alexandre',    nome:'Alexandre',    pai:'creative', frente:'kognition', area:'Creative' }),

  { id:'rp', tipo:'area', nome:'Relações Públicas', pai:'kognition', frente:'kognition',
    resumo:'Como a marca é falada: creators, imprensa e parcerias.',
    objetivo:'Pôr a Kognition na boca das pessoas certas.',
    faz:['Creators e influenciadores','Imprensa','Eventos e parcerias'] },
  P({}, { id:'felipe-gresse', nome:'Felipe Gresse', pai:'rp', frente:'kognition', area:'Relações Públicas',
    cargo:'Relações Públicas', nivel:'time',
    objetivo:'Cuidar de como a Kognition é falada: creators, imprensa, eventos e parcerias.',
    faz:['Relacionamento com creators e influenciadores',
         'Assessoria de imprensa e reputação',
         'Parcerias, eventos e ativações',
         'Envio de produto e kits para creators',
         'Acompanhar menções e repercussão da marca'] }),

  { id:'tecnologia', tipo:'area', nome:'Tecnologia', pai:'kognition', frente:'kognition',
    resumo:'A parte digital da marca: loja, Creator Hub e dados.',
    objetivo:'Sustentar a venda online e a plataforma dos creators.',
    faz:['E-commerce','Creator Hub','Dados e relatórios'] },
  P({}, { id:'marcelo', nome:'Marcelo', pai:'tecnologia', frente:'kognition', area:'Tecnologia',
    cargo:'Tecnologia', nivel:'time',
    objetivo:'Sustentar a parte digital da Kognition: loja, Creator Hub e dados dos creators.',
    faz:['E-commerce e integrações de venda',
         'Plataforma do Creator Hub',
         'Rastreamento de vendas e comissões de creators',
         'Dados e relatórios de desempenho',
         'Manutenção e segurança dos sistemas'] })
];
