export type TemplateLayout =
  | 'company'
  | 'restaurant'
  | 'hotel'
  | 'clinic'
  | 'school'
  | 'real-estate'
  | 'portfolio'
  | 'shop'
  | 'beauty'
  | 'barber'
  | 'gym'
  | 'construction'
  | 'legal'
  | 'logistics'
  | 'tourism'
  | 'events'
  | 'ngo'
  | 'agriculture'
  | 'startup'
  | 'resume'

export interface TemplateAction {
  label: string
  kind: 'anchor' | 'whatsapp'
  target?: string
  message?: string
}

export interface TemplateContentItem {
  title: string
  description: string
  kicker?: string
  actionLabel?: string
  actionMessage?: string
}

export interface TemplateContentSection {
  id: string
  eyebrow: string
  title: string
  intro: string
  items: TemplateContentItem[]
}

export interface TemplateNavigationItem {
  label: string
  target: string
}

export interface WebsiteTemplate {
  id: string
  name: string
  category: string
  description: string
  accent: string
  tint: string
  layout: TemplateLayout
  wordmark: string
  heroEyebrow: string
  headline: string
  lead: string
  primaryAction: TemplateAction
  secondaryAction: TemplateAction
  navigation: TemplateNavigationItem[]
  highlights: string[]
  sections: TemplateContentSection[]
  demoNote: string
}

const whatsappAction = (label: string, message: string): TemplateAction => ({ label, kind: 'whatsapp', message })
const anchorAction = (label: string, target: string): TemplateAction => ({ label, kind: 'anchor', target })

// Conteúdo e identidade são demonstrativos. Cada registo alimenta a pré-visualização,
// a página individual e a filtragem do catálogo, mantendo os 20 modelos fáceis de actualizar.
export const templates: WebsiteTemplate[] = [
  {
    id: 'empresa', name: 'Empresa', category: 'Negócios', description: 'Apresente a empresa, a sua oferta e a forma como ajuda os clientes.',
    accent: '#168BFF', tint: '#EAF4FF', layout: 'company', wordmark: 'EMPRESA', heroEyebrow: 'MODELO INSTITUCIONAL',
    headline: 'Uma presença digital à altura do seu próximo passo.',
    lead: 'Explique o que a sua empresa faz, apresente as soluções e transforme visitas em conversas relevantes.',
    primaryAction: anchorAction('Conhecer soluções', 'servicos'),
    secondaryAction: whatsappAction('Falar com a empresa', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Empresa.'),
    navigation: [{ label: 'Soluções', target: 'servicos' }, { label: 'Sobre', target: 'sobre' }],
    highlights: ['Clareza na oferta', 'Confiança na marca', 'Contacto directo'],
    sections: [
      { id: 'servicos', eyebrow: 'O QUE FAZEMOS', title: 'Uma oferta fácil de entender.', intro: 'Organize as soluções da empresa para que cada visitante encontre rapidamente o que procura.', items: [
        { kicker: '01 / ESTRATÉGIA', title: 'Consultoria e orientação', description: 'Explique o problema que resolve e a abordagem que distingue o seu negócio.' },
        { kicker: '02 / SOLUÇÕES', title: 'Serviços em destaque', description: 'Apresente as áreas de actuação com informação clara e directa.' },
        { kicker: '03 / PARCERIA', title: 'Um próximo passo simples', description: 'Facilite o contacto e convide potenciais clientes a iniciar uma conversa.' },
      ] },
      { id: 'sobre', eyebrow: 'SOBRE A EMPRESA', title: 'Da primeira visita à próxima conversa.', intro: 'Um espaço para contar a história, os valores e a experiência da sua equipa — com conteúdo ajustado à sua realidade.', items: [
        { title: 'A sua história', description: 'Partilhe a origem da empresa e o caminho que está a construir.' },
        { title: 'A sua equipa', description: 'Apresente as pessoas e competências que dão vida ao negócio.' },
      ] },
    ],
    demoNote: 'Marca, serviços e textos apresentados como conteúdo demonstrativo.',
  },
  {
    id: 'restaurante', name: 'Restaurante', category: 'Restauração', description: 'Destaque a cozinha, o ambiente e o menu do seu restaurante.',
    accent: '#D76B3E', tint: '#F8E9DE', layout: 'restaurant', wordmark: 'COZINHA', heroEyebrow: 'COZINHA · ENCONTROS · SABOR',
    headline: 'Sabores que pedem para ser descobertos.',
    lead: 'Uma experiência acolhedora para apresentar a cozinha, mostrar o menu e aproximar a sua mesa dos clientes.',
    primaryAction: anchorAction('Explorar o menu', 'menu'),
    secondaryAction: whatsappAction('Conversar com a equipa', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Restaurante.'),
    navigation: [{ label: 'Menu', target: 'menu' }, { label: 'Ambiente', target: 'ambiente' }],
    highlights: ['Menu demonstrativo', 'Identidade gastronómica', 'Contacto rápido'],
    sections: [
      { id: 'menu', eyebrow: 'DA COZINHA', title: 'Uma amostra do menu.', intro: 'Apresente pratos, ingredientes e especialidades. Os itens abaixo são exemplos e devem ser substituídos pelo menu real.', items: [
        { kicker: 'ENTRADA', title: 'Sabores para começar', description: 'Uma selecção leve para abrir a refeição e dar a conhecer a cozinha.' },
        { kicker: 'PRATO PRINCIPAL', title: 'Da tradição à mesa', description: 'Conte a história dos pratos e destaque ingredientes e modos de preparação.' },
        { kicker: 'SOBREMESA', title: 'Um final memorável', description: 'Reserve espaço para as sobremesas e sugestões da casa.' },
      ] },
      { id: 'ambiente', eyebrow: 'A EXPERIÊNCIA', title: 'Mais do que uma refeição.', intro: 'Mostre o ambiente, a hospitalidade e o carácter que tornam cada visita especial.', items: [
        { title: 'O espaço', description: 'Apresente a sala, a esplanada ou os detalhes que definem o local.' },
        { title: 'A equipa', description: 'Dê a conhecer as pessoas que recebem os clientes.' },
      ] },
    ],
    demoNote: 'Menu e restaurante fictícios para demonstração. Não existe sistema de reservas.',
  },
  {
    id: 'hotel', name: 'Hotel', category: 'Hotelaria', description: 'Apresente quartos, espaços e experiências de hospitalidade.',
    accent: '#66836F', tint: '#EAF0E7', layout: 'hotel', wordmark: 'ESTADIA', heroEyebrow: 'HOSPITALIDADE · CONFORTO · PAUSA',
    headline: 'Um lugar para desacelerar.',
    lead: 'Mostre os espaços, os tipos de estadia e os detalhes que ajudam cada hóspede a imaginar a sua visita.',
    primaryAction: anchorAction('Descobrir os espaços', 'estadias'),
    secondaryAction: whatsappAction('Pedir informação', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Hotel.'),
    navigation: [{ label: 'Estadias', target: 'estadias' }, { label: 'Experiência', target: 'experiencia' }],
    highlights: ['Quartos', 'Espaços comuns', 'Informação clara'],
    sections: [
      { id: 'estadias', eyebrow: 'ESPAÇOS DE ESTADIA', title: 'Cada espaço tem a sua atmosfera.', intro: 'Apresente categorias de quartos e comodidades. Os exemplos não representam disponibilidade ou alojamentos reais.', items: [
        { kicker: '01 / DESCANSO', title: 'Quarto acolhedor', description: 'Descreva o ambiente, o conforto e as comodidades incluídas.' },
        { kicker: '02 / MAIS ESPAÇO', title: 'Suite ampla', description: 'Destaque áreas, detalhes e vantagens de cada categoria.' },
        { kicker: '03 / CONVÍVIO', title: 'Espaços partilhados', description: 'Mostre áreas comuns, jardins e locais de encontro.' },
      ] },
      { id: 'experiencia', eyebrow: 'A EXPERIÊNCIA', title: 'Uma estadia pensada ao detalhe.', intro: 'Use esta secção para apresentar o conceito de hospitalidade, a localização real e os serviços confirmados do hotel.', items: [
        { title: 'Recepção próxima', description: 'Explique como a equipa acolhe e acompanha os hóspedes.' },
        { title: 'Informação útil', description: 'Inclua indicações e condições validadas pela sua equipa.' },
      ] },
    ],
    demoNote: 'Demonstração visual. Não há disponibilidade, reservas ou pagamentos online.',
  },
  {
    id: 'clinica', name: 'Clínica', category: 'Saúde', description: 'Organize especialidades, equipa e informação de atendimento.',
    accent: '#348E8C', tint: '#E6F3F1', layout: 'clinic', wordmark: 'CUIDAR', heroEyebrow: 'SAÚDE · PROXIMIDADE · CUIDADO',
    headline: 'Cuidado atento, perto de si.',
    lead: 'Uma presença clara e tranquila para apresentar a clínica, as especialidades e os canais de contacto.',
    primaryAction: anchorAction('Ver especialidades', 'especialidades'),
    secondaryAction: whatsappAction('Falar com a clínica', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Clínica.'),
    navigation: [{ label: 'Especialidades', target: 'especialidades' }, { label: 'Atendimento', target: 'atendimento' }],
    highlights: ['Especialidades', 'Equipa clínica', 'Contacto directo'],
    sections: [
      { id: 'especialidades', eyebrow: 'ÁREAS DE CUIDADO', title: 'Informação que transmite confiança.', intro: 'Apresente as especialidades disponíveis na sua clínica com conteúdo validado pelos profissionais responsáveis.', items: [
        { title: 'Medicina geral', description: 'Explique os cuidados e consultas disponíveis na unidade.' },
        { title: 'Saúde familiar', description: 'Organize informação para diferentes fases e necessidades.' },
        { title: 'Cuidados especializados', description: 'Dê visibilidade às especialidades confirmadas pela clínica.' },
      ] },
      { id: 'atendimento', eyebrow: 'COMO AJUDAMOS', title: 'Acompanhamento com clareza.', intro: 'Indique os passos de atendimento, os contactos e os documentos necessários, sempre de acordo com a prática real da clínica.', items: [
        { title: 'Informar', description: 'Encontre informação sobre serviços e formas de contacto.' },
        { title: 'Conversar', description: 'Contacte a equipa pelo WhatsApp para esclarecer questões.' },
      ] },
    ],
    demoNote: 'Conteúdo clínico demonstrativo. Validar todos os dados com profissionais de saúde; não há marcações online.',
  },
  {
    id: 'escola', name: 'Escola', category: 'Educação', description: 'Apresente programas, níveis de ensino e a proposta educativa.',
    accent: '#426BC5', tint: '#EEF2FC', layout: 'school', wordmark: 'APRENDER', heroEyebrow: 'EDUCAÇÃO · CURIOSIDADE · FUTURO',
    headline: 'Aprender abre novos caminhos.',
    lead: 'Organize níveis de ensino, programas e informação para famílias num espaço digital acessível.',
    primaryAction: anchorAction('Explorar programas', 'programas'),
    secondaryAction: whatsappAction('Pedir informações', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Escola.'),
    navigation: [{ label: 'Programas', target: 'programas' }, { label: 'Método', target: 'metodo' }],
    highlights: ['Programas', 'Método de ensino', 'Informação para famílias'],
    sections: [
      { id: 'programas', eyebrow: 'CAMINHOS DE APRENDIZAGEM', title: 'Cada etapa merece espaço.', intro: 'Apresente os níveis de ensino e programas realmente oferecidos pela instituição.', items: [
        { kicker: 'PRIMEIROS PASSOS', title: 'Descobrir e explorar', description: 'Uma área para descrever a etapa inicial de aprendizagem.' },
        { kicker: 'CONSOLIDAR', title: 'Aprender com confiança', description: 'Explique objectivos e conteúdos adequados ao nível.' },
        { kicker: 'AVANÇAR', title: 'Preparar novos desafios', description: 'Destaque programas e actividades de aprofundamento.' },
      ] },
      { id: 'metodo', eyebrow: 'A NOSSA ABORDAGEM', title: 'Aprendizagem com propósito.', intro: 'Descreva a filosofia pedagógica e os recursos educativos próprios da escola, sem promessas genéricas.', items: [
        { title: 'Acompanhar', description: 'Mostre como educadores e famílias podem colaborar.' },
        { title: 'Participar', description: 'Partilhe actividades, comunicados e formas de contacto.' },
      ] },
    ],
    demoNote: 'Escola, programas e conteúdos são demonstrativos. Inscrições e pagamentos não são processados nesta página.',
  },
  {
    id: 'imobiliaria', name: 'Imobiliária', category: 'Imobiliário', description: 'Destaque imóveis, empreendimentos e serviços imobiliários.',
    accent: '#B68B60', tint: '#F3EEE7', layout: 'real-estate', wordmark: 'ESPAÇO', heroEyebrow: 'ESPAÇOS · PROJECTOS · POSSIBILIDADES',
    headline: 'Encontre espaço para o que vem a seguir.',
    lead: 'Uma montra editorial para apresentar imóveis, empreendimentos e serviços com informação organizada.',
    primaryAction: anchorAction('Explorar imóveis-modelo', 'imoveis'),
    secondaryAction: whatsappAction('Pedir informações', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Imobiliária.'),
    navigation: [{ label: 'Imóveis', target: 'imoveis' }, { label: 'Serviços', target: 'servico' }],
    highlights: ['Imóveis em destaque', 'Pesquisa visual', 'Contacto com consultor'],
    sections: [
      { id: 'imoveis', eyebrow: 'SELECÇÃO DEMONSTRATIVA', title: 'Espaços com diferentes possibilidades.', intro: 'Use cartões de imóveis com fotografias, localização e dados confirmados. Estes exemplos não são anúncios reais.', items: [
        { kicker: 'CONCEITO 01', title: 'Apartamento contemporâneo', description: 'Destaque tipologia, áreas e localização quando os dados reais estiverem disponíveis.' },
        { kicker: 'CONCEITO 02', title: 'Moradia familiar', description: 'Apresente as divisões, os acabamentos e os pontos de interesse próximos.' },
        { kicker: 'CONCEITO 03', title: 'Espaço comercial', description: 'Indique áreas, condições e usos previstos para o imóvel.' },
      ] },
      { id: 'servico', eyebrow: 'APOIO IMOBILIÁRIO', title: 'Da descoberta ao contacto.', intro: 'Descreva os serviços de consultoria, mediação e acompanhamento realmente prestados pela sua equipa.', items: [
        { title: 'Comprar ou arrendar', description: 'Explique como a equipa pode ajudar em cada etapa.' },
        { title: 'Anunciar um imóvel', description: 'Apresente o processo para proprietários interessados.' },
      ] },
    ],
    demoNote: 'Imóveis e anúncios são fictícios. Não há pesquisa em bases de dados, disponibilidade ou reservas.',
  },
  {
    id: 'portfolio-pessoal', name: 'Portfólio pessoal', category: 'Criativo', description: 'Apresente percurso, competências e projectos de um profissional.',
    accent: '#C6F15D', tint: '#1E2421', layout: 'portfolio', wordmark: 'PORTFÓLIO', heroEyebrow: 'DESIGN · IDEIAS · TRABALHO',
    headline: 'Ideias cuidadas. Trabalho com intenção.',
    lead: 'Um portfólio pessoal com espaço para contar o seu percurso e mostrar projectos seleccionados.',
    primaryAction: anchorAction('Ver projectos demonstrativos', 'trabalhos'),
    secondaryAction: whatsappAction('Falar com o profissional', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Portfólio pessoal.'),
    navigation: [{ label: 'Projectos', target: 'trabalhos' }, { label: 'Percurso', target: 'perfil' }],
    highlights: ['Projectos', 'Percurso profissional', 'Contacto'],
    sections: [
      { id: 'trabalhos', eyebrow: 'SELECÇÃO DE TRABALHO', title: 'Projectos que contam uma história.', intro: 'Substitua estes estudos demonstrativos por trabalhos autorizados e descrições verificáveis.', items: [
        { kicker: 'ESTUDO 01', title: 'Sistema de identidade', description: 'Apresente o desafio, o seu papel e as decisões de design.' },
        { kicker: 'ESTUDO 02', title: 'Experiência digital', description: 'Mostre o processo, os ecrãs e os resultados que pode comprovar.' },
        { kicker: 'ESTUDO 03', title: 'Exploração visual', description: 'Inclua projectos pessoais e experimentações devidamente identificadas.' },
      ] },
      { id: 'perfil', eyebrow: 'SOBRE O PROFISSIONAL', title: 'Um percurso em constante construção.', intro: 'Conte quem é, quais são as suas competências e que tipo de colaboração procura.', items: [
        { title: 'Competências', description: 'Organize áreas de domínio, ferramentas e especialidades.' },
        { title: 'Experiência', description: 'Adicione funções e datas apenas quando estiverem confirmadas.' },
      ] },
    ],
    demoNote: 'Projectos e perfil são placeholders conceptuais; não representam trabalhos de clientes.',
  },
  {
    id: 'loja-online', name: 'Loja online', category: 'Comércio', description: 'Mostre produtos e facilite pedidos de informação pelo WhatsApp.',
    accent: '#8465C6', tint: '#F0ECF8', layout: 'shop', wordmark: 'COLECÇÃO', heroEyebrow: 'PRODUTOS · COLECÇÕES · DESCOBERTA',
    headline: 'Peças escolhidas para o seu dia a dia.',
    lead: 'Uma montra digital para apresentar colecções, destacar produtos e orientar o cliente para um contacto directo.',
    primaryAction: anchorAction('Ver produtos demonstrativos', 'colecao'),
    secondaryAction: whatsappAction('Pedir informações', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Loja online.'),
    navigation: [{ label: 'Colecção', target: 'colecao' }, { label: 'Como funciona', target: 'detalhes' }],
    highlights: ['Catálogo visual', 'Detalhes do produto', 'Pedido via WhatsApp'],
    sections: [
      { id: 'colecao', eyebrow: 'PRODUTOS DEMONSTRATIVOS', title: 'Uma colecção para explorar.', intro: 'Apresente produtos, materiais, tamanhos e informação de entrega. Os artigos abaixo são apenas exemplos.', items: [
        { kicker: 'DESTAQUE', title: 'Peça essencial 01', description: 'Inclua fotografias reais, variantes e detalhes do produto.', actionLabel: 'Consultar produto', actionMessage: 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Loja online, incluindo uma apresentação da Peça essencial 01.' },
        { kicker: 'NOVA COLECÇÃO', title: 'Produto em destaque', description: 'Explique os materiais, a utilização e os cuidados recomendados.', actionLabel: 'Consultar produto', actionMessage: 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Loja online, incluindo uma apresentação do Produto em destaque.' },
        { kicker: 'ESCOLHA DA CASA', title: 'Artigo seleccionado', description: 'Dê contexto à selecção e ajude o cliente a fazer uma escolha informada.', actionLabel: 'Consultar produto', actionMessage: 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Loja online, incluindo uma apresentação do Artigo seleccionado.' },
      ] },
      { id: 'detalhes', eyebrow: 'COMPRA INFORMADA', title: 'Informação antes de decidir.', intro: 'Explique entregas, trocas e condições reais. Esta demonstração não inclui carrinho, pagamentos ou processamento de encomendas.', items: [
        { title: 'Detalhes claros', description: 'Apresente medidas, composição e disponibilidade confirmada.' },
        { title: 'Contacto directo', description: 'Use o WhatsApp para perguntas sobre cada artigo.' },
      ] },
    ],
    demoNote: 'Catálogo conceptual. Não há carrinho, checkout, pagamentos nem registo de encomendas.',
  },
  {
    id: 'salao-beleza', name: 'Salão de beleza', category: 'Beleza', description: 'Destaque serviços de beleza, ambiente e cuidados pessoais.',
    accent: '#C97894', tint: '#F7EAF0', layout: 'beauty', wordmark: 'CUIDADO', heroEyebrow: 'BELEZA · BEM-ESTAR · EXPRESSÃO',
    headline: 'Um momento para cuidar de si.',
    lead: 'Um espaço digital elegante para mostrar serviços, ambiente e a atenção que distingue o seu salão.',
    primaryAction: anchorAction('Conhecer serviços', 'servicos'),
    secondaryAction: whatsappAction('Conversar com o salão', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Salão de beleza.'),
    navigation: [{ label: 'Serviços', target: 'servicos' }, { label: 'O espaço', target: 'espaco' }],
    highlights: ['Serviços', 'Ambiente', 'Contacto directo'],
    sections: [
      { id: 'servicos', eyebrow: 'CUIDADOS E SERVIÇOS', title: 'Cuidados para diferentes estilos.', intro: 'Apresente a oferta real do salão, os produtos utilizados e as condições de cada serviço.', items: [
        { title: 'Cabelo e styling', description: 'Descreva cortes, penteados e cuidados capilares disponíveis.' },
        { title: 'Tratamentos', description: 'Apresente os tratamentos e os produtos confirmados pela equipa.' },
        { title: 'Unhas e detalhe', description: 'Dê visibilidade aos serviços complementares do salão.' },
      ] },
      { id: 'espaco', eyebrow: 'O ESPAÇO', title: 'Uma experiência com identidade.', intro: 'Mostre o ambiente do salão e apresente a equipa responsável pelos cuidados.', items: [
        { title: 'Ambiente acolhedor', description: 'Use fotografias próprias do espaço e dos detalhes da marca.' },
        { title: 'Equipa profissional', description: 'Apresente as especialidades e os percursos da equipa.' },
      ] },
    ],
    demoNote: 'Serviços e espaço demonstrativos. Não existe agenda ou sistema de marcação nesta demonstração.',
  },
  {
    id: 'barbearia', name: 'Barbearia', category: 'Beleza', description: 'Comunique serviços, estilo e identidade da sua barbearia.',
    accent: '#B47445', tint: '#EFE7DF', layout: 'barber', wordmark: 'BARBEARIA', heroEyebrow: 'CORTE · CUIDADO · PERSONALIDADE',
    headline: 'Clássicos bem executados. Estilo à sua maneira.',
    lead: 'Uma página com carácter para mostrar os serviços, a equipa e o ambiente da barbearia.',
    primaryAction: anchorAction('Ver serviços', 'servicos'),
    secondaryAction: whatsappAction('Falar com a barbearia', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Barbearia.'),
    navigation: [{ label: 'Serviços', target: 'servicos' }, { label: 'A barbearia', target: 'estilo' }],
    highlights: ['Cortes', 'Barba', 'Estilo próprio'],
    sections: [
      { id: 'servicos', eyebrow: 'NO CADEIRÃO', title: 'Serviços com atenção ao detalhe.', intro: 'Descreva os serviços e os cuidados que a sua equipa efectivamente oferece.', items: [
        { kicker: 'CORTE', title: 'Corte clássico', description: 'Explique as opções de corte e como preparar a visita.' },
        { kicker: 'BARBA', title: 'Barba e acabamento', description: 'Apresente os cuidados e as técnicas disponíveis.' },
        { kicker: 'CUIDADO', title: 'Ritual completo', description: 'Destaque combinações de serviços confirmadas pela barbearia.' },
      ] },
      { id: 'estilo', eyebrow: 'A BARBEARIA', title: 'Um espaço com personalidade.', intro: 'Conte a história do espaço, apresente os barbeiros e mostre o ambiente.', items: [
        { title: 'Identidade', description: 'Mostre o que inspira o estilo da barbearia.' },
        { title: 'A equipa', description: 'Apresente quem recebe e cuida de cada cliente.' },
      ] },
    ],
    demoNote: 'Serviços e barbearia demonstrativos. Não há agenda ou marcação online.',
  },
  {
    id: 'ginasio', name: 'Ginásio', category: 'Desporto', description: 'Apresente modalidades, espaços e informação sobre a equipa.',
    accent: '#B4E64A', tint: '#EAF0DD', layout: 'gym', wordmark: 'MOVIMENTO', heroEyebrow: 'FORÇA · MOVIMENTO · CONSISTÊNCIA',
    headline: 'Movimento que se torna hábito.',
    lead: 'Uma presença enérgica para apresentar modalidades, espaços e formas de contacto com o ginásio.',
    primaryAction: anchorAction('Explorar modalidades', 'modalidades'),
    secondaryAction: whatsappAction('Pedir informações', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Ginásio.'),
    navigation: [{ label: 'Modalidades', target: 'modalidades' }, { label: 'Abordagem', target: 'abordagem' }],
    highlights: ['Modalidades', 'Espaços', 'Acompanhamento'],
    sections: [
      { id: 'modalidades', eyebrow: 'FORMAS DE TREINAR', title: 'Encontre o movimento certo.', intro: 'Dê a conhecer as aulas e modalidades confirmadas pelo ginásio.', items: [
        { kicker: 'FORÇA', title: 'Treino de força', description: 'Descreva as opções, os equipamentos e a orientação disponíveis.' },
        { kicker: 'ENERGIA', title: 'Condicionamento', description: 'Explique os formatos de treino e para quem são indicados.' },
        { kicker: 'EQUILÍBRIO', title: 'Mobilidade e recuperação', description: 'Apresente actividades de mobilidade e recuperação.' },
      ] },
      { id: 'abordagem', eyebrow: 'A ABORDAGEM', title: 'Evolução com acompanhamento.', intro: 'Conte como os profissionais apoiam os membros e quais são as condições reais de adesão.', items: [
        { title: 'Orientação', description: 'Apresente a equipa e as qualificações verificáveis.' },
        { title: 'Espaço', description: 'Mostre as instalações com fotografias próprias e actuais.' },
      ] },
    ],
    demoNote: 'Modalidades e instalações demonstrativas. Não há adesão, pagamentos ou acompanhamento digital nesta página.',
  },
  {
    id: 'construcao-civil', name: 'Construção civil', category: 'Construção', description: 'Mostre áreas de actuação, processos e projectos conceptuais.',
    accent: '#DB7737', tint: '#F2E8DC', layout: 'construction', wordmark: 'ESTRUTURA', heroEyebrow: 'PROJECTO · OBRA · CONFIANÇA',
    headline: 'Bases fortes. Espaços com futuro.',
    lead: 'Uma apresentação robusta para explicar competências, processos e soluções na área da construção.',
    primaryAction: anchorAction('Ver áreas de actuação', 'atuacao'),
    secondaryAction: whatsappAction('Falar sobre um projecto', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Construção civil.'),
    navigation: [{ label: 'Actuação', target: 'atuacao' }, { label: 'Processo', target: 'processo' }],
    highlights: ['Áreas de actuação', 'Processo de trabalho', 'Projectos conceptuais'],
    sections: [
      { id: 'atuacao', eyebrow: 'O QUE CONSTRUÍMOS', title: 'Competência em cada etapa.', intro: 'Apresente os serviços de construção, reabilitação e acompanhamento realmente prestados.', items: [
        { title: 'Construção', description: 'Explique os tipos de obra e os padrões de execução da empresa.' },
        { title: 'Reabilitação', description: 'Mostre como são planeadas intervenções em espaços existentes.' },
        { title: 'Fiscalização', description: 'Destaque serviços de coordenação quando efectivamente disponíveis.' },
      ] },
      { id: 'processo', eyebrow: 'COMO TRABALHAMOS', title: 'Um processo com etapas claras.', intro: 'Descreva o processo real desde o primeiro levantamento até à entrega.', items: [
        { kicker: '01', title: 'Levantamento', description: 'Compreender o espaço, os objectivos e os requisitos.' },
        { kicker: '02', title: 'Planeamento', description: 'Definir escopo, prioridades e próximos passos.' },
        { kicker: '03', title: 'Execução', description: 'Acompanhar o desenvolvimento e comunicar a evolução.' },
      ] },
    ],
    demoNote: 'Obras e imagens de projecto não são trabalhos de clientes; usar apenas referências autorizadas.',
  },
  {
    id: 'escritorio-juridico', name: 'Escritório jurídico', category: 'Serviços profissionais', description: 'Apresente áreas de prática, equipa e canais de contacto jurídico.',
    accent: '#9D8754', tint: '#F0EDE5', layout: 'legal', wordmark: 'JURÍDICO', heroEyebrow: 'DIREITO · RIGOR · PROXIMIDADE',
    headline: 'Orientação jurídica com clareza.',
    lead: 'Uma presença sóbria para apresentar áreas de prática, profissionais e informação de contacto.',
    primaryAction: anchorAction('Ver áreas de prática', 'areas'),
    secondaryAction: whatsappAction('Pedir contacto', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Escritório jurídico.'),
    navigation: [{ label: 'Áreas', target: 'areas' }, { label: 'Abordagem', target: 'abordagem' }],
    highlights: ['Áreas de prática', 'Equipa', 'Contacto confidencial'],
    sections: [
      { id: 'areas', eyebrow: 'ÁREAS DE PRÁTICA', title: 'Informação jurídica organizada.', intro: 'Descreva apenas áreas e serviços confirmados pelos profissionais responsáveis.', items: [
        { title: 'Direito empresarial', description: 'Informação demonstrativa sobre apoio jurídico a empresas.' },
        { title: 'Direito civil', description: 'Apresente os temas e serviços de natureza civil da equipa.' },
        { title: 'Direito laboral', description: 'Explique como os profissionais apoiam questões laborais.' },
      ] },
      { id: 'abordagem', eyebrow: 'A ABORDAGEM', title: 'Rigor na análise. Clareza na comunicação.', intro: 'Apresente o método de trabalho, a equipa e as condições de atendimento.', items: [
        { title: 'Compreender', description: 'Conheça o contexto e os objectivos de cada consulta.' },
        { title: 'Orientar', description: 'Explique os próximos passos directamente com um profissional.' },
      ] },
    ],
    demoNote: 'Conteúdo jurídico demonstrativo; não constitui aconselhamento jurídico nem substitui consulta profissional.',
  },
  {
    id: 'transportes-logistica', name: 'Transportes e logística', category: 'Logística', description: 'Explique serviços de transporte, distribuição e operação logística.',
    accent: '#3483B7', tint: '#E5F0F5', layout: 'logistics', wordmark: 'EM MOVIMENTO', heroEyebrow: 'TRANSPORTE · OPERAÇÃO · LIGAÇÃO',
    headline: 'A sua operação, em movimento.',
    lead: 'Organize serviços de transporte e logística com percursos, etapas e contactos apresentados com clareza.',
    primaryAction: anchorAction('Conhecer soluções', 'solucoes'),
    secondaryAction: whatsappAction('Falar com a equipa', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Transportes e logística.'),
    navigation: [{ label: 'Soluções', target: 'solucoes' }, { label: 'Fluxo', target: 'fluxo' }],
    highlights: ['Transporte', 'Distribuição', 'Contacto operacional'],
    sections: [
      { id: 'solucoes', eyebrow: 'SERVIÇOS LOGÍSTICOS', title: 'Soluções para diferentes operações.', intro: 'Apresente os serviços, zonas cobertas e condições confirmadas pela empresa.', items: [
        { title: 'Transporte de carga', description: 'Descreva tipos de carga, dimensões e requisitos aceites.' },
        { title: 'Distribuição', description: 'Explique a cobertura e os formatos de distribuição disponíveis.' },
        { title: 'Apoio logístico', description: 'Dê a conhecer os serviços complementares da operação.' },
      ] },
      { id: 'fluxo', eyebrow: 'DO PEDIDO À ENTREGA', title: 'Etapas bem comunicadas.', intro: 'Explique como os clientes podem solicitar informação e acompanhar a comunicação da equipa.', items: [
        { kicker: '01', title: 'Partilhar requisitos', description: 'Indique origem, destino e detalhes relevantes do pedido.' },
        { kicker: '02', title: 'Alinhar operação', description: 'Confirme condições directamente com a equipa.' },
        { kicker: '03', title: 'Receber acompanhamento', description: 'Comunique pelos canais disponibilizados pela empresa.' },
      ] },
    ],
    demoNote: 'Não há rastreio de cargas, cotação automática ou consulta de encomendas nesta demonstração.',
  },
  {
    id: 'agencia-turismo', name: 'Agência de turismo', category: 'Turismo', description: 'Apresente destinos, experiências e serviços de turismo.',
    accent: '#2B91A4', tint: '#E6F2F1', layout: 'tourism', wordmark: 'DESCOBRIR', heroEyebrow: 'DESTINOS · CULTURA · DESCOBERTA',
    headline: 'Descubra novos lugares ao seu ritmo.',
    lead: 'Uma montra inspiradora para apresentar destinos e experiências com informação preparada pela sua agência.',
    primaryAction: anchorAction('Explorar destinos', 'destinos'),
    secondaryAction: whatsappAction('Pedir informações', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Agência de turismo.'),
    navigation: [{ label: 'Destinos', target: 'destinos' }, { label: 'Experiências', target: 'experiencias' }],
    highlights: ['Destinos', 'Roteiros', 'Contacto directo'],
    sections: [
      { id: 'destinos', eyebrow: 'LUGARES PARA DESCOBRIR', title: 'Uma viagem começa com uma ideia.', intro: 'Apresente destinos e informações verificadas. Os exemplos servem apenas para mostrar a estrutura do modelo.', items: [
        { kicker: 'CONCEITO 01', title: 'Paisagens naturais', description: 'Inclua região, melhor época e informação prática confirmada.' },
        { kicker: 'CONCEITO 02', title: 'Cultura e património', description: 'Dê contexto às experiências culturais e às comunidades locais.' },
        { kicker: 'CONCEITO 03', title: 'Escapada costeira', description: 'Apresente actividades e detalhes reais de cada destino.' },
      ] },
      { id: 'experiencias', eyebrow: 'EXPERIÊNCIAS', title: 'Roteiros com contexto.', intro: 'Descreva opções de roteiro e condições da agência. Nenhuma viagem ou disponibilidade é oferecida nesta demonstração.', items: [
        { title: 'Roteiro personalizado', description: 'Explique como a equipa pode ajudar a planear uma experiência.' },
        { title: 'Informação de viagem', description: 'Partilhe documentos, condições e recomendações actualizadas.' },
      ] },
    ],
    demoNote: 'Destinos e roteiros são demonstrativos. Não existem reservas, pagamentos ou confirmação de disponibilidade.',
  },
  {
    id: 'eventos', name: 'Eventos', category: 'Eventos', description: 'Promova eventos, serviços de organização e informação para participantes.',
    accent: '#C2548B', tint: '#F5E8EF', layout: 'events', wordmark: 'MOMENTO', heroEyebrow: 'ENCONTROS · PRODUÇÃO · MEMÓRIAS',
    headline: 'Momentos pensados para reunir pessoas.',
    lead: 'Uma página de impacto para apresentar eventos, serviços de produção e informação útil para participantes.',
    primaryAction: anchorAction('Conhecer formatos', 'formatos'),
    secondaryAction: whatsappAction('Conversar sobre um evento', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Eventos.'),
    navigation: [{ label: 'Formatos', target: 'formatos' }, { label: 'Organização', target: 'organizacao' }],
    highlights: ['Eventos sociais', 'Eventos empresariais', 'Produção'],
    sections: [
      { id: 'formatos', eyebrow: 'O QUE PODEMOS ORGANIZAR', title: 'Cada ocasião merece um plano.', intro: 'Apresente os formatos de evento que a sua equipa realmente produz.', items: [
        { title: 'Encontros empresariais', description: 'Apresente reuniões, conferências e encontros profissionais.' },
        { title: 'Celebrações', description: 'Mostre opções de organização para ocasiões especiais.' },
        { title: 'Programação cultural', description: 'Dê visibilidade a eventos culturais e comunitários.' },
      ] },
      { id: 'organizacao', eyebrow: 'PRODUÇÃO E DETALHE', title: 'Do conceito ao dia do evento.', intro: 'Explique o processo de produção e as responsabilidades da equipa.', items: [
        { kicker: '01', title: 'Alinhar a ideia', description: 'Defina objectivos, público e formato do encontro.' },
        { kicker: '02', title: 'Preparar o plano', description: 'Organize local, fornecedores e comunicação.' },
        { kicker: '03', title: 'Acompanhar a produção', description: 'Descreva como a equipa coordena a execução.' },
      ] },
    ],
    demoNote: 'Eventos e agenda são demonstrativos. Não há venda de bilhetes ou inscrição nesta página.',
  },
  {
    id: 'ong', name: 'ONG', category: 'Impacto social', description: 'Comunique missão, iniciativas e formas de participação de uma ONG.',
    accent: '#4D8667', tint: '#EAF1E8', layout: 'ngo', wordmark: 'COMUNIDADE', heroEyebrow: 'MISSÃO · COMUNIDADE · ACÇÃO',
    headline: 'Uma missão que cresce com a comunidade.',
    lead: 'Apresente a causa, as iniciativas e as formas de participação sem perder clareza e transparência.',
    primaryAction: anchorAction('Conhecer iniciativas', 'iniciativas'),
    secondaryAction: whatsappAction('Falar sobre participação', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo ONG e as possibilidades de participação.'),
    navigation: [{ label: 'Iniciativas', target: 'iniciativas' }, { label: 'Participar', target: 'participar' }],
    highlights: ['Missão', 'Iniciativas', 'Participação'],
    sections: [
      { id: 'iniciativas', eyebrow: 'ONDE ACTUAMOS', title: 'Iniciativas com foco na comunidade.', intro: 'Explique os programas reais, os parceiros confirmados e os objectivos de cada acção.', items: [
        { title: 'Educação e oportunidades', description: 'Descreva iniciativas de aprendizagem e apoio comunitário.' },
        { title: 'Bem-estar local', description: 'Apresente programas e serviços que a organização efectivamente realiza.' },
        { title: 'Ambiente e sustentabilidade', description: 'Mostre acções e formas de participação verificáveis.' },
      ] },
      { id: 'participar', eyebrow: 'FAÇA PARTE', title: 'A participação começa com informação.', intro: 'Apresente formas confirmadas de voluntariado, parceria e contacto. Doações não são processadas nesta demonstração.', items: [
        { title: 'Voluntariado', description: 'Explique requisitos, disponibilidade e processo de contacto.' },
        { title: 'Parcerias', description: 'Indique os canais para organizações interessadas em colaborar.' },
      ] },
    ],
    demoNote: 'Missão e iniciativas são demonstrativas. Não são apresentados resultados, doações ou parcerias fictícias.',
  },
  {
    id: 'agricultura', name: 'Agricultura', category: 'Agricultura', description: 'Mostre produção, origem e soluções de uma empresa agrícola.',
    accent: '#648747', tint: '#EEF2E3', layout: 'agriculture', wordmark: 'TERRA', heroEyebrow: 'TERRA · PRODUÇÃO · FUTURO',
    headline: 'Valor que nasce da terra.',
    lead: 'Uma presença natural para apresentar culturas, práticas e produtos agrícolas da sua operação.',
    primaryAction: anchorAction('Conhecer a produção', 'producao'),
    secondaryAction: whatsappAction('Pedir informações', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Agricultura.'),
    navigation: [{ label: 'Produção', target: 'producao' }, { label: 'Cadeia de valor', target: 'cadeia' }],
    highlights: ['Culturas', 'Produção', 'Contacto comercial'],
    sections: [
      { id: 'producao', eyebrow: 'CULTURAS E PRODUTOS', title: 'Da produção à apresentação.', intro: 'Dê a conhecer os produtos, as épocas e os métodos efectivamente utilizados.', items: [
        { title: 'Culturas sazonais', description: 'Actualize as culturas e os períodos de colheita confirmados.' },
        { title: 'Produtos transformados', description: 'Apresente origem, composição e condições de comercialização.' },
        { title: 'Produção local', description: 'Conte a história da exploração e da comunidade envolvida.' },
      ] },
      { id: 'cadeia', eyebrow: 'A CADEIA DE VALOR', title: 'Informação que aproxima parceiros.', intro: 'Explique processos de fornecimento, distribuição e contacto comercial com dados reais.', items: [
        { title: 'Práticas agrícolas', description: 'Partilhe técnicas e compromissos verificáveis.' },
        { title: 'Parcerias comerciais', description: 'Indique como compradores podem conversar com a equipa.' },
      ] },
    ],
    demoNote: 'Culturas e produtos demonstrativos. Substituir por informação agrícola confirmada.',
  },
  {
    id: 'startup-tecnologica', name: 'Startup tecnológica', category: 'Tecnologia', description: 'Apresente produto digital, funcionalidades e proposta de valor.',
    accent: '#6374EC', tint: '#EDEFFD', layout: 'startup', wordmark: 'PRODUTO', heroEyebrow: 'TECNOLOGIA · PRODUTO · EVOLUÇÃO',
    headline: 'Tecnologia que simplifica o trabalho.',
    lead: 'Apresente o produto, explique como ajuda e mostre funcionalidades sem depender de promessas vagas.',
    primaryAction: anchorAction('Explorar o produto', 'produto'),
    secondaryAction: whatsappAction('Falar com a equipa', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Startup tecnológica.'),
    navigation: [{ label: 'Produto', target: 'produto' }, { label: 'Funcionalidades', target: 'funcionalidades' }],
    highlights: ['Proposta de valor', 'Funcionalidades', 'Contacto'],
    sections: [
      { id: 'produto', eyebrow: 'PRODUTO DEMONSTRATIVO', title: 'Uma ideia explicada com clareza.', intro: 'Use este espaço para mostrar o problema, a abordagem e as pessoas para quem o produto foi pensado.', items: [
        { title: 'Compreender', description: 'Apresente o desafio que a solução pretende resolver.' },
        { title: 'Organizar', description: 'Mostre os fluxos e as tarefas que o produto pretende simplificar.' },
        { title: 'Evoluir', description: 'Explique a visão do produto sem apresentar resultados não comprovados.' },
      ] },
      { id: 'funcionalidades', eyebrow: 'FUNCIONALIDADES', title: 'Uma interface fácil de explorar.', intro: 'A demonstração visual abaixo é estática. A implementação real de funcionalidades deve ser definida numa fase futura.', items: [
        { title: 'Painel de trabalho', description: 'Uma visão resumida para organizar tarefas e prioridades.' },
        { title: 'Colaboração', description: 'Uma área conceptual para partilhar informação com a equipa.' },
      ] },
    ],
    demoNote: 'Interface ilustrativa, sem autenticação, base de dados, processamento ou funcionalidades de backend.',
  },
  {
    id: 'curriculo-digital', name: 'Currículo digital', category: 'Carreira', description: 'Organize experiência, competências e formação num perfil profissional.',
    accent: '#5975AD', tint: '#EDF1F7', layout: 'resume', wordmark: 'PERFIL', heroEyebrow: 'PERCURSO · COMPETÊNCIAS · CONTACTO',
    headline: 'O seu percurso, apresentado com clareza.',
    lead: 'Um currículo digital fácil de percorrer, com espaço para experiência, formação e competências.',
    primaryAction: anchorAction('Ver percurso', 'percurso'),
    secondaryAction: whatsappAction('Contactar o profissional', 'Olá, ANGOBOT DIGITAL AO! Gostaria de solicitar um orçamento para desenvolver um website com o modelo Currículo digital.'),
    navigation: [{ label: 'Percurso', target: 'percurso' }, { label: 'Competências', target: 'competencias' }],
    highlights: ['Experiência', 'Formação', 'Competências'],
    sections: [
      { id: 'percurso', eyebrow: 'EXPERIÊNCIA E FORMAÇÃO', title: 'Uma história profissional em contexto.', intro: 'Substitua os exemplos por funções, datas e qualificações confirmadas pelo titular do currículo.', items: [
        { kicker: 'EXPERIÊNCIA', title: 'Função profissional', description: 'Inclua responsabilidades, contexto e datas verificáveis.' },
        { kicker: 'FORMAÇÃO', title: 'Percurso académico', description: 'Apresente cursos, instituições e certificações confirmadas.' },
        { kicker: 'PROJECTOS', title: 'Trabalho seleccionado', description: 'Mostre projectos autorizados e o contributo individual.' },
      ] },
      { id: 'competencias', eyebrow: 'COMPETÊNCIAS', title: 'O que sabe fazer. O que quer construir.', intro: 'Organize competências técnicas e pessoais relevantes para as oportunidades que procura.', items: [
        { title: 'Competências técnicas', description: 'Agrupe ferramentas e conhecimentos por área.' },
        { title: 'Idiomas e colaboração', description: 'Adicione níveis e exemplos apenas quando forem exactos.' },
      ] },
    ],
    demoNote: 'Perfil, experiência e formação são conteúdo demonstrativo. Não representam uma pessoa real.',
  },
]

export const templateCategories = ['Todos', ...Array.from(new Set(templates.map((template) => template.category)))]
