---
title: "Testei o OpenBot em OFF"
subtitle: "Em OFF #01"
description: "Montei no OpenBot uma assistente que só orquestra: em um dia, ela já coordenava uns dez agentes. O que aprendi com esse teste."
author: kizzy-terra
date: 2026-12-06
cover: https://img.youtube.com/vi/YVSsCzyX3zU/maxresdefault.jpg
youtube_id: YVSsCzyX3zU
tags: [inteligência artificial, agentes de ia, produtividade, em off]
---

Montei no *OpenBot* uma assistente que não executa nada, só orquestra. Em um dia, ela já coordenava uns dez agentes. Conto aqui o que aprendi.

Quem trabalha com pesquisa, conteúdo e projetos paralelos conhece a sensação: **muitas janelas abertas na cabeça ao mesmo tempo**. A publicação que ainda não saiu, a chamada de *fellowship* com prazo chegando, a conferência para a qual eu queria submeter, o site pessoal desatualizado. Nenhuma dessas janelas fecha sozinha, e eu perco o fio quando alterno entre elas.

Foi por isso que resolvi testar o [*OpenBot*](https://openbot.run/), um aplicativo de computador, gratuito para uso pessoal, que faz vários agentes de IA trabalharem juntos usando os planos de IA que eu já assino. Depois de um jantar, contei para o Hallison como foi esse primeiro dia, e a conversa virou o episódio de estreia do **Em OFF**, a nova série exclusiva para membros do canal.

## A primeira regra: a assistente não faz nada

Assim que abri a primeira sessão e descrevi uma demanda, a assistente quis começar a executar a tarefa por conta própria. Interrompi na hora. A partir dali, a regra passou a ser outra: **ela não executa, ela orquestra**.

> A assistente principal não resolve o problema: ela descobre quem deve resolver.

Na prática, funciona assim: eu converso só com ela. Quando aparece uma necessidade recorrente, ela abre uma nova janela, cria um agente, dá um nome, descreve a função e escreve as instruções. A partir daí, aquele agente passa a ser uma peça fixa do meu ecossistema.

## Os agentes nascem das demandas

Não planejei uma lista de agentes. Eles foram surgindo conforme eu esvaziava a cabeça:

- **Publicador do site**: edita o meu site pessoal e publica no repositório que já existe no GitHub, em vez de improvisar outra hospedagem.
- **Aplicações**: recebe os links de chamadas e *fellowships*, confere prazos, prioriza e diz o que faz sentido.
- **Conferências e periódicos**: acompanha onde vale submeter.
- **Revisor de presença on-line**: compara o currículo Lattes, o LinkedIn e o site, e manda ajustes para o publicador.

Esse último mostra o ponto que mais me interessou: **a informação passa pelo orquestrador**. Se o publicador precisa de algo que outro agente sabe, é a assistente principal quem leva. Eu converso só com ela, mas consigo ver os outros trabalhando e interagir com eles quando quero.

## Tarefas no lugar certo

Eu organizava as tarefas no *Microsoft To Do*, mas ele não tem um servidor *MCP* (o protocolo que deixa agentes de IA usarem outros aplicativos). Daria para fazer uma gambiarra, abrindo o navegador e escrevendo por lá, mas isso **gasta muito mais tokens**, porque o agente precisa ficar tirando *prints* da tela.

Voltei para o *Notion*, onde eu já tinha uma base organizada com o método da Thais Godinho. A vantagem inesperada: as **tags que eu esquecia de preencher na pressa agora são preenchidas pela assistente**. Quando uma tarefa é delegada, ela também registra para quem, quando e com qual contexto.

## Por que isso funciona melhor que várias conversas soltas

Eu já tentava separar assuntos em conversas diferentes no Claude, mas elas acabavam dependendo umas das outras, e eu terminava concentrando tudo numa conversa só porque ela tinha o contexto. Com um orquestrador, **cada agente guarda o próprio contexto e se especializa naquilo**. Por isso, nem todo agente precisa do modelo mais caro: quem executa uma tarefa bem definida pode usar um modelo menor, e o modelo mais capaz fica com o orquestrador, que delega, confere e devolve o que não ficou bom.

O aplicativo é gratuito para uso pessoal e usa os planos que eu já tenho; no meu caso, conectei a conta do Gemini e acompanho por ali quanto dos créditos já gastei. O custo dessa liberdade é que tudo roda no meu computador: consigo acompanhar pelo celular quando saio, mas **se eu quiser que os agentes trabalhem o tempo todo, a máquina precisa ficar ligada**.

## Se você quiser testar

*Um ponto de partida para as instruções da assistente principal (adaptado da forma como trabalhei, não é o texto exato que usei):*

```text
Você é minha orquestradora. Você não executa tarefas.
Quando eu trouxer uma demanda:
1. Diga qual agente existente deve resolvê-la.
2. Se nenhum servir, proponha um agente novo (nome, função, instruções) e espere minha aprovação.
3. Registre a tarefa no meu gerenciador com as tags de área e de função, e anote se ela foi delegada, para quem, quando e por quê.
4. Quando um agente entregar algo, confira antes de me trazer.
Se tiver dúvida sobre uma tag ou prioridade, pergunte.
```

Um cuidado: um agente que roda no seu computador tem acesso real a arquivos e contas. **Dê a cada agente só o acesso de que ele precisa.**

A conversa completa, com o desvio por um romance de ficção científica sobre robôs e a ideia de bots de pessoas diferentes conversando entre si, está no Em OFF, disponível para os membros do canal:

https://www.youtube-nocookie.com/embed/YVSsCzyX3zU?rel=0&modestbranding=1

🥰 Se você gosta do nosso trabalho e acha relevante a nossa atuação no Youtube, [considere nos apoiar se tornando membro do canal](https://www.youtube.com/programacaodinamica/join).
