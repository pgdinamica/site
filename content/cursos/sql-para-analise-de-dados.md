---
title: SQL para Análise de Dados
edition: "3.0"
order: 2
type: pago
template: curso_vendas.html   # layout próprio da página de vendas
cover: /assets/img/cursos/sql-para-analise-de-dados-square.jpg
backdrop: /assets/img/cursos/sql-para-analise-de-dados-backdrop.jpg
hero_fg: /assets/img/cursos/sql-para-analise-de-dados-fg.png
thumb: /assets/img/cursos/sql-para-analise-de-dados-thumb.jpg
topics: ["Dados", "SQL"]
billboard: 1   # destaque do topo de /cursos/ (hoje só o SQL)
level: "Do zero"
format: "Gravado · com Lab SQL e encontros ao vivo"
summary: Aprenda SQL praticando desde o primeiro dia, com exercícios corrigidos na hora no Lab SQL.
price_label: R$ 457          # preço regular; o da pré-venda fica em offer.price e troca sozinho
instructors: [kizzy-terra]
cta: Quero começar a praticar hoje

# ---- PREENCHER ANTES DE PUBLICAR (campos vazios ficam escondidos) ----
checkout: https://pay.kiwify.com.br/sCvYhvo   # link do checkout na Kiwify
installments: ""             # ex.: "ou 12x de R$ XX"
payment_methods: ""          # ex.: "cartão, Pix e boleto"
social_proof: ""             # frase com número real
testimonials: []             # - { text: "...", name: "...", photo: /assets/img/... }
company: ""                  # CNPJ ou razão social

platform: Kiwify
hero_link: { href: "#demo", label: "Testar o Lab antes" }
proof: { text: '<b>Sua professora, Kizzy Terra,</b> já foi reconhecida por:' }
teacher_label: Sua professora
guarantee_text: "Entre, abra o Lab, faça os exercícios. Se em 7 dias você achar que não é para você, peça o reembolso e receba 100% do valor de volta. Sem perguntas."
final: { title: "Sua primeira consulta pode ser hoje.", text: "Você entra, abre o Lab e tem 7 dias para ver se é para você." }
lab_url: https://lab.pgdinamica.com/sql
demo_url: https://lab.pgdinamica.com/sql/demo   # aberta, sem senha

headline: Aprenda o SQL que as vagas pedem,
headline_accent: praticando desde o primeiro dia.
subheadline: Você assiste à aula, abre o Lab SQL no navegador, escreve a consulta e descobre na hora se acertou. Sem instalar nada.
perks:
  - Para iniciantes, sem pré-requisitos
  - Acesso imediato
  - 7 dias de garantia
  - Certificado de conclusão

offer:
  deadline: "2027-01-07T23:59:59-03:00"   # fim da pré-venda; depois a página mostra o preço regular sozinha
  deadline_text: "quinta, 7/1, às 23h59 (Brasília)"
  tag: Pré-venda
  title: Preço da pré-venda
  after_label: "Depois da pré-venda:"
  note: "A Black Friday acabou, mas a pré-venda continua até 7 de janeiro de 2027."
  price: R$ 357
  price_after: R$ 457
  bonus:
    show: true                            # mudar para false quando chegar à 10ª compra
    deadline: "2026-11-29T00:00:00-03:00" # some após a live de sábado, 28/11
    badge: "Bônus · só para as 10 primeiras compras"
    title: "A Kizzy Terra analisa seu currículo ou LinkedIn em vídeo"
    text: "Um vídeo de 10 a 20 minutos, feito para você. Vale até a 10ª compra ou até o fim da live de sábado, 28/11, o que vier primeiro."

pains:
  title: "Se alguma destas situações já aconteceu com você, este curso é para você:"
  items:
    - "Você assistiu horas de tutorial, entendeu tudo… e travou na hora de escrever uma consulta sozinho."
    - "Você abriu uma vaga de dados e lá estava ele, de novo, nos requisitos: SQL."
    - "Você tentou instalar um banco, configurar uma conta ou achar uma base para praticar, e desistiu antes da primeira consulta."
    - "Você tem medo de chegar num teste técnico e não saber por onde começar o JOIN."
  answer: "**O problema não é você.** SQL é como dirigir: ninguém aprende só assistindo. Você precisa de horas de volante, com alguém do lado dizendo se está certo."

method:
  title: "Assistiu, praticou, corrigiu. Na mesma hora."
  intro: "Cada aula tem um botão que leva direto ao exercício no Lab SQL. É ali que o conteúdo vira habilidade."
  items:
    - { title: "Zero instalação", text: "Um banco de dados de verdade roda no seu navegador. Abriu, consultou. Você começa a praticar em minutos, não em dias." }
    - { title: "Perguntas de verdade", text: "Nada de lojinha fictícia. Você responde perguntas reais com dados reais, do jeito que vai fazer no trabalho." }
    - { title: "Correção na hora", text: "Errou? O Lab avisa e dá uma dica que ajuda sem entregar a resposta. Você aprende com o erro, sem esperar ninguém." }
  demo_title: "Não precisa acreditar na gente. Teste agora."
  demo_text: "A demo do Lab é grátis e não pede cadastro. Faça suas primeiras consultas e encare um desafio de JOIN. Depois decida."

outcomes:
  - "Olhar para um banco que você nunca viu e saber por onde começar."
  - "Filtrar, ordenar e resumir milhares de linhas em poucas linhas de código."
  - "Juntar tabelas sem duplicar resultado (e entender por que duplicou quando acontecer)."
  - "Responder perguntas de negócio com GROUP BY, CASE e subconsultas."
  - "Chegar num teste técnico sabendo o que está fazendo."

syllabus_flip: true
syllabus:
  - { title: "Começando", text: "O que é um banco relacional · tabelas, linhas e colunas" }
  - { title: "Consultas e agregações", text: "SELECT · WHERE · ORDER BY · LIKE · COUNT · SUM · GROUP BY · HAVING · CASE" }
  - { title: "Relacionando tabelas", text: "Por que várias tabelas · chaves primárias e estrangeiras · INNER e OUTER JOIN" }
  - { title: "Além do básico", text: "Ordem de processamento · datas · textos · subconsultas" }
  - { title: "Indo além", text: "Otimização de consultas · principais bancos e certificações · BigQuery" }

instructor_message: >-
  Cientista de dados com mais de 14 anos em projetos de banco de dados, manipulação e visualização de
  dados, Python e machine learning, nos setores público e privado. É cofundadora do Programação
  Dinâmica, com Hallison Paz.

receive:
  - { title: "Lab SQL, liberado na hora", text: "Seu laboratório de prática, com exercícios corrigidos automaticamente." }
  - { title: "Versão 2.0 completa para começar hoje", text: "É a versão disponível por enquanto: todas as aulas e o material, do primeiro SELECT às subconsultas." }
  - { title: "Aulas novas da versão 3.0 em janeiro e fevereiro de 2027", text: "Chegam na sua área de membros sem custo extra." }
  - { title: "Workshop de Análise de Dados Eleitorais", text: "Realizado em 12/12, gravação disponível." }
  - { title: "2 encontros ao vivo com a Kizzy Terra", lines: ["09/01: vagas, carreira e planejamento de estudos", "23/01: tema a definir"] }
  - { title: "Certificado de conclusão", text: "Em seu nome, para colocar no currículo e no LinkedIn." }
  - { title: "1 ano de acesso a tudo", text: "Aulas, material e Lab, no seu ritmo." }

careers:
  title: SQL está no dia a dia de quem decide com dados
  items:
    - { title: "Analista de negócios", text: "Tira respostas sobre o desempenho do negócio direto da fonte, sem esperar alguém puxar os dados." }
    - { title: "Analista de dados", text: "Analisa grandes volumes com autonomia, em vez de depender de planilhas exportadas." }
    - { title: "Cientista de dados", text: "Acessa, coleta e prepara os dados de bancos relacionais antes de qualquer modelo." }

fit:
  para_voce:
    - "quer entrar na área de dados e precisa de SQL de verdade no currículo;"
    - "já trabalha com planilhas e quer ir além do Excel;"
    - "já estudou SQL, mas nunca praticou o suficiente para ter confiança;"
    - "aprende melhor fazendo do que só assistindo."
  nao_para_voce:
    - "procura um certificado rápido sem colocar a mão na massa;"
    - "quer aprender a modelar e criar bancos do zero (esse é o tema do próximo curso, Modelagem);"
    - "não vai separar um tempo na semana para praticar."

faq:
  - { q: "Nunca escrevi uma linha de código. Consigo acompanhar?", a: "Sim. O curso começa explicando o que é um banco de dados, antes da primeira consulta. E o Lab tira do caminho a parte que mais faz iniciante desistir: instalar e configurar." }
  - { q: "Preciso instalar alguma coisa?", a: "Não. Tudo roda no navegador. Funciona no computador que você já tem." }
  - { q: "Quando eu começo?", a: "Hoje, pela versão 2.0, que é a disponível por enquanto. O acesso ao curso chega por e-mail logo depois da compra, e a senha do Lab fica na área de membros da Kiwify. As aulas novas da versão 3.0 entram na área de membros em janeiro e fevereiro de 2027." }
  - { q: "Tenho pouco tempo. Vou dar conta?", a: "As aulas são gravadas e o Lab abre quando você quiser, inclusive para um exercício rápido no intervalo. Você tem 1 ano de acesso para estudar no seu ritmo." }
  - { q: "Tem certificado?", a: "Sim. Ao concluir o curso, você recebe um certificado em seu nome." }
  - { q: "Por quanto tempo tenho acesso?", a: "1 ano a partir da compra, para aulas, material e Lab." }
  - { q: "Posso comprar só o workshop de dezembro?", html: 'Pode: ele custa R$ 99 e está na <a href="/workshops/"><u>página de workshops</u></a>. O curso já inclui esse workshop, os outros dois encontros, o Lab e as aulas novas.', until: "2026-12-12T17:00:00-03:00" }
  - { q: "Por que comprar agora e não depois?", a: "Porque o preço de pré-venda, R$ 357, vale só até quinta, 7/1, às 23h59. Depois, o SQL para Análise de Dados 3.0 passa a R$ 457.", offer_only: true }
  - { q: "E se eu não gostar?", a: "Você tem 7 dias para pedir o reembolso de 100% do valor." }
---
