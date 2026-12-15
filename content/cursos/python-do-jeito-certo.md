---
title: Python do Jeito Certo
edition: "2.0"
order: 1
type: pago
template: curso_vendas.html
badge: Mais popular
cover: /assets/img/cursos/python-do-jeito-certo-square.jpg
backdrop: /assets/img/cursos/python-do-jeito-certo-backdrop.jpg
hero_fg: /assets/img/cursos/python-do-jeito-certo-fg.png
thumb: /assets/img/cursos/python-do-jeito-certo-thumb.jpg
topics: ["Programação"]
pinned: true
level: "Do zero"
format: "Gravado · com suporte do professor"
summary: Aprenda Python entendendo cada linha, do zero à orientação a objetos.
price_label: R$ 249
instructors: [hallison-paz]
checkout: https://escola-programacao-dinamica.memberkit.com.br/checkout/x0agWQ
cta: Quero aprender do jeito certo

# ---- Campos vazios ficam escondidos ----
installments: ""             # ex.: "ou 12x de R$ XX"
payment_methods: ""
testimonials: []             # - { text: "...", name: "..." }
company: ""

headline: Aprenda a pensar como um programador e domine Python
headline_accent: com a base de um Engenheiro de Software.
subheadline: Do zero à lógica avançada. Entenda como as coisas funcionam “por baixo dos panos” e pare de se sentir perdido em tutoriais. Uma metodologia prática desenvolvida por Hallison Paz.
hero_link: { href: "#conteudo", label: "Ver a trilha" }
perks: [ "Do zero, sem pré-requisitos", "2 anos de acesso", "Certificado", "7 dias de garantia" ]
social_proof: "+1.000 alunos já aprenderam Python com o Hallison Paz."
proof:
  text: "Seu professor, Hallison Paz:"
  items: [ "Doutor em Matemática pelo IMPA", "Pesquisador na École Polytechnique", "Ex-Meta", "Mais de 15 anos programando" ]

method_first: true            # "Por que..." vem antes de "existe jeito errado?"
pains:
  eyebrow: Você já se sentiu assim?
  title: "Mas, afinal, existe jeito errado?"
  items:
    - "“Tenho dificuldade de começar sozinho.”"
    - "“Não sei qual o melhor caminho a seguir.”"
    - "“Já aprendi algumas coisas, mas não me sinto confiante para criar nada do zero.”"
  answer: "**Sim, existe um jeito errado de aprender:** é aquele que faz você se sentir um eterno iniciante, sem desenvolver autonomia. O Python do Jeito Certo é a ponte para você finalmente sentir que o código está sob o seu controle."

method:
  eyebrow: O jeito certo
  title: "Por que Python do Jeito Certo?"
  intro: "Aprender a programar não é decorar comandos ou copiar tutoriais. Nosso objetivo é mudar sua perspectiva através de 3 pilares."
  items:
    - { title: "Entendimento, não decoreba", text: "Entenda a lógica por trás de cada linha para não depender de “receitas prontas”." }
    - { title: "Fundamentos de engenharia", text: "Uma base tão sólida que você será capaz de aplicar esse conhecimento em qualquer outra linguagem." }
    - { title: "Valor real", text: "Aprenda o que o mercado exige, focando em resolver problemas de forma eficiente." }
  code:
    file: nivel_2/funcoes.py
    source: |
      def media(notas):
          """Por que dividir por len?
          Porque a média é a soma
          sobre a quantidade."""
          return sum(notas) / len(notas)

      print(media([7, 8, 10]))
    output: ">>> 8.333333333333334"

syllabus_eyebrow: A trilha
syllabus_title: "O que você vai aprender, nível por nível"
syllabus_intro: "Uma trilha pensada para quem quer sair do “copia e cola” e entender a engenharia por trás do software."
syllabus:
  - { label: "Níveis 0 e 1", title: "O despertar da lógica", text: "Aqui você constrói o pensamento computacional. Da instalação do Python e do VS Code, passando pelo controle de fluxo, repetições e tipos agregados, você aprenderá a decompor problemas reais em algoritmos eficientes, indo além do “aprender a sintaxe” da linguagem." }
  - { label: "Nível 2", title: "Boas práticas e reuso de código", text: "Você aprenderá a organizar projetos como um profissional: criação de funções reutilizáveis, módulos, manipulação de arquivos, ambientes virtuais (venv) e gestão de bibliotecas com pip. É aqui que seu código deixa de ser um “rascunho” e vira software." }
  - { label: "Nível 3", title: "Arquitetura de sistemas (POO)", text: "O divisor de águas. Domine a Programação Orientada a Objetos (POO) com profundidade matemática e técnica. De classes, atributos e métodos até herança e polimorfismo, você aplicará tudo em projetos como o Starship." }
  - { label: "Nível 4", title: "A fronteira (tópicos especiais e IA)", tag: "Em breve, incluso", text: "Onde a base encontra a produtividade máxima. Aprenda tópicos avançados e como usar a programação assistida por IA para acelerar seu desenvolvimento sem se tornar refém da ferramenta. Quem entra agora recebe sem pagar a mais." }

teacher_label: Quem será o seu professor?
instructor_title: Olá, eu sou o Hallison Paz
instructor_message: |
  Minha trajetória não foi construída apenas com código, mas com **ciência e prática de ponta**. Eu sou Engenheiro de Computação pelo **Instituto Militar de Engenharia** e **Doutor em Matemática pelo IMPA**. Tive o privilégio de ser pesquisador na **Meta (Reality Labs Research)** nos EUA e na **Hand Talk by Sorenson**, onde ajudei a desenvolver tecnologias de IA inovadoras, como avatares humanos fotorrealistas e modelos de tradução para língua de sinais.

  **Por que isso importa para você?**

  Com **mais de 15 anos de experiência** em variadas linguagens e paradigmas, eu vi de perto o que separa o código amador do código de elite. No **Python do Jeito Certo**, eu não te entrego apenas aulas; eu te entrego a metodologia prática que usei para evoluir ao ponto de chegar aos laboratórios de tecnologia mais avançados do mundo. **Minha missão é** simplificar essa jornada para você, garantindo **que sua base seja inabalável**.

receive:
  - { title: "Curso completo, liberado na hora", text: "Aulas gravadas e editadas dos níveis 0 a 3, para assistir no seu ritmo." }
  - { title: "Nível 4 quando for lançado", text: "Tópicos especiais e programação com IA, sem custo extra." }
  - { title: "Dúvidas respondidas pelo Hallison Paz", text: "Pergunte em qualquer aula." }
  - { title: "Códigos-fonte, materiais e exercícios", text: "Tudo na área de membros, com referências extras." }
  - { title: "Certificado e 2 anos de acesso", text: "Incluindo as atualizações do curso nesse período." }

price_title: Valor de lançamento da versão 2.0
price_note: "O preço sobe quando o Nível 4 for lançado. Quem entra agora já garante o Nível 4."
guarantee_text: "Entre, assista às primeiras aulas, escreva seus primeiros programas. Se em 7 dias você achar que não é para você, peça o reembolso e receba 100% do valor de volta."

fit:
  para_voce:
    - "nunca programou e quer começar com uma base sólida;"
    - "sabe o básico, mas não tem confiança para criar do zero;"
    - "quer entender o que a IA escreve, e não só aceitar;"
    - "quer uma base que sirva para outras linguagens depois."
  nao_para_voce:
    - "quer só copiar código pronto, sem entender;"
    - "procura um atalho rápido, sem tempo para praticar;"
    - 'quer ir direto para consultas em bancos de dados (para isso, veja o <a href="/cursos/sql-para-analise-de-dados/"><u>SQL para Análise de Dados</u></a>).'

faq:
  - { q: "Nunca programei. É para mim?", a: "Sim. O curso começa do zero, com a instalação das ferramentas." }
  - { q: "Já sei o básico. Vale a pena?", a: "Sim. As aulas iniciais têm um resumo em texto: leia e decida se precisa do vídeo. Assim você avança rápido até onde está o que ainda não sabe." }
  - { q: "O curso é ao vivo?", a: "As aulas são gravadas, para você assistir no seu ritmo. Para tirar dúvidas, pergunte em qualquer aula." }
  - { q: "Quando sai o Nível 4?", a: "Ele ainda está em construção. Quem compra agora recebe o Nível 4 sem pagar a mais." }
  - { q: "Por quanto tempo terei acesso?", a: "2 anos, incluindo as atualizações do curso nesse período." }
  - { q: "Tem certificado?", a: "Sim, emitido na área de membros ao concluir o curso." }
  - { q: "E se eu não gostar?", a: "Você tem 7 dias para pedir o reembolso de 100% do valor." }

final: { title: "Seu primeiro programa pode ser hoje.", text: "Você entra, instala o Python na primeira aula e tem 7 dias para ver se é para você. E garante o Nível 4 antes de o preço subir." }
---
