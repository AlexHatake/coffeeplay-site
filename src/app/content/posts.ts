import type { GuideDoc } from "./rich";

const relatedBase = {
    teste: { href: "/teste-gratis", label: "Teste grátis de 4 horas" },
  planos: { href: "/planos", label: "Planos e preços" },
  faq: { href: "/faq", label: "Dúvidas frequentes" },
  internet: { href: "/blog/internet-para-iptv-4k", label: "Qual internet para 4K" },
  travando: { href: "/blog/iptv-travando", label: "IPTV travando" },
  m3u: { href: "/blog/m3u-ou-xtream-codes", label: "M3U ou Xtream Codes" },
  escolher: { href: "/blog/como-escolher-iptv", label: "Como escolher um IPTV" },
  seguro: { href: "/blog/iptv-e-seguro", label: "Cuidados ao assinar" },
  aparelho: { href: "/blog/melhor-aparelho-para-iptv", label: "Melhor aparelho" },
  instalacao: { href: "/instalacao", label: "Instalação por aparelho" },
  apps: { href: "/apps", label: "Apps de IPTV" },
};

export const articles: GuideDoc[] = [
  {
    kind: "article",
    slug: "iptv-travando",
    publishedAt: "2026-10-28",
    path: "/blog/iptv-travando",
    title: "IPTV travando: como resolver | Coffee Play",
    description:
      "A imagem parou ou o áudio cortou? Confira os 10 Mega, o Wi-Fi, o aparelho e o plano de 1 tela. O suporte do Coffee Play atende no WhatsApp 24 horas.",
    h1: "IPTV travando: como resolver",
    eyebrow: "Guia",
    intro:
      "Quando a imagem congela, o som segue sozinho ou o canal volta do zero, a culpa parece ser sempre do serviço. Em casa, o mesmo acesso muitas vezes funciona no celular e falha na TV da sala. Dá para separar isso com alguns testes, sem trocar de plano no escuro.",
    related: [relatedBase.internet, relatedBase.aparelho, relatedBase.teste, relatedBase.faq],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que “travando” quer dizer

Travar não é uma coisa só. Às vezes a imagem fica num quadro parado e o áudio continua. Às vezes os dois param por um segundo e voltam. Às vezes o canal fecha e abre de novo, ou a tela fica preta até você mudar de canal e voltar. Anote o que acontece, em qual canal e em qual aparelho. Esse relato curto evita uma conversa genérica com o suporte.

Um filme sob demanda que demora para começar é diferente de um canal ao vivo que corta no meio do jogo. O primeiro pode ser carga do título. O segundo costuma ser conexão instável ou mais de uma tela usando o mesmo acesso. O Coffee Play informa guia de programação (EPG), filmes e séries on demand e canais em 4K, Full HD, HD e SD. A qualidade que você escolhe na hora muda o quanto a rede precisa aguentar.

Se o problema aparece só num horário, olhe o que mais está ligado nesse momento: videochamada, download, outra TV, câmera. Se aparece o dia inteiro, em todo canal, o teste seguinte é outro.

## Comece pela internet que o serviço pede

A orientação publicada no site é direta: uma conexão de no mínimo 10 Mega e um aparelho compatível, seja TV, celular, TV Box ou computador. Dez mega é o piso informado, não uma promessa de que qualquer Wi-Fi fraco segura 4K com outras pessoas na rede.

Meça no próprio aparelho que vai assistir, não só no celular ao lado do roteador. Caminhe até a TV e faça o teste ali. Números bons na cozinha e ruins na sala explicam muita imagem picotada. Se a medição oscila, o canal também oscila.

Cabo de rede, quando o aparelho tem entrada, tira o Wi-Fi do caminho. Não é obrigatório, e o site não exige cabo. É só o jeito mais estável de saber se a falha é o ar ou o acesso. Se no cabo a imagem firma e no Wi-Fi volta a pular, o próximo passo é o roteador, não um plano novo.

O guia [qual internet preciso para IPTV 4K](/blog/internet-para-iptv-4k) detalha essa diferença entre o mínimo de 10 Mega e o uso real de HD e 4K.

## Wi-Fi, distância e vizinhos de rede

Roteador dentro de armário, atrás da TV ou no outro extremo da casa entrega sinal fraco justamente onde a tela grande está. 2,4 GHz atravessa parede melhor e costuma ser mais lento. 5 GHz é mais rápido e mais curto. Se a TV está longe, aproximar o roteador ou usar um ponto de acesso no mesmo cômodo muda mais do que ficar trocando de canal.

Outros aparelhos na mesma rede disputam essa faixa. Um backup de fotos, uma atualização de console ou duas crianças em vídeo ao mesmo tempo derrubam um fluxo que parecia estável de manhã. Pause isso e veja se o canal segura por dez minutos. Se segurar, o limite era a rede, não o catálogo.

Reiniciar o roteador uma vez, esperando ele voltar por completo, limpa sessão travada. Fazer isso toda hora só esconde um Wi-Fi mal posicionado.

## Uma tela usa um acesso

Os planos padrão do Coffee Play são para 1 tela. Se duas pessoas abrem o mesmo login ao mesmo tempo, uma das duas tende a cair, voltar ou ficar em buffer. Isso não é um mistério de servidor: é o limite informado do plano. Pontos adicionais existem, com preços especiais, e esse valor não está publicado nesta página. Quem precisa de sala e quarto juntos deve perguntar no WhatsApp antes de assumir que um único acesso cobre as duas TVs.

Para conferir, feche o aplicativo em todos os outros aparelhos, inclusive o celular que ficou aberto no bolso. Espere um minuto e abra só na TV. Se a imagem firmar, você achou a causa. Os detalhes estão nas [dúvidas frequentes](/faq), na pergunta sobre mais de uma tela.

## O aparelho também entra na conta

Smart TV antiga, TV Box sem espaço livre e celular com a bateria no vermelho tratam o mesmo canal de jeitos diferentes. Feche outros aplicativos. Se o aparelho estiver quente e lento em tudo, não só no IPTV, um descanso e uma reinicialização ajudam mais do que insistir no mesmo canal.

A lista de compatíveis do site inclui Smart TV Samsung, LG, Sony e Android TV, TV Box como MXQ, Mi Box, Fire Stick e Roku, celular Android e iPhone/iPad, computador Windows, Mac e Linux, e Chromecast para transmitir do celular para a TV. O panorama está em [onde instalar](/instalacao) e no texto sobre [qual aparelho usar](/blog/melhor-aparelho-para-iptv).

Se só um aparelho falha e os outros, na mesma rede, passam o mesmo canal, o acesso em si está entregando. Aí o ajuste é nesse aparelho ou no caminho até ele.

## O que dizer ao suporte

O envio do acesso é imediato, no WhatsApp ou no e-mail, e o atendimento funciona 24 horas, de segunda a segunda. Uma mensagem útil traz: aparelho, se está no Wi-Fi ou no cabo, se outra tela estava aberta, se o teste de velocidade foi feito na TV e em qual canal a falha aparece. “Não funciona” obriga o suporte a perguntar tudo de novo.

Antes de pagar um período longo só para “ver se melhora”, use o [teste grátis de 4 horas](/teste-gratis) na própria TV e no horário em que você costuma assistir. Quatro horas dão para ver canal ao vivo, um filme e o comportamento do Wi-Fi da sua casa. Os valores, se decidir continuar, estão na página de [planos](/planos): mensal, trimestral, semestral e anual, sem multa e sem fidelidade.
`,
  },
  {
    kind: "article",
    slug: "internet-para-iptv-4k",
    publishedAt: "2026-10-28",
    path: "/blog/internet-para-iptv-4k",
    title: "Qual internet preciso para IPTV 4K | Coffee Play",
    description:
      "O Coffee Play pede no mínimo 10 Mega. Veja o que isso muda na prática para HD e 4K, no Wi-Fi ou no cabo, e teste a imagem por 4 horas, com suporte.",
    h1: "Qual internet preciso para IPTV 4K",
    eyebrow: "Guia",
    intro:
      "A pergunta certa não é qual é o plano mais caro da operadora. É se a TV, no cômodo onde ela está, recebe com folga o mínimo que o serviço pede e ainda sobra banda quando mais alguém usa a rede.",
    related: [relatedBase.travando, relatedBase.aparelho, relatedBase.teste, relatedBase.planos],
    minWords: 800,
    maxWords: 1500,
    body: `
## O número que o Coffee Play publica

No site, a exigência é uma conexão de no mínimo 10 Mega, com um aparelho compatível: TV, celular, TV Box ou computador. Não há uma segunda tabela escondida dizendo “4K só acima de X mega”. Quem anuncia outro número como se fosse regra oficial do Coffee Play está inventando. O piso informado é 10 Mega.

Isso não significa que 10 Mega no papel da operadora chegam inteiros na TV. O plano contratado é o teto da sua casa, não a velocidade na porta do aparelho. Medir ao lado do roteador e achar que a sala recebe o mesmo é o erro mais comum.

## HD e 4K não pesam igual

Canais em SD e HD pedem menos da rede do que um canal em 4K. O catálogo do Coffee Play inclui 4K, Full HD, HD e SD, além de filmes e séries on demand. Se a imagem em 4K corta e o mesmo canal, ou outro em HD, fica estável, a rede está no limite para a faixa mais pesada. Não é obrigatório assistir tudo em 4K. Muita TV de sala continua excelente em Full HD quando o Wi-Fi não acompanha.

Um filme on demand que carrega e depois toca sem pausas está usando a rede de um jeito diferente de um jogo ao vivo, em que cada segundo precisa chegar na hora. Por isso o teste precisa incluir os dois: um canal ao vivo e um título on demand.

## Onde medir

Faça o teste de velocidade no aparelho que vai reproduzir, ou o mais perto possível dele. No celular, fique ao lado da TV, não na sacada. Se a TV ou o TV Box tiver navegador, melhor ainda. Anote o horário. Noite e fim de semana costumam ser mais concorridos, tanto na sua casa quanto no bairro.

Olhe dois números, não só o de descida. A descida é a que traz o vídeo. A estabilidade importa mais do que um pico de um segundo. Se o teste mostra 80 Mega e, repetido, cai para 8, a imagem vai acompanhar essa queda. Repita três vezes.

Wi-Fi de 5 GHz perto do roteador costuma sobrar. Do outro lado da casa, atrás de duas paredes, o 2,4 GHz às vezes é o único que chega, e chega justo. Aproximar o roteador, tirar ele de dentro do rack ou colocar um ponto no cômodo da TV é ajuste de casa, não de plano de IPTV.

Cabo de rede, quando existe porta, elimina essa variável. O Coffee Play não obriga cabo. Ele só torna o diagnóstico mais claro: se no cabo passa e no Wi-Fi não, você já sabe onde mexer. O texto sobre [imagem travando](/blog/iptv-travando) segue a partir daí.

## O que mais divide os 10 Mega

Dez mega deixam de ser dez quando a casa inteira está online. Videochamada, atualização de jogo, câmera e outra TV com o mesmo acesso comem a margem. O plano padrão é de 1 tela. Duas reproduções ao mesmo tempo não são o cenário para o qual o plano foi descrito. Feche o outro aparelho antes de concluir que “a internet não dá”.

Chromecast, citado no site como forma de transmitir do celular para a TV, usa o Wi-Fi duas vezes na prática: o celular e o aparelho de transmissão. Se os dois estão longe do roteador, a folga some mais rápido do que numa TV ligada direto.

## Como saber se a sua casa aguenta

O caminho mais honesto é o [teste grátis de 4 horas](/teste-gratis), pedido no WhatsApp. O acesso chega na hora, no WhatsApp ou no e-mail. Use essas horas na TV de verdade, no horário em que a família assiste, com o Wi-Fi do dia a dia. Quatro horas mostram mais do que qualquer tabela genérica de “mega ideal”.

Se durante o teste o HD fica firme e o 4K só falha quando alguém mais entra na rede, você tem um retrato útil: dá para assistir, e o 4K pede folga. Se nem o HD segura com a casa quieta e a medição ao lado da TV acima dos 10 Mega, aí sim vale chamar o suporte com esses dados, 24 horas.

Os aparelhos em que esse teste pode rodar estão na página de [instalação](/instalacao). Os períodos, se o teste convencer, estão em [planos](/planos), do mensal de R$ 24,90 ao anual de R$ 250,00, sem multa e sem fidelidade.

## O que não muda o diagnóstico

Trocar de aplicativo no meio do teste, sem anotar a velocidade ao lado da TV, só mistura as causas. O player não aumenta os mega que chegam na sala. Fechar a segunda tela, medir de novo e assistir dez minutos do mesmo canal diz mais do que abrir três apps diferentes em cinco minutos.

Se a operadora entrega menos do que os 10 Mega no horário em que você assiste, o ajuste é com ela ou com o Wi-Fi da casa. O suporte do Coffee Play ajuda a ler o que acontece no acesso, 24 horas, desde que você conte aparelho, horário e se o teste foi feito na própria TV. Com esses dados, a conversa fica curta. Sem eles, os dois lados chutam.
`,
  },
  {
    kind: "article",
    slug: "m3u-ou-xtream-codes",
    publishedAt: "2026-10-28",
    path: "/blog/m3u-ou-xtream-codes",
    title: "M3U ou Xtream Codes: qual a diferença | Coffee Play",
    description:
      "M3U é um link de lista. Xtream Codes é usuário, senha e servidor. Veja a diferença e use só os dados que o Coffee Play envia no WhatsApp ou e-mail.",
    h1: "M3U ou Xtream Codes: qual a diferença",
    eyebrow: "Guia",
    intro:
      "Quem recebe o acesso e abre um aplicativo pela primeira vez esbarra em dois nomes: M3U e Xtream Codes. Não são dois produtos do Coffee Play. São dois jeitos comuns de um player guardar a lista. O site não escolhe um deles por você na página inicial.",
    related: [relatedBase.apps, relatedBase.teste, relatedBase.faq, relatedBase.seguro],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que chega na sua mão

O Coffee Play descreve o recebimento assim: o envio é imediato e automático. Quando o pagamento é confirmado, ou quando o teste é solicitado, os dados vão para o WhatsApp ou para o e-mail. Essa mensagem é a fonte. Não invente servidor, usuário ou link a partir de um tutorial de outra pessoa. Se a tela do aplicativo pede um campo que a mensagem não traz, pare e fale com o suporte. Chutar URL é o atalho mais curto para uma lista que não abre.

O [teste grátis de 4 horas](/teste-gratis) segue o mesmo caminho: você pede, os dados chegam, você confere a qualidade e a grade antes de assinar.

## M3U, em linguagem simples

M3U é uma lista. Na prática, quase sempre um endereço (uma URL) que o aplicativo baixa para saber quais canais, filmes e séries existem. Algumas pessoas recebem um arquivo, outras um link. O player chama isso de playlist, lista ou URL M3U, conforme o idioma do app.

Uma lista M3U não pede, por si, três campos separados de login. Você cola o endereço no lugar certo e o aplicativo monta o catálogo. Se o link estiver incompleto, cortado na mensagem ou com um espaço no final, a lista não carrega. Copie de novo, direto do WhatsApp ou do e-mail, sem passar por bloco de notas que quebra a linha.

M3U não é “melhor” nem “pior”. É um formato. O guia de programação (EPG) que o Coffee Play cita no site aparece quando a lista e o aplicativo conseguem mostrar a grade. Se a grade não surgir, isso não prova que o formato está errado. Pode ser só a opção de EPG desligada no player.

## Xtream Codes, em linguagem simples

Xtream Codes é um login em partes. O aplicativo costuma pedir três informações: endereço do servidor (uma URL), nome de usuário e senha. Há ainda um campo de nome qualquer, só para você reconhecer aquele acesso entre outros. Esse nome livre não é o usuário.

Quando a mensagem do Coffee Play vier separada desse jeito, use a opção Xtream, API ou “login”, não a opção de colar M3U. Trocar os campos, colocar a senha no lugar do usuário ou a URL sem o começo http, faz o app dizer que o login falhou mesmo com os dados certos.

Guarde usuário e senha como qualquer outra credencial. O plano padrão é de 1 tela. Repassar o login para outra casa é o cenário que a própria pergunta de [mais de uma tela](/faq) alerta.

## Qual dos dois você deve usar

Use o formato que estiver escrito na mensagem que você recebeu. Se vier um único link longo, procure a opção de playlist ou M3U. Se vierem servidor, usuário e senha, procure Xtream ou login. Os dois caminhos levam a uma lista. Não existe vantagem em converter um no outro por conta própria se você não sabe fazer isso sem quebrar o endereço.

O Coffee Play não publica, no site, um aplicativo obrigatório. Players como IPTV Smarters, TiviMate e XCIPTV são exemplos comuns de quem pede exatamente esses campos. Os guias em [apps](/apps) explicam a tela de cada um, sem transformar nenhum deles em app oficial da marca. Se o seu aparelho já tem outro player que aceita M3U ou Xtream, a lógica é a mesma: casar os campos com a mensagem.

## Erros que parecem culpa do serviço

Espaço no começo ou no fim do usuário. Senha com letra trocada porque a fonte do WhatsApp confunde caracteres parecidos. URL do servidor colada só até a metade. M3U aberto na opção de Xtream, e o contrário. Dois aparelhos com o mesmo login ao mesmo tempo, no plano de 1 tela, gerando queda que parece “lista inválida”.

Nada disso exige um plano mais caro para ser testado. Peça ajuda no WhatsApp com um print da tela, sem publicar a senha em grupo ou rede social. O atendimento é 24 horas. E, antes de fechar um período longo, as quatro horas de teste servem para ver se a lista abre no seu aparelho. Os períodos estão em [planos](/planos).

Quem ainda está decidindo se vale assinar pode ler [como escolher um IPTV](/blog/como-escolher-iptv) e os [cuidados ao pagar](/blog/iptv-e-seguro). O formato da lista não substitui essas perguntas.

## Guardar a mensagem sem espalhar

Deixe a mensagem original no WhatsApp ou no e-mail. É o backup quando o aplicativo é reinstalado. Não reescreva usuário e senha num arquivo com nome óbvio na área de trabalho compartilhada, e não mande print da senha para um grupo da família. Quem mora com você e vai assistir na única tela pode receber os dados com calma, sabendo que duas reproduções ao mesmo tempo não cabem no plano padrão.

Se um dia a lista deixar de abrir depois de uma troca de celular, o primeiro passo é colar de novo a mensagem original, não procurar “lista atualizada” em fórum. Listas de desconhecidos não são o acesso do Coffee Play. O suporte oficial, no número publicado no site, reenvia ou confere o que foi mandado. Isso vale tanto para M3U quanto para Xtream, e vale no teste de 4 horas tanto quanto depois de assinar.
`,
  },
  {
    kind: "article",
    slug: "como-escolher-iptv",
    publishedAt: "2026-10-28",
    path: "/blog/como-escolher-iptv",
    title: "Como escolher um IPTV confiável | Coffee Play",
    description:
      "Antes de assinar um IPTV, confira teste grátis, preço fechado, suporte e fidelidade. O Coffee Play publica planos, 4 horas de teste e WhatsApp.",
    h1: "Como escolher um IPTV confiável",
    eyebrow: "Guia",
    intro:
      "Anúncio bonito não substitui três coisas que dá para verificar antes de pagar: se existe teste, se o preço está escrito e se tem com quem falar quando a imagem falhar. O resto é detalhe.",
    related: [relatedBase.teste, relatedBase.planos, relatedBase.seguro, relatedBase.faq],
    minWords: 800,
    maxWords: 1500,
    body: `
## Teste antes de qualquer período longo

Um serviço que só aceita pagamento adiantado, sem deixar você ver a imagem na sua TV, pede confiança demais. O Coffee Play publica teste grátis de 4 horas para conferir a qualidade e a grade de canais antes de assinar. O pedido é no WhatsApp, e o acesso chega na hora, no WhatsApp ou no e-mail.

Use essas horas no aparelho e no horário reais. Testar de manhã, no Wi-Fi vazio, e assinar para assistir de noite, com a casa cheia, é um teste incompleto. O passo a passo do pedido está em [teste grátis](/teste-gratis).

Quatro horas não respondem tudo para sempre. Respondem se a lista abre, se a imagem te serve e se o suporte responde enquanto você ainda não pagou um ano.

## Preço escrito, sem fidelidade escondida

Desconfie de valor que só aparece no privado, diferente do que está no site, ou de “promoção de hoje” sem dizer o que acontece na renovação. No Coffee Play os períodos estão publicados:

- Mensal: R$ 24,90
- Trimestral: R$ 69,90, equivalente a R$ 23,30 por mês
- Semestral: R$ 130,00, equivalente a R$ 21,66 por mês
- Anual: R$ 250,00, equivalente a R$ 20,83 por mês

A página de [planos](/planos) ainda informa a economia de cada período mais longo, que o trimestral é o mais popular, e que não há multa nem fidelidade. A renovação é manual. Isso importa: ninguém deveria descobrir uma cobrança recorrente que não escolheu.

Pontos extras, para mais de uma tela, têm preços especiais que não estão nessa tabela. Pergunte antes. O plano padrão é 1 tela, como a [FAQ](/faq) explica.

O pagamento aceito é PIX, cartão de crédito e boleto, descrito como 100% seguro. Pagar por um atalho que não seja o canal do site é outro assunto, tratado em [cuidados ao assinar](/blog/iptv-e-seguro).

## Suporte com horário e canal claros

“Tem suporte” não significa nada se você não sabe onde chamar. O Coffee Play mostra WhatsApp, o e-mail coffeeplayy@gmail.com e atendimento de segunda a segunda, 24 horas. Há também a central do assinante em coffeeplay.tv. Um serviço confiável deixa esses caminhos visíveis antes da compra, não só depois que o acesso para.

No teste, vale mandar uma dúvida simples e ver o tempo de resposta. Não precisa ser um problema grave. Se ninguém responde enquanto você ainda está nas quatro horas, imagine a resposta no meio de um jogo.

O catálogo anunciado passa de 90.000 conteúdos, com canais em 4K, Full HD, HD e SD, filmes e séries on demand, canais adultos opcionais e guia de programação. Trate “opcional” ao pé da letra: adultos não precisam estar na sua tela. Se isso importa na sua casa, confirme no teste, em vez de acreditar só no número grande.

## Aparelho e rede entram na escolha

O melhor serviço do anúncio falha numa TV sem sinal de Wi-Fi. A lista de compatíveis inclui Smart TV Samsung, LG, Sony e Android TV, TV Boxes como MXQ, Mi Box, Fire Stick e Roku, celular Android e iOS, computador e Chromecast. Veja o seu aparelho em [instalação](/instalacao) e leia [qual aparelho combina](/blog/melhor-aparelho-para-iptv) se ainda vai comprar a caixa.

A internet mínima informada é 10 Mega. Meça na sala. O guia de [internet para 4K](/blog/internet-para-iptv-4k) explica por que o número do contrato não é o número da TV.

## O que não precisa decidir agora

Você não precisa escolher o aplicativo definitivo no primeiro dia. O site não impõe um player. M3U e Xtream Codes são formatos de lista, explicados à parte. Smarters, TiviMate e XCIPTV são exemplos de apps que pedem esses dados, não um selo oficial. Comece pelo teste, no aparelho que você já tem. Trocar de player é reversível. Pagar um ano sem ter visto a imagem, não.

## Um critério simples de comparação

Se você estiver olhando dois anúncios, ponha os dois lado a lado nestas linhas: tem teste com hora marcada, o preço do mês e do ano está numa página, a renovação é manual ou automática, o suporte tem canal e horário, e o plano diz quantas telas inclui. O Coffee Play responde essas linhas no próprio site: 4 horas, tabela de R$ 24,90 a R$ 250,00, sem multa e sem fidelidade, WhatsApp 24 horas, 1 tela no padrão.

O que o anúncio não precisa prometer, e esta página também não promete, é que nunca haverá um canal fora do ar ou uma noite de Wi-Fi ruim. Isso depende da grade naquele dia e da sua rede. Por isso o teste na sua sala pesa mais do que um adjetivo. Se as linhas de cima faltarem no outro anúncio, você não tem como conferir o resto. Volte para quem publica os números e atende antes do pagamento.
`,
  },
  {
    kind: "article",
    slug: "iptv-e-seguro",
    publishedAt: "2026-10-28",
    path: "/blog/iptv-e-seguro",
    title: "IPTV é seguro? Cuidados ao assinar | Coffee Play",
    description:
      "Cuidados ao assinar: use o WhatsApp oficial, pague por PIX, cartão ou boleto e não compartilhe o login. O plano padrão do Coffee Play é 1 tela.",
    h1: "IPTV é seguro? Cuidados ao assinar",
    eyebrow: "Guia",
    intro:
      "Segurança, aqui, é o que você controla na hora de pedir o teste, pagar e guardar o acesso. Não é um certificado mágico colado no anúncio. O Coffee Play afirma compra segura, privacidade e pagamento 100% seguro. Os hábitos abaixo são o que faz essa frase valer na prática.",
    related: [relatedBase.escolher, relatedBase.faq, relatedBase.teste, relatedBase.m3u],
    minWords: 800,
    maxWords: 1500,
    body: `
## Use o canal que está no site

O WhatsApp de atendimento publicado no rodapé é (21) 98799-8271. O pedido de teste que aparece nos botões do site usa outro atalho oficial, também no domínio wa.me da página. O e-mail é coffeeplayy@gmail.com. A central do assinante fica em coffeeplay.tv. Se uma mensagem chega de um número novo, com senso de urgência, pedindo um PIX “diferente” para liberar o mesmo acesso, pare. Confira no site antes de pagar.

Grupo de rede social, perfil com nome parecido e anúncio que copia a marca não substituem esses canais. O [teste grátis](/teste-gratis) também se pede por ali, não por um link solto que alguém encaminhou sem contexto.

## Como o pagamento é descrito

As formas informadas são PIX, cartão de crédito e boleto. O texto do site diz que o pagamento é 100% seguro. Os planos têm página própria, com valor fechado: R$ 24,90 no mensal, R$ 69,90 no trimestral, R$ 130,00 no semestral e R$ 250,00 no anual. Sem multa, sem fidelidade, renovação manual. Essa combinação facilita a vida de quem não quer cobrança automática surpresa.

Pagar fora desse caminho, para uma chave que não veio do fluxo do site, é o ponto em que a frase “compra segura” deixa de te cobrir. Se o valor não bate com a [página de planos](/planos), não complete. Pergunte no WhatsApp oficial e espere a resposta no mesmo canal.

Não existe, nesta página, uma taxa escondida de adesão. Se alguém inventar uma, ela não está no site.

## O acesso é uma credencial

Usuário, senha ou link de lista são como a chave de casa. O plano padrão é para 1 tela. Compartilhar com outra residência, ou deixar o login aberto em dois aparelhos ao mesmo tempo, além de cair a imagem, espalha a credencial. A resposta sobre telas extras está na [FAQ](/faq): há preços especiais para pontos adicionais, que você deve consultar, não adivinhar.

Não publique print em que a senha apareça. Não mande o acesso em grupo. Se desconfiar que outra pessoa está usando, fale com o suporte para orientar a troca, em vez de continuar assistindo “até ver o que acontece”.

O formato desses dados, M3U ou Xtream, está explicado em [outro guia](/blog/m3u-ou-xtream-codes). Nenhum dos dois formatos é desculpa para baixar um aplicativo de um site aleatório. Se for usar um player, instale pela loja do aparelho quando ele existir ali. Os exemplos de tela estão em [apps](/apps), e nenhum deles é apresentado como aplicativo obrigatório da marca.

## O que o site afirma, e o que você observa

“Totalmente seguro” e “privacidade garantida” são frases da própria página, ao lado de compra segura e ativação imediata. Leia isso como compromisso de quem vende, e confira o comportamento: o teste chega sem você ter pago o ano, o suporte responde, o valor cobrado é o da tabela. Observação vale mais do que adjetivo.

O serviço pede internet de no mínimo 10 Mega e lista os aparelhos compatíveis. Não pede, no site, que você desligue a proteção do roteador, instale perfil estranho no celular ou entregue senha do banco. Qualquer pedido nesse sentido está fora do que está publicado.

Canais adultos são opcionais. Em casa com criança, trate essa opção como escolha, não como padrão inevitável. Confirme no teste o que aparece na grade.

## Um roteiro curto antes de assinar

Peça as quatro horas. Assista na sua TV. Chame o WhatsApp uma vez, com uma dúvida real. Confira se o preço é o da página. Pague por PIX, cartão ou boleto no fluxo do site. Guarde o acesso só com quem mora com você, respeitando 1 tela, ou pergunte o ponto extra. Se algo disso falhar, você ainda não está preso: não há fidelidade nem multa na renovação manual.

Quem quer um critério maior, além do pagamento, encontra em [como escolher um IPTV](/blog/como-escolher-iptv).

## O que fica de fora de propósito

Este texto não diz que IPTV é liberado ou proibido, porque o site do Coffee Play não faz essa afirmação e um guia de cuidado não substitui orientação jurídica. Também não inventa certificado, nota de loja ou quantidade de clientes. O que dá para checar está publicado: canais de contato, formas de pagamento, preços, teste de 4 horas, uma tela no plano padrão e a lista de aparelhos.

Se a sua dúvida é só a imagem caindo, o caminho é técnico, não de desconfiança: internet de 10 Mega na sala, uma tela por vez e o relato ao suporte. Esse outro problema está em [IPTV travando](/blog/iptv-travando). Segurança de pagamento e estabilidade de Wi-Fi se resolvem com atitudes diferentes, e misturar os dois só atrasa os dois.
`,
  },
  {
    kind: "article",
    slug: "melhor-aparelho-para-iptv",
    publishedAt: "2026-10-28",
    updatedAt: "2026-11-13",
    path: "/blog/melhor-aparelho-para-iptv",
    title: "Melhor aparelho para IPTV | Coffee Play",
    description:
      "Smart TV, TV Box, Fire Stick, celular ou PC estão na lista do Coffee Play. Veja qual encaixa na sala, na viagem ou no computador, com internet de 10 Mega.",
    h1: "Melhor aparelho para IPTV",
    eyebrow: "Guia",
    intro:
      "Não existe um aparelho campeão para todo mundo. Existe o que você já tem na sala, o que cabe na viagem e o que a sua internet aguenta. O Coffee Play lista vários compatíveis e diz que roda liso, com instalação em segundos. A escolha é encaixar essa lista na sua rotina.",
    related: [relatedBase.instalacao, relatedBase.internet, relatedBase.travando, relatedBase.apps],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que a lista oficial inclui

Os compatíveis publicados são estes:

- Smart TVs Samsung, LG, Sony e Android TV
- TV Box, com MXQ, Mi Box, Fire Stick e Roku entre os exemplos
- Celular Android e iOS, iPhone e iPad
- Computador Windows, Mac e Linux
- Chromecast, para transmitir do celular para a TV

A exigência de rede é a mesma para todos: no mínimo 10 Mega. Trocar de caixa não corrige um Wi-Fi que não chega na sala. Se a imagem corta, leia [IPTV travando](/blog/iptv-travando) e [internet para 4K](/blog/internet-para-iptv-4k) antes de comprar outro aparelho.

Cada grupo tem uma página própria em [instalação](/instalacao). O plano padrão continua sendo 1 tela, não importa qual caixa você escolha.

## Smart TV, quando ela já está na parede

Se a TV é Samsung, LG, Sony ou Android TV, você pode nem precisar de um aparelho extra. O acesso chega no WhatsApp ou no e-mail, e o suporte ajuda se a loja da TV for confusa. A vantagem é um controle só e nenhum decodificador ocupando a tomada. A limitação é a loja daquela marca: nem todo player aparece ali. Quando o aplicativo que você queria não existe na TV, um TV Box ligado na entrada HDMI resolve sem trocar o televisor.

4K na Smart TV só aparece como 4K se o conteúdo vier nessa faixa e se a rede segurar. A TV ser 4K não cria qualidade que a conexão não entrega.

## TV Box, Fire Stick e Roku

MXQ, Mi Box, Fire Stick e Roku estão agrupados no site como TV Box. São caixinhas na HDMI, úteis quando a Smart TV é antiga ou a loja dela é pobre. Fire Stick tem página separada porque muita gente procura por esse nome: [Coffee Play no Fire Stick](/instalacao/fire-stick). Android TV e as outras caixas estão em [Android e TV Box](/instalacao/android-tv-box).

Esses aparelhos costumam ser o lugar onde players como TiviMate aparecem. O Coffee Play não exige esse app. Se for usar um, o guia está em [apps](/apps), e os dados continuam sendo os da mensagem oficial, em M3U ou Xtream.

Uma caixa barata e sem folga de memória trava o sistema inteiro, não só um canal. Se o menu da caixa já está lento antes de abrir a lista, o limite é o aparelho.

## Celular, tablet e Chromecast

Android e iPhone/iPad estão na lista, e o benefício do plano cita assistir no celular ou na TV. Para viagem, ou para o quarto sem televisor, o celular basta. Na sala, o Chromecast entra como o site descreve: transmitir do celular para a TV. Os dois precisam enxergar o Wi-Fi com folga. O detalhe do celular está em [celular](/instalacao/celular). O caminho com o Chromecast na sala está em [IPTV no Chromecast](/blog/iptv-no-chromecast).

Celular no bolso com a tela bloqueada não deve ficar reproduzindo junto com a TV. Isso consome a única tela do plano padrão e parece “queda do serviço”.

## Computador

Windows, Mac e Linux servem para quem assiste na mesa, ou para testar se a lista abre antes de mexer na TV. É um bom primeiro passo nas quatro horas de teste: se no computador, ligado no cabo, a imagem vem, e na TV não, você isolou o problema na sala. A página é [Coffee Play no PC](/instalacao/pc). O guia [IPTV no computador](/blog/iptv-no-computador) detalha esse uso.

## Como decidir sem comprar à toa

Comece pelo que já está em casa. Peça o [teste de 4 horas](/teste-gratis) nesse aparelho. Se a loja não deixa instalar um player e você não quer outro, pergunte ao suporte antes de adquirir uma caixa. Se a TV for hostil e você já sabe que quer HDMI, um TV Box ou Fire Stick da lista basta. Não há, no site, um modelo “oficial” único nem uma exigência de marca além dos exemplos publicados.

Os preços do acesso, separados do preço do aparelho, continuam em [planos](/planos). A caixa você compra uma vez. O período do Coffee Play é mensal, trimestral, semestral ou anual, sem fidelidade.

## Uma ordem que evita gasto à toa

Primeiro meça a internet ao lado da TV. Se não chega perto dos 10 Mega, nenhum aparelho da lista vai criar banda. Depois peça as 4 horas de teste no que você já tem, mesmo que seja o celular ou o computador. Se a imagem servir e a loja da TV não deixar instalar um player, aí sim um TV Box ou Fire Stick entra na conversa. Se a imagem não servir nem no cabo, no computador, o aparelho novo não é o próximo passo: é o suporte, com o relato do teste.

Quem assiste em dois cômodos precisa lembrar da tela única do plano padrão antes de comprar duas caixas. O segundo ponto tem preço à parte, não publicado nesta página. Perguntar no WhatsApp custa menos do que duas caixas ligadas num login só, as duas caindo no meio do programa. O aparelho certo é o que a sua casa usa de verdade, na rede que ela tem, com o número de telas que o plano cobre.
`,
  },
  {
    kind: "article",
    slug: "iptv-no-chromecast",
    publishedAt: "2026-10-30",
    path: "/blog/iptv-no-chromecast",
    title: "IPTV no Chromecast: transmitir do celular | Coffee Play",
    description:
      "O Chromecast transmite o Coffee Play do celular para a TV. Confira o mesmo Wi-Fi, os 10 Mega, o plano de 1 tela e o teste grátis de 4 horas no WhatsApp.",
    h1: "IPTV no Chromecast: transmitir do celular",
    eyebrow: "Guia",
    intro:
      "No site do Coffee Play, o Chromecast não abre a lista sozinho. Ele transmite do celular para a TV. Se o aparelho já está na HDMI da sala, dá para assistir sem trocar o televisor, desde que o telefone e o Wi-Fi da casa acompanhem.",
    related: [
      { href: "/instalacao/celular", label: "Coffee Play no celular" },
      relatedBase.internet,
      relatedBase.aparelho,
      relatedBase.faq,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o site publica sobre o Chromecast

Na página de celular, o Chromecast aparece junto com Android e iOS. A frase do site é direta: dá para assistir no celular e, com Chromecast, transmitir do celular para a TV. Não há aplicativo oficial do Coffee Play para esse aparelho, nem uma geração obrigatória. O celular reproduz. A TV mostra.

Procurar uma loja dentro do Chromecast, como se ele fosse um TV Box, é um caminho que o site não descreve. MXQ, Mi Box, Fire Stick e Roku estão em [Android e TV Box](/instalacao/android-tv-box). O Chromecast está em [celular](/instalacao/celular). Se a TV já abre um player sem telefone, compare com [qual aparelho usar](/blog/melhor-aparelho-para-iptv) antes de insistir na transmissão.

O celular compatível é Android ou iPhone/iPad. A transmissão junta o telefone e a TV da sala quando a loja do televisor não ajuda, ou quando o controle que você quer é o que já está na mão.

## Celular e Chromecast na mesma rede

Os dois precisam ver o mesmo roteador. Rede de visitas, que isola os aparelhos, deixa o celular online e o Chromecast invisível. Se a TV não aparece para transmitir, saia do Wi-Fi de convidados e use a rede principal. Confira também se o telefone não caiu nos dados móveis. Dados móveis e o Wi-Fi da sala não se encontram.

A distância pesa nos dois pontos. O celular no sofá pode ter sinal cheio e o Chromecast atrás da TV ficar no canto morto. A imagem sai do telefone e ainda precisa chegar na HDMI. O guia de [internet para 4K](/blog/internet-para-iptv-4k) descreve esse caminho: o Wi-Fi entra duas vezes, no celular e de novo até a TV. A folga acaba mais rápido do que numa Smart TV ligada direto.

O piso publicado é no mínimo 10 Mega, medido ao lado da TV, não só na cozinha. Se a velocidade oscila, a transmissão oscila. Perto do roteador, 5 GHz costuma sobrar. Do outro lado da casa, o sinal no Chromecast pode ficar justo mesmo com um plano largo no contrato. O site não exige cabo. Assista alguns minutos só no celular. Se ali a imagem firma e só piora na TV, o limite está no segundo trecho de Wi-Fi, não na lista que você recebeu.

## O acesso abre no celular

O envio é imediato. Pedido o teste ou confirmado o pagamento, os dados chegam no WhatsApp ou no e-mail. Essa mensagem manda nos campos: um link de lista, ou servidor, usuário e senha. A diferença está em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). Não invente um servidor que a mensagem não trouxe, e não cole um link cortado pela quebra de linha.

O player fica no telefone. O site não impõe um aplicativo. Exemplos de tela, em outros aparelhos, estão em [apps](/apps), e nenhum deles é app obrigatório da marca. No celular, instale pela loja do Android ou da Apple quando o aplicativo existir ali. Arquivo solto ou APK de site desconhecido não faz parte do atendimento publicado.

Abra um canal no celular e só então transmita. Se a lista não carrega no telefone, a TV não corrige senha com espaço, usuário trocado ou formato errado. O suporte, de segunda a segunda e 24 horas, lê melhor um print em que a senha não aparece.

A função de transmitir é do celular, para o Chromecast que estiver na mesma rede. O Coffee Play não publica um botão com outro nome. Se o player não mostrar esse controle, use a opção de transmitir tela do próprio telefone. Continua sendo o celular levando a imagem até a TV, que é o uso descrito no site.

## Uma tela, mesmo com a TV ligada

Os planos padrão são para 1 tela. Transmitir é o celular usando o acesso, com a TV só exibindo. Abrir o mesmo login ao mesmo tempo na Smart TV, no tablet ou no telefone de outra pessoa são duas reproduções, e o plano padrão não foi descrito para isso.

Feche os outros aparelhos antes de concluir que o Chromecast derrubou o canal. A pergunta sobre mais telas está nas [dúvidas frequentes](/faq). O ponto adicional tem preço especial, não publicado neste guia. Se a sala e o quarto precisam funcionar juntos, pergunte no WhatsApp em vez de assumir o valor.

O celular que transmite precisa seguir na rede. Em alguns telefones, bloquear a tela pausa o aplicativo ou corta a transmissão. Se a TV congela quando o telefone apaga, destrave e veja se a imagem volta. Deixar o telefone tocando no bolso e ainda abrir outro aplicativo na TV consome a única tela do plano.

## Como usar as quatro horas de teste

O [teste grátis de 4 horas](/teste-gratis) mostra esse arranjo na sua sala, não na casa de outra pessoa. Peça no WhatsApp, receba os dados na hora e use as horas no horário em que você assiste, com o Wi-Fi do dia a dia.

- Assista alguns minutos só no celular, ao lado da TV, sem transmitir.
- Transmita o mesmo canal e espere cerca de dez minutos, com download e videochamada pausados.
- Abra também um filme ou uma série on demand. O catálogo inclui filmes e séries on demand e canais em 4K, Full HD, HD e SD.
- Se a grade aparecer, ela é o guia de programação citado no plano. Se não aparecer, o canal ainda pode tocar.

4K pede mais da rede do que HD. Se a transmissão em 4K corta e o HD segura, a sala está no limite da faixa mais pesada. Não é obrigatório assistir tudo em 4K. O mínimo informado continua 10 Mega. Se o celular segura e a TV picota, o ajuste é o Wi-Fi da sala. Se os dois picotam, com a casa quieta e a medição acima dos 10 Mega, siga o guia de [imagem travando](/blog/iptv-travando) e leve aparelho, Wi-Fi, se havia outra tela e o canal da falha.

## Quando outro aparelho faz mais sentido

O Chromecast depende do celular por perto, acordado e na mesma rede. Quem quer a TV sozinha, com um controle só, olha Smart TV Samsung, LG, Sony ou Android TV, ou um TV Box como MXQ, Mi Box, Fire Stick e Roku. O mapa está em [instalação](/instalacao). O site não pede que você compre um aparelho novo para fazer o teste.

Não troque de caixa se o celular já mostra a imagem e o que falta é sinal na sala. Aparelho novo não cria mega. Se a loja da TV não ajuda e você não quer o telefone no meio da sessão, um TV Box da lista entra depois de ver a imagem pelo menos uma vez.

## Se a imagem servir

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela, com o equivalente mensal de cada período, está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto. O preço do Chromecast não está no site, e este texto não inventa um. O hardware é seu. O Coffee Play cobra o período do acesso.

Se algo falhar, o WhatsApp de suporte do rodapé é (21) 98799-8271 e o e-mail é coffeeplayy@gmail.com, com atendimento 24 horas. Diga se o celular sozinho toca, se o Chromecast aparece para transmitir, se os dois estão na mesma rede e se outro login estava aberto. A conversa começa do ponto em que a sua sala realmente parou.
`,
  },
  {
    kind: "article",
    slug: "esporte-filmes-e-series",
    publishedAt: "2026-11-05",
    path: "/blog/esporte-filmes-e-series",
    title: "Como achar esporte, filmes e séries no IPTV | Coffee Play",
    description:
      "O Coffee Play publica canais ao vivo, filmes, séries on demand e EPG. Saiba como achar esporte na lista e confira a grade no teste grátis de 4 horas.",
    h1: "Como achar esporte, filmes e séries no IPTV",
    eyebrow: "Guia",
    intro:
      "A lista parece enorme quando você só quer um jogo, um filme ou o próximo episódio. O Coffee Play publica o tamanho do catálogo e o tipo de conteúdo. Não publica a grade de um campeonato nem a ficha de um filme. Dá para procurar com método, e as quatro horas de teste mostram o que abre na sua TV.",
    related: [relatedBase.internet, relatedBase.travando, relatedBase.m3u, relatedBase.teste],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o catálogo publicado inclui

O site fala em mais de 90.000 conteúdos. Os benefícios nomeados são canais em 4K, Full HD, HD e SD, filmes e séries on demand, canais adultos opcionais, guia de programação (EPG) e assistir no celular ou na TV. Esse é o mapa. Não há, nas páginas do Coffee Play, uma contagem de canais de esporte, de notícia ou de desenho.

Esporte, neste texto, é programação ao vivo: o jogo acontece na hora. Filme e série on demand são outra prateleira, e o título começa quando você dá o play. Procurar o filme no meio dos canais, ou o jogo no meio dos filmes, é o jeito mais comum de achar que a lista não tem o que você quer.

## Onde a lista separa as coisas

O acesso chega no WhatsApp ou no e-mail, na hora, quando o teste é pedido ou o pagamento é confirmado. A mensagem traz um link de lista ou servidor, usuário e senha. Os dois formatos estão em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). O player monta os grupos a partir dessa mensagem. O Coffee Play não escolhe o nome dos grupos e não impõe um aplicativo. IPTV Smarters, TiviMate e XCIPTV são exemplos de tela, em [apps](/apps), e nenhum deles é aplicativo oficial da marca.

Na maior parte desses players a TV ao vivo fica separada de filmes e de séries. O rótulo muda: ao vivo, live, filmes, séries, on demand. Use o que aparecer no seu aparelho. Se o grupo de filmes abrir vazio e o de canais estiver cheio, a lista pode ter carregado pela metade, ou o formato colado não é o da mensagem. Volte ao WhatsApp ou ao e-mail antes de concluir que não existe filme.

A busca do aplicativo rende mais do que rolar tudo. Digite uma palavra do que você quer ver e olhe em qual grupo o resultado caiu. Um título em filmes não é um canal de jogo. Um nome em canais não é um episódio para continuar no dia seguinte.

## Esporte ao vivo

Quem procura esporte quase sempre quer um jogo ao vivo, muitas vezes de futebol. O site não lista campeonatos, times nem um pacote separado. Abra os grupos de canais, use a busca do player e leia o guia de programação quando ele aparecer. Se o nome do programa estiver na grade, você confirma o canal. Se o jogo esperado não estiver lá, não complete a lista com um link de fórum. Lista de outra pessoa não é o acesso do Coffee Play.

O horário muda o que passa. De tarde o canal pode estar em outro programa, e à noite no jogo. O EPG mostra o agora, quando a lista e o aplicativo conseguem exibi-lo. Não é um calendário do mês. Grade em branco também não apaga o canal: em vários players a opção fica desligada. Os exemplos de tela estão em [apps](/apps).

No jogo, a faixa de qualidade pesa. Canais em SD e HD pedem menos da rede do que um canal em 4K. O catálogo inclui essas faixas. O site não diz que todo canal existe nas quatro, nem que o jogo de hoje está em 4K. Se a imagem mais pesada cortar, procure na mesma lista uma opção em HD parecida com a que você já via. O piso publicado é 10 Mega, medidos perto da TV. A conta entre esse piso e o 4K está no [guia de internet para 4K](/blog/internet-para-iptv-4k).

## Uma tela quando a casa assiste junta

O plano padrão é de 1 tela. Celular aberto no bolso e TV na sala são duas reproduções, e no meio do jogo isso parece falha do canal. Feche os outros aparelhos, espere um minuto e deixe só a tela em que a família está. A pergunta sobre mais telas está nas [dúvidas frequentes](/faq). Pontos adicionais têm preços especiais, fora desta página. Se a sala e o quarto precisam do mesmo jogo ao mesmo tempo, pergunte no WhatsApp antes de chutar o valor. Episódio no celular e filme na TV, no mesmo login, esbarram no mesmo limite.

## Filmes e séries on demand

On demand é o benefício escrito como filmes e séries. Você escolhe o título, sem esperar o horário da grade. Buscar pelo nome funciona melhor do que abrir o primeiro grupo e desistir na letra A. Se o nome não aparecer, pode ser grafia, grupo errado ou um título que não está na lista naquele dia. O site não promete um filme ou uma série específicos. As quatro horas de teste servem para procurar o que a sua casa assiste de verdade.

Um filme pode levar uns segundos para começar e, depois, seguir. Um jogo não espera. Se os dois travam, o caminho é o guia de [imagem travando](/blog/iptv-travando): rede, aparelho e segunda tela. Se só o 4K do filme falha e o HD segue, a sala está no limite da faixa mais pesada.

O aparelho muda a loja, não o tipo de conteúdo. Smart TV Samsung, LG, Sony e Android TV, TV Box como MXQ, Mi Box, Fire Stick e Roku, celular, computador e Chromecast estão entre os compatíveis. O mapa está em [onde instalar](/instalacao). Se a TV não deixa instalar um player, o texto sobre [qual aparelho usar](/blog/melhor-aparelho-para-iptv) evita comprar uma caixa no escuro.

## Grade, adultos e o resto da casa

O EPG descreve o programa atual dos canais que a lista trouxe. Ajuda a achar o jogo sem entrar em dez canais às cegas. Não substitui filmes e séries: on demand não fica na grade do canal ao vivo. Se a grade vier em branco num canal e preenchida no outro, anote os dois e siga no que abre. Esse relato ajuda o suporte, que atende de segunda a segunda, 24 horas.

Canais adultos são opcionais. A palavra está no site, e cabe em casa com criança. No teste, veja se o grupo aparece. Se aparecer e você não quiser, fale com o suporte antes de seguir um passo que mexe na lista ou pede arquivo fora da loja do aparelho. Não há, publicado, um menu de controle parental nem um pacote infantil com preço próprio. Para desenho ou programa familiar, use os grupos da sua lista e a busca do player, e confirme na própria TV.

## As quatro horas no seu horário

O [teste grátis de 4 horas](/teste-gratis) cabe num canal ao vivo, num filme e numa série, no Wi-Fi do dia a dia, antes de escolher o período. Peça no WhatsApp. Os dados chegam na hora.

- Fique cerca de dez minutos num canal ao vivo, no tipo de programa que você assiste.
- Abra um filme e uma série pelos grupos on demand, não pela lista de canais.
- Veja se o guia mostra o nome do programa atual.
- Confira se outro aparelho estava com o mesmo login.

Se a imagem cortar só no ao vivo, os guias de [internet para 4K](/blog/internet-para-iptv-4k) e de [imagem travando](/blog/iptv-travando) vêm antes de um plano novo. Se nada abrir, revise o formato da lista. Quando a loja da TV não ajuda, as páginas de instalação separam [Smart TV](/instalacao/smart-tv), [Android e TV Box](/instalacao/android-tv-box), [Fire Stick](/instalacao/fire-stick), [celular](/instalacao/celular) e [computador](/instalacao/pc).

## O preço é o do período

Esporte, filme e série usam o mesmo acesso. Os valores publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00, sem multa, sem fidelidade e com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto.

Um adicional para liberar esporte ou liberar filme não está no site. Confirme no WhatsApp de suporte, (21) 98799-8271, ou no e-mail coffeeplayy@gmail.com. O teste mostra se a lista da sua casa tem o que você procura. O período só define por quanto tempo o acesso fica com você.
`,
  },
  {
    kind: "article",
    slug: "iptv-no-fire-stick",
    publishedAt: "2026-11-06",
    path: "/blog/iptv-no-fire-stick",
    title: "IPTV no Fire Stick e no Fire TV | Coffee Play",
    description:
      "O Fire Stick é um TV Box compatível com o Coffee Play. Veja como ele difere do Chromecast, os 10 Mega, a tela única e o teste grátis de 4 horas.",
    h1: "IPTV no Fire Stick e no Fire TV",
    eyebrow: "Guia",
    intro:
      "O Fire Stick fica na HDMI e abre a lista com o próprio controle. No site do Coffee Play ele aparece como TV Box, ao lado de MXQ, Mi Box e Roku. Não é o caminho do Chromecast, que depende do celular. Se a caixinha já está na TV, dá para testar a imagem nela, com a internet da sala.",
    related: [
      { href: "/instalacao/fire-stick", label: "Coffee Play no Fire Stick" },
      { href: "/blog/iptv-no-chromecast", label: "IPTV no Chromecast" },
      relatedBase.aparelho,
      relatedBase.faq,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o site publica

O Fire Stick está na lista de TV Boxes compatíveis, junto com MXQ, Mi Box e Roku. A página própria diz que o acesso chega no WhatsApp ou no e-mail, na hora, de forma automática. O texto de Android TV lembra que o stick também entra naquele grupo e aponta para [Coffee Play no Fire Stick](/instalacao/fire-stick). As outras caixas ficam em [Android e TV Box](/instalacao/android-tv-box).

A home resume a compatibilidade numa frase: não importa o dispositivo, o Coffee Play roda liso, e a instalação é em segundos. O suporte, de segunda a segunda e 24 horas, entra quando a loja do aparelho não mostra o que você esperava.

Não há, publicado, um modelo obrigatório. O site não separa geração, tamanho nem resolução da caixa. Na conversa do dia a dia, Fire Stick, Fire TV Stick e Fire TV se misturam. O site usa Fire Stick. Este guia acompanha os outros nomes porque descrevem a mesma ideia: um aparelho da Amazon na entrada HDMI, com controle próprio. O Coffee Play não publica diferença de plano entre esses nomes, nem diz que um modelo aceita 4K e outro não. A faixa 4K, Full HD, HD ou SD é do conteúdo e da rede. A TV ser 4K não cria qualidade que a conexão não entrega.

## O que muda em relação ao Chromecast

O Chromecast, na página de celular, transmite do celular para a TV. O telefone reproduz, a TV mostra, os dois precisam ver o mesmo Wi-Fi e o celular precisa continuar acordado. O guia [IPTV no Chromecast](/blog/iptv-no-chromecast) percorre esse arranjo.

No Fire Stick a lista abre na própria caixa. O celular pode ficar guardado. O controle que muda de canal é o do stick. Para quem quer a TV sozinha, esse é o ponto prático.

A rede também muda. No Chromecast o Wi-Fi entra duas vezes, no celular e de novo até a TV. No Fire Stick há um aparelho na sala, e o diagnóstico fica mais direto: ou a caixa recebe sinal, ou não recebe. Atrás do painel, dentro de um rack fechado, o stick sofre o mesmo canto morto de qualquer aparelho na HDMI.

O catálogo não muda com a caixa. O site fala em mais de 90.000 conteúdos, canais em 4K, Full HD, HD e SD, filmes e séries on demand, canais adultos opcionais e guia de programação. Não existe um pacote só de Fire Stick, nem uma taxa para liberar o aparelho. Quem ainda compara caixas pode ler [qual aparelho usar](/blog/melhor-aparelho-para-iptv). O site não pede um stick novo para fazer o teste.

## O acesso, sem app da marca

A mensagem do WhatsApp ou do e-mail manda nos campos. Pode ser um link de lista, ou servidor, usuário e senha. Os dois formatos estão em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). Cole sem espaço nas pontas. Não invente um servidor que a mensagem não trouxe, e não complete um link cortado pela quebra de linha.

O Coffee Play não impõe um aplicativo e não apresenta um player oficial para o Fire Stick. IPTV Smarters, TiviMate e XCIPTV são exemplos de tela, reunidos em [apps](/apps). Nenhum deles é app da marca. O guia do [TiviMate](/apps/tivimate) observa que muita gente também o usa no Fire Stick, e deixa registrado que não é o aplicativo oficial. Se a loja mostrar outro player que aceite M3U ou Xtream, a lógica é a mesma: casar os campos com a mensagem.

Instale pela loja do próprio aparelho, quando o aplicativo estiver ali. Arquivo solto ou APK de site desconhecido não faz parte do atendimento publicado. Se a loja não mostrar o player que você tinha em mente, chame o WhatsApp e diga o modelo, em vez de seguir um passo achado fora do site.

## Os 10 Mega ao lado da TV

A exigência é uma conexão de no mínimo 10 Mega e um aparelho compatível: TV, celular, TV Box ou computador. Dez mega é o piso informado, não uma garantia de 4K com a casa cheia. Meça ao lado da TV. O número bom na cozinha não é o número atrás do televisor. Se o teste oscila, a imagem oscila.

Perto do roteador, 5 GHz costuma sobrar. Do outro lado da casa, o sinal no stick pode ficar justo mesmo com um plano largo no contrato. Aproximar o roteador ou tirar a caixa de um rack fechado muda mais do que insistir no mesmo canal. O site não exige cabo.

Canais em SD e HD pedem menos do que um canal em 4K. Se o 4K corta e o HD segura, a sala está no limite da faixa mais pesada. Não é obrigatório assistir tudo em 4K. A conta está em [qual internet para 4K](/blog/internet-para-iptv-4k). Pause download e videochamada e veja se o canal firma por uns dez minutos. Se firmar, o limite era a rede dividida, não a lista.

## Uma tela por vez

Os planos padrão são para 1 tela. O Fire Stick na sala e o celular no sofá, com o mesmo login, são duas reproduções. Uma das duas tende a cair, e a culpa parece ser da caixa. Feche o aplicativo nos outros aparelhos, espere um minuto e deixe só a TV.

A pergunta sobre mais telas está nas [dúvidas frequentes](/faq). Pontos adicionais têm preços especiais, fora deste guia. Se a sala e o quarto precisam funcionar juntos, pergunte no WhatsApp antes de assumir que um acesso cobre as duas caixas.

## As quatro horas no stick

O [teste grátis de 4 horas](/teste-gratis) mostra essa caixa na sua casa, no horário em que você assiste, com o Wi-Fi do dia a dia. Peça no WhatsApp. Os dados chegam na hora.

- Confira se a TV está na entrada HDMI do stick e se o controle dele responde.
- Fique cerca de dez minutos num canal ao vivo, com a casa quieta.
- Abra também um filme ou uma série on demand. Os dois estão nos benefícios publicados.
- Se a grade aparecer, ela é o guia de programação do plano. Se não aparecer, o canal ainda pode tocar.
- Veja se outro aparelho ficou com o mesmo login.

## Se a imagem não firmar

Se a lista não carrega, releia a mensagem: formato trocado, senha com letra parecida, link pela metade. Se o mesmo acesso abre no celular, na mesma rede, e falha só no Fire Stick, a lista está chegando. O ajuste é a caixa, a loja ou o Wi-Fi atrás da TV.

Se os dois picotam, com uma tela só e a medição ao lado da TV acima dos 10 Mega, siga o guia de [imagem travando](/blog/iptv-travando). Anote o aparelho, se está no Wi-Fi, se havia outra tela e em qual canal a falha aparece. O WhatsApp do rodapé é (21) 98799-8271 e o e-mail é coffeeplayy@gmail.com, com atendimento 24 horas.

Não troque de stick se o que falta é sinal na sala. Aparelho novo não cria mega. Se a Smart TV que você já tem abre um player, ela continua na lista: Samsung, LG, Sony e Android TV. O mapa está em [onde instalar](/instalacao).

## Se o teste convencer

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto. O preço do Fire Stick não está no site, e este texto não inventa um. O aparelho é seu. O Coffee Play cobra o período do acesso.

Canais adultos são opcionais. Em casa com criança, veja no teste se o grupo aparece e fale com o suporte se quiser tirá-lo da frente, sem seguir um arquivo fora da loja.

Comece pela caixa que já está na HDMI, na rede que a sala tem, com uma tela por vez. As quatro horas dizem se essa combinação te serve, antes de qualquer período mais longo.
`,
  },
  {
    kind: "article",
    slug: "iptv-na-smart-tv",
    publishedAt: "2026-11-10",
    path: "/blog/iptv-na-smart-tv",
    title: "IPTV na Smart TV: Samsung, LG, Sony e Android TV | Coffee Play",
    description:
      "Samsung, LG, Sony e Android TV estão na lista do Coffee Play. Veja quando a Smart TV basta, os 10 Mega, a tela única e o teste grátis de 4 horas.",
    h1: "IPTV na Smart TV: Samsung, LG, Sony e Android TV",
    eyebrow: "Guia",
    intro:
      "A Smart TV já está na parede, com o controle no sofá. Samsung, LG, Sony e Android TV entram na lista do Coffee Play. Dá para testar nelas antes de comprar uma caixa, desde que a loja da TV tenha um player e a internet da sala chegue aos 10 Mega.",
    related: [
      { href: "/instalacao/smart-tv", label: "Coffee Play na Smart TV" },
      relatedBase.aparelho,
      { href: "/blog/iptv-no-fire-stick", label: "IPTV no Fire Stick" },
      relatedBase.faq,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o site publica

Samsung, LG, Sony e Android TV estão no grupo de Smart TVs compatíveis. A página [Coffee Play na Smart TV](/instalacao/smart-tv) repete essa lista. A home diz que não importa o dispositivo, o Coffee Play roda liso, e a instalação é em segundos. O suporte, de segunda a segunda e 24 horas, entra quando a loja da TV não mostra o que você esperava.

Não há, publicado, um modelo, uma polegada ou um ano obrigatório. O site não separa plano por marca. A televisão da sala e um TV Box usam o mesmo acesso. O que muda é a loja daquele televisor e o Wi-Fi atrás do painel.

Android TV aparece em duas páginas. Se o televisor da parede já é Android TV, ele está na lista de Smart TV. A página de [Android e TV Box](/instalacao/android-tv-box) cobre o mesmo sistema numa caixa HDMI: MXQ, Mi Box, Fire Stick e Roku, além de Android TV. O mapa geral está em [onde instalar](/instalacao).

## Comece pela TV que você já tem

O controle da sala já existe. Não há segunda caixa na tomada, nem um celular que precise ficar acordado para a imagem continuar. Por isso a Smart TV é o primeiro teste. O acesso chega no WhatsApp ou no e-mail, na hora, quando o teste é pedido ou o pagamento é confirmado.

O [teste grátis de 4 horas](/teste-gratis) cabe nessa TV, no horário em que a casa assiste. Peça no WhatsApp. Os dados chegam na hora. Quatro horas no televisor mostram a loja, a lista e a rede da sala. Se a imagem abrir e ficar estável, o caminho está resolvido. Se a loja não tiver um player, uma caixa na HDMI entra depois. Quem ainda compara aparelhos pode ler [qual aparelho usar](/blog/melhor-aparelho-para-iptv).

## A loja não é a mesma em toda marca

Samsung, LG e Sony não dividem a mesma loja. Android TV tem outra. O Coffee Play não impõe um aplicativo e não publica um player oficial. IPTV Smarters, TiviMate e XCIPTV são exemplos de tela, em [apps](/apps). Nenhum deles é aplicativo da marca.

O guia do [TiviMate](/apps/tivimate) registra um limite: Smart TV Samsung, LG ou Sony sem Android pode não ter esse aplicativo na loja. A lista continua válida em outro player da própria TV. Se nenhum aceitar o acesso, um [TV Box](/instalacao/android-tv-box) ou um [Fire Stick](/instalacao/fire-stick) na HDMI resolve sem trocar o televisor. Não compre a caixa só porque um app sumiu da busca, se outro já abre a lista.

Instale pela loja do televisor, quando o aplicativo estiver ali. Arquivo solto ou APK de site desconhecido não faz parte do atendimento publicado. Se a busca voltar vazia, chame o WhatsApp e diga a marca. Um passo achado fora do site, pedindo arquivo que a loja não tem, não é o caminho descrito.

A mensagem do WhatsApp ou do e-mail manda nos campos: um link de lista, ou servidor, usuário e senha. No primeiro caso o player chama de playlist ou M3U. No segundo, de Xtream, API ou login. Use o formato escrito. Não invente um servidor e não complete um link cortado pela quebra de linha. Cole sem espaço nas pontas.

## Os 10 Mega atrás do painel

A exigência é uma conexão de no mínimo 10 Mega e um aparelho compatível: TV, celular, TV Box ou computador. Dez mega é o piso informado, não uma garantia de 4K com a casa cheia. Meça ao lado da TV. O número bom na cozinha não é o número atrás do televisor. Aproximar o roteador ou tirá-lo de um armário muda mais do que insistir no mesmo canal. O site não exige cabo. Se a TV tiver entrada de rede, um cabo numa noite de teste separa as causas: se no cabo firma e no Wi-Fi pula, o ajuste é a rede da sala.

Canais em SD e HD pedem menos do que um canal em 4K. O catálogo inclui 4K, Full HD, HD e SD, além de filmes e séries on demand, e passa de 90.000 conteúdos. O site não diz que todo canal existe nas quatro faixas. A TV ser 4K não cria qualidade que a conexão não entrega. Se o 4K corta e o HD segura, a sala está no limite da faixa mais pesada. A conta está em [qual internet para 4K](/blog/internet-para-iptv-4k). Pause download e videochamada por uns dez minutos. Se o canal firmar, o limite era a rede dividida.

## Uma tela, mesmo na TV grande

Os planos padrão são para 1 tela. A Smart TV e o celular no sofá, com o mesmo login, são duas reproduções. Uma tende a cair, e a culpa parece ser da televisão. Feche o aplicativo nos outros aparelhos, espere um minuto e deixe só a TV.

A pergunta sobre mais telas está nas [dúvidas frequentes](/faq). Pontos adicionais têm preços especiais, fora deste guia. Se a sala e o quarto precisam funcionar juntos, pergunte no WhatsApp antes de assumir o valor.

O Chromecast, na página de [celular](/instalacao/celular), é outro arranjo: o telefone transmite para a TV e precisa continuar acordado. A Smart TV que abre o player sozinha não depende disso.

O guia de programação aparece quando a lista e o player mostram a grade. Grade em branco não apaga o canal. Canais adultos são opcionais. Em casa com criança, veja no teste se o grupo aparece e fale com o suporte se quiser tirá-lo da frente, sem arquivo fora da loja.

## As quatro horas na própria TV

Use o teste na televisão da sala, não só no celular ao lado do roteador.

- Deixe a TV na rede principal. A rede de visitas, que isola aparelhos, tira a TV do caminho.
- Fique cerca de dez minutos num canal ao vivo, com a casa quieta.
- Abra um filme ou uma série on demand. Os dois estão nos benefícios.
- Se a grade aparecer, ela é o guia do plano. Se não aparecer, o canal ainda pode tocar.
- Veja se outro aparelho ficou com o mesmo login.

Se a lista não carrega, releia a mensagem antes de culpar a marca da TV. Se o mesmo acesso abre no celular, na mesma rede, e falha só na Smart TV, a lista está chegando. O ajuste é a loja, o player ou o Wi-Fi atrás do painel. Se os dois picotam, com uma tela só e a medição ao lado da TV acima dos 10 Mega, anote aparelho, Wi-Fi, outra tela e o canal. O WhatsApp do rodapé é (21) 98799-8271 e o e-mail é coffeeplayy@gmail.com, 24 horas.

## Quando uma caixa faz mais sentido

A caixa entra quando a loja da TV não oferece um player que aceite a lista. Fire Stick, MXQ, Mi Box e Roku usam o mesmo acesso na HDMI, sem trocar o televisor. O guia [IPTV no Fire Stick](/blog/iptv-no-fire-stick) detalha o stick. As outras caixas estão em [Android e TV Box](/instalacao/android-tv-box).

Não troque de televisor se o que falta é sinal na sala. Aparelho novo não cria mega. Também não compre uma caixa antes das quatro horas na TV que você já tem. O site não aponta um modelo oficial.

Se a TV nem abre uma loja, o [celular](/instalacao/celular) ou o [computador](/instalacao/pc) servem para ver a lista uma vez. Android, iPhone/iPad, Windows, Mac e Linux estão entre os compatíveis.

## Se o teste convencer

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto. O preço da TV não está no site, e este texto não inventa um. O televisor é seu. O Coffee Play cobra o período do acesso.

Comece pela Smart TV que já está na parede, com uma tela por vez. As quatro horas dizem se essa combinação te serve, antes de um período longo e antes de uma caixa nova.
`,
  },
  {
    kind: "article",
    slug: "iptv-no-computador",
    publishedAt: "2026-11-13",
    path: "/blog/iptv-no-computador",
    title: "IPTV no computador: Windows, Mac e Linux | Coffee Play",
    description:
      "Windows, Mac e Linux estão na lista do Coffee Play. Confira os 10 Mega, a tela única, o acesso no WhatsApp e o teste grátis de 4 horas na mesa.",
    h1: "IPTV no computador: Windows, Mac e Linux",
    eyebrow: "Guia",
    intro:
      "O computador já está na mesa, com teclado e, muitas vezes, cabo de rede. Windows, Mac e Linux entram na lista do Coffee Play. Dá para assistir ali e também para ver se a lista abre antes de culpar a TV da sala.",
    related: [
      { href: "/instalacao/pc", label: "Coffee Play no computador" },
      relatedBase.aparelho,
      relatedBase.travando,
      relatedBase.faq,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o site publica sobre o computador

Windows, Mac e Linux estão na página [Coffee Play no computador](/instalacao/pc). A condição é a mesma dos outros aparelhos: uma conexão de no mínimo 10 Mega. A home resume a compatibilidade numa frase: não importa o dispositivo, o Coffee Play roda liso, e a instalação é em segundos. O suporte, de segunda a segunda e 24 horas, entra quando a lista não abre na mesa.

O site não publica um modelo de computador, uma quantidade de memória nem um sistema preferido. Também não separa plano por Windows, Mac ou Linux. A televisão da sala e o computador usam o mesmo acesso. O que muda é onde você assiste e como a rede chega nessa máquina. O mapa dos outros aparelhos está em [onde instalar](/instalacao).

## Assistir na mesa e conferir a lista

Há dois usos claros para o computador. O primeiro é assistir ali mesmo: na escrivaninha, no notebook, num quarto sem televisor. O segundo é conferir se a lista abre antes de mexer na TV. O guia de [qual aparelho usar](/blog/melhor-aparelho-para-iptv) cita esse segundo uso. Aqui o foco é a máquina em si.

O catálogo não muda com o sistema. O site fala em mais de 90.000 conteúdos, canais em 4K, Full HD, HD e SD, filmes e séries on demand, canais adultos opcionais e guia de programação. Não existe um pacote só de computador. O benefício do plano também cita assistir no celular ou na TV. O computador entra pela lista de compatíveis, com a mesma exigência de rede.

## Windows, Mac e Linux no mesmo acesso

Os três nomes aparecem juntos. O Coffee Play não publica diferença de preço, de grade ou de formato entre eles. A mensagem que chega no WhatsApp ou no e-mail vale para qualquer um. Pode ser um link de lista, ou servidor, usuário e senha. Os dois formatos estão em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). Cole sem espaço nas pontas. Não invente um servidor que a mensagem não trouxe, e não complete um link cortado pela quebra de linha.

O envio é imediato. Pedido o teste ou confirmado o pagamento, os dados chegam no WhatsApp ou no e-mail. Essa mensagem é a fonte. Se a tela do player pede um campo que ela não traz, pare e fale com o suporte. Chutar endereço é o atalho mais curto para uma lista que não abre.

Um notebook e um desktop da mesma casa continuam sendo aparelhos. O plano padrão é de 1 tela. Abrir o acesso nos dois ao mesmo tempo, ou no computador e na TV juntos, sai do que o plano descreve. A pergunta sobre mais telas está nas [dúvidas frequentes](/faq).

## Sem aplicativo da marca

O Coffee Play não impõe um player e não publica um aplicativo oficial para Windows, Mac ou Linux. IPTV Smarters, TiviMate e XCIPTV são exemplos de tela em outros aparelhos, reunidos em [apps](/apps). Nenhum deles é aplicativo da marca, e os guias deles falam de celular Android, Android TV e TV Box. Esses nomes não são o caminho obrigatório do computador.

Se o sistema tiver uma loja e nela existir um player que aceite M3U ou Xtream, case os campos com a mensagem. Instale por essa loja. Arquivo solto ou página de download desconhecida não faz parte do atendimento publicado. Se a loja não mostrar um player que você reconheça, chame o WhatsApp e diga se a máquina é Windows, Mac ou Linux.

O navegador não está descrito como player oficial. Se o link da lista numa aba não toca, volte à mensagem, confira o formato e use um player que peça aqueles campos. O suporte, 24 horas, lê melhor um print em que a senha não aparece.

## Os 10 Mega na própria máquina

A exigência é uma conexão de no mínimo 10 Mega e um aparelho compatível: TV, celular, TV Box ou computador. Dez mega é o piso informado, não uma garantia de 4K com a casa cheia. Meça no computador que vai reproduzir. O número bom no celular, ao lado do roteador, não é o número do notebook no outro quarto.

Cabo de rede, quando o computador tem entrada, tira o Wi-Fi do caminho. O site não exige cabo. Ele só torna o diagnóstico mais claro: se no cabo a imagem firma e no Wi-Fi volta a pular, o ajuste é a rede, não um plano novo.

Canais em SD e HD pedem menos do que um canal em 4K. O site não diz que todo canal existe nas quatro faixas. Se o 4K corta e o HD segura, a máquina está no limite da faixa mais pesada. Não é obrigatório assistir tudo em 4K. A conta está em [qual internet para 4K](/blog/internet-para-iptv-4k).

O próprio computador divide a rede. Atualização do sistema, backup de fotos e um download na mesma máquina comem a margem que o canal precisava. Pause isso e veja se a imagem firma por uns dez minutos. Se firmar, o limite era o uso da máquina, não a lista. Se a imagem congela em todo canal, com a casa quieta, siga o guia de [imagem travando](/blog/iptv-travando).

## Uma tela por vez

Os planos padrão são para 1 tela. O computador na mesa e a Smart TV na sala, com o mesmo login, são duas reproduções. Uma tende a cair, e a culpa parece ser do sistema. Feche o player nos outros aparelhos, espere um minuto e deixe só o computador.

Pontos adicionais têm preços especiais, fora deste guia. Se a mesa e a sala precisam funcionar juntas, pergunte no WhatsApp antes de assumir o valor. Canais adultos são opcionais. Em casa com criança, veja no teste se o grupo aparece e fale com o suporte se quiser tirá-lo da frente. O guia de programação aparece quando a lista e o player mostram a grade. Grade em branco não apaga o canal.

## As quatro horas na máquina que você usa

O [teste grátis de 4 horas](/teste-gratis) mostra o computador na sua rede, no horário em que você assiste. Peça no WhatsApp. Os dados chegam na hora.

- Deixe a máquina na rede principal. A rede de visitas, que isola aparelhos, atrapalha quando o computador precisa enxergar o resto da casa.
- Fique cerca de dez minutos num canal ao vivo, com download e videochamada pausados.
- Abra um filme ou uma série on demand. Os dois estão nos benefícios publicados.
- Se a grade aparecer, ela é o guia de programação do plano. Se não aparecer, o canal ainda pode tocar.
- Veja se outro aparelho ficou com o mesmo login.

Se a lista não carrega, releia a mensagem: formato trocado, senha com letra parecida, link pela metade. Se o mesmo acesso abre no celular, na mesma rede, e falha só no computador, a lista está chegando. O ajuste é o player, a loja ou o Wi-Fi dessa máquina.

## Quando o computador abre e a TV não

Esse retrato é o mais útil das quatro horas. Se no computador, no cabo, a imagem vem, e na TV da sala não, o acesso em si está entregando. O próximo passo é a sala: Wi-Fi atrás do painel, loja da Smart TV ou uma caixa na HDMI.

Samsung, LG, Sony e Android TV estão em [Coffee Play na Smart TV](/instalacao/smart-tv). TV Box como MXQ, Mi Box, Fire Stick e Roku estão em [Android e TV Box](/instalacao/android-tv-box). O site não pede um aparelho novo para fazer o teste. Aparelho novo não cria mega.

Se os dois picotam, com uma tela só e a medição no computador acima dos 10 Mega, anote o sistema, se está no Wi-Fi ou no cabo, se havia outra tela e em qual canal a falha aparece. O WhatsApp do rodapé é (21) 98799-8271 e o e-mail é coffeeplayy@gmail.com, com atendimento 24 horas.

## Se o teste convencer

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto. O preço do computador não está no site. A máquina é sua. O Coffee Play cobra o período do acesso.

Comece pelo Windows, Mac ou Linux que já está em casa, com uma tela por vez, na rede que essa máquina recebe. As quatro horas dizem se essa combinação te serve, antes de um período mais longo.
`,
  },
  {
    kind: "article",
    slug: "epg-guia-de-programacao-iptv",
    publishedAt: "2026-11-17",
    path: "/blog/epg-guia-de-programacao-iptv",
    title: "EPG no IPTV: o guia de programação | Coffee Play",
    description:
      "O guia de programação (EPG) mostra o que passa agora. Veja como atualizar a grade no Smarters, TiviMate e XCIPTV se ela vier vazia ou fora de hora.",
    h1: "EPG no IPTV: o guia de programação",
    eyebrow: "Guia",
    intro:
      "A grade vazia não apaga o canal. Ela só deixa de dizer o nome do programa e o horário. No Coffee Play esse guia está nos benefícios, como Guia de Programação (EPG). Ele depende da lista e do aplicativo. Dá para ligar, atualizar e acertar o relógio sem trocar de plano.",
    related: [
      relatedBase.m3u,
      { href: "/blog/esporte-filmes-e-series", label: "Esporte, filmes e séries" },
      relatedBase.travando,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que a grade mostra

O guia de programação é a faixa do canal ao vivo: o nome do que está passando, a hora em que começa e, quando a lista traz, o que vem depois. EPG é só o nome curto dessa grade. No site ela aparece junto com canais em 4K, Full HD, HD e SD, filmes e séries on demand e canais adultos opcionais.

Quem procura um jogo confirma o canal pelo nome na grade. O texto sobre [esporte, filmes e séries](/blog/esporte-filmes-e-series) explica essa busca. Aqui o assunto é o guia: de onde ele vem e o que fazer quando o horário não bate.

A faixa descreve canal ao vivo. Filme e série on demand não ficam nela, e ela também não é um calendário do mês. O que costuma aparecer é o agora e um trecho à frente. Um programa de domingo pode não estar visível na quarta.

## De onde os horários vêm

Quem desenha a tabela é o player. Os nomes e as horas vêm da lista, quando ela inclui a grade. O site do Coffee Play não publica um endereço separado de EPG para colar. A mensagem do WhatsApp ou do e-mail continua sendo a fonte: um link, ou servidor, usuário e senha. O envio é imediato, no teste ou depois do pagamento.

A diferença dos formatos está em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). Com Xtream, o aplicativo pede o login e busca os canais e, se a lista trouxer, a grade. Com M3U, você cola um endereço só. A grade aparece se esse endereço carregar o guia junto. Não converta um no outro por conta própria. Campo trocado parece lista inválida, e lista que não abre também não mostra horário.

Alguns players têm um campo extra, chamado EPG, XMLTV ou fonte do guia. Se a mensagem não trouxer esse endereço, deixe em branco. Um link de fórum mistura a grade de outra lista com os seus canais.

## Onde ligar a grade

O Coffee Play não impõe aplicativo. IPTV Smarters Pro, TiviMate e XCIPTV são exemplos, na página de [apps](/apps). A imagem do canal não depende da grade. Se o vídeo toca e o nome não aparece, o canal chegou. Falta o guia.

Instale pela loja do aparelho. Arquivo solto ou APK não faz parte do atendimento. Se a loja da TV não tiver o player, veja [onde instalar](/instalacao) ou fale com o suporte. Os menus mudam de versão. O que se repete é o rótulo: EPG, guia, grade, atualizar, fuso ou ajuste de horas.

## IPTV Smarters Pro

No [IPTV Smarters Pro](/apps/iptv-smarters-pro), use o formato da mensagem, sem espaço nas pontas. A grade costuma ficar na área de canais ao vivo. Se vier em branco, procure nas configurações EPG, guia ou atualizar playlist.

Atualizar é pedir de novo a mesma lista, não trocar o servidor. Espere terminar. Se todos os horários estiverem deslocados na mesma medida, procure o ajuste de horas do EPG. Não crie uma segunda playlist só para o guia.

O plano padrão é de 1 tela. O app aberto no celular e na TV ao mesmo tempo não é falha de grade. É o limite das [dúvidas frequentes](/faq). Feche o outro aparelho antes de culpar a atualização.

## TiviMate

O [TiviMate](/apps/tivimate) é comum em Android TV, TV Box e Fire Stick. Smart TV Samsung, LG ou Sony sem Android pode não ter o app na loja. A lista segue válida em outro player, ou numa caixa em [Android e TV Box](/instalacao/android-tv-box) e no [Fire Stick](/instalacao/fire-stick). Não compre uma caixa só porque a grade de um app sumiu.

Algumas funções internas do TiviMate são pagas no próprio aplicativo. O Coffee Play não publica esse preço, e este texto não inventa. Dá para ver a grade sem tratar esse extra como parte do plano.

Escolha Xtream Codes ou M3U conforme a mensagem. Nas configurações, atualize o EPG da playlist que você adicionou. Se houver campo de fonte externa, não cole um endereço que a mensagem não trouxe. O desvio de horas, quando existe, fica no ajuste da grade. Se a loja do Fire Stick não mostrar o TiviMate, não use arquivo de fórum. Chame o suporte e diga o modelo.

## XCIPTV

O [XCIPTV](/apps/xciptv) aceita servidor, usuário e senha, ou um link de playlist. Se a grade não aparecer, os canais ainda podem estar lá. Procure EPG, guia ou horário nas configurações e atualize com os dados originais. Campo de endereço do guia, sem esse link na mensagem, fica vazio. URL de outra origem mostra o programa errado no canal certo. Se a loja não oferece o app, use outro player que já esteja instalado.

## Quando a grade vem vazia

Se nenhum canal tem nome, a opção pode estar desligada, a atualização pode não ter terminado, ou o formato colado não é o da mensagem. Confira Xtream e M3U, atualize uma vez e olhe de novo.

Se uns canais têm grade e outros não, a lista pode não trazer horário para todos. O site não promete guia em cada canal e não diz quantos têm nome. Anote um que preenche e um que fica em branco.

Se a lista inteira não abre, o problema é anterior à grade. Releia usuário, senha e link. Canal que toca com a faixa em branco não pede plano novo. Imagem que congela é rede ou segunda tela, no guia de [IPTV travando](/blog/iptv-travando). Atualizar o EPG não aumenta a internet. O mínimo publicado continua 10 Mega, perto do aparelho.

## Quando o nome não é o programa

O guia diz uma coisa e a tela mostra outra. Pode ser dado velho, ou canal casado com a linha errada. Atualize e compare o mesmo canal. Se vários continuarem errados, diga ao suporte o nome da grade e o que passou. Não complete com um EPG de desconhecido. Se a grade inteira estiver deslocada, o próximo passo é o relógio.

## Quando o horário não bate

Se toda a grade está adiantada ou atrasada na mesma quantidade de horas, o suspeito é o relógio. O agora corta o programa no meio, ou o que já acabou ainda aparece como atual. Confira data, hora e fuso do aparelho. Relógio manual, atrasado desde uma viagem, empurra tudo.

Acerte o aparelho primeiro, com hora automática se existir. Só depois mexa no ajuste de horas do EPG. Corrigir nos dois lugares soma o erro: uma hora na TV mais uma hora no app viram duas. Se você já tinha mexido no ajuste, volte para zero, acerte o aparelho e veja se o agora coincide com o programa que está no ar.

Desvio igual em todos os canais pede esse ajuste. Um canal fora, com o resto certo, não se resolve com fuso.

A cópia antiga aparece quando a grade parece de ontem, com o relógio certo. Atualize o guia ou a playlist e espere terminar. Se a cópia sobrar, limpar o cache do player carrega a grade de novo. Guarde a mensagem original antes: alguns players esquecem usuário e senha quando os dados do app são apagados. Isso não conserta imagem picotada.

## O que dizer ao suporte

O atendimento é 24 horas, de segunda a segunda. O WhatsApp do rodapé é (21) 98799-8271 e o e-mail é coffeeplayy@gmail.com. Diga o aplicativo, o aparelho, se a grade está vazia ou fora de hora, de quantas horas é o desvio, se o canal toca e se você já atualizou. Não mande a senha em grupo.

O [teste grátis de 4 horas](/teste-gratis) serve para ver isso na sua TV, antes de um período longo. Peça no WhatsApp. Os dados chegam na hora. Confira se a grade aparece, se o horário bate e se o canal ao vivo toca com o nome certo.

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão ou boleto. Não há, no site, um adicional só para liberar o guia.
`,
  },
  {
    kind: "article",
    slug: "iptv-no-celular",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-25",
    path: "/blog/iptv-no-celular",
    title: "IPTV no celular: Android, iPhone e iPad | Coffee Play",
    description:
      "Android, iPhone e iPad estão na lista do Coffee Play. Confira os 10 Mega, a tela única, o Wi-Fi e o teste grátis de 4 horas direto no seu celular.",
    h1: "IPTV no celular: Android, iPhone e iPad",
    eyebrow: "Guia",
    intro:
      "O celular é o aparelho que quase todo mundo já tem na mão. O Coffee Play lista Android e iOS (iPhone e iPad) entre os compatíveis, e o acesso chega no próprio WhatsApp. Vale usar o celular tanto para assistir quanto para ver se a lista abre antes de mexer na TV.",
    related: [
      { href: "/instalacao/celular", label: "Coffee Play no celular" },
      { href: "/blog/iptv-no-chromecast", label: "Transmitir para a TV" },
      relatedBase.travando,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o site publica sobre o celular

A página [Coffee Play no celular](/instalacao/celular) diz que dá para assistir em Android e em iOS (iPhone e iPad), e que, com Chromecast, a imagem pode ser transmitida do celular para a TV. A condição é a de todos os aparelhos: uma conexão de no mínimo 10 Mega. Entre os benefícios do plano está assistir no celular ou na TV, e o suporte atende de segunda a segunda, 24 horas.

O site não publica modelo mínimo de celular, versão de sistema, memória nem espaço livre. Também não separa plano por Android ou iPhone. O catálogo é o mesmo em qualquer aparelho: mais de 90.000 conteúdos, canais em 4K, Full HD, HD e SD, filmes e séries on demand, guia de programação (EPG) e canais adultos opcionais. O mapa dos outros aparelhos está em [onde instalar](/instalacao).

## Como o acesso chega

Pedido o teste ou confirmado o pagamento, o envio é imediato e automático, no WhatsApp ou no e-mail. A mensagem pode trazer um link de lista ou servidor, usuário e senha. Os dois formatos estão explicados em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). No celular, o WhatsApp tem uma vantagem: a mensagem está no mesmo aparelho em que você vai colar os dados, sem digitar de novo.

Copie sem espaço nas pontas. Se um link longo foi cortado pela quebra de linha, peça o reenvio ao suporte em vez de completar no chute. Não invente um servidor que a mensagem não trouxe, e não use dados de tutorial de terceiros: eles não abrem o Coffee Play.

## Escolha o player pela loja do aparelho

O Coffee Play não impõe aplicativo e não publica um app oficial da marca. A página de [apps](/apps) mostra como o [IPTV Smarters Pro](/apps/iptv-smarters-pro) e o [XCIPTV](/apps/xciptv) pedem o acesso, e os dois guias falam de celular Android. O [TiviMate](/apps/tivimate) é pensado para Android TV e TV Box, não para o celular.

Instale sempre pela loja do próprio celular, quando o player estiver lá. Arquivo solto ou página de download desconhecida não faz parte do atendimento publicado, e este texto não indica nenhum. No iPhone e no iPad, o site não cita um player específico: se a loja não mostrar um que aceite M3U ou Xtream, chame o suporte no WhatsApp e diga o modelo antes de seguir um passo a passo de fora.

O que não muda de um player para outro é o casamento dos campos. Se a mensagem trouxe servidor, usuário e senha, use o modo Xtream. Se trouxe um link, use M3U ou playlist por URL. Misturar os dois é o erro que mais parece “senha inválida”.

## Wi-Fi, dados móveis e os 10 Mega

Dez mega é o piso informado pelo site, não uma garantia de 4K com a casa cheia. Meça no próprio celular, no cômodo em que você vai assistir, e não só ao lado do roteador. O número bom na cozinha e ruim no quarto explica muita imagem picotada. A conta entre HD e 4K está em [qual internet para 4K](/blog/internet-para-iptv-4k).

O Coffee Play não publica regra específica sobre dados móveis. A exigência de 10 Mega vale para a conexão, seja qual for. Se você pretende assistir fora do Wi-Fi, o limite do seu plano de dados é com a sua operadora, e este guia não inventa uma franquia nem um consumo por hora. Faça o teste de quatro horas na rede que você realmente vai usar. O guia [IPTV no 4G e no 5G](/blog/iptv-funciona-no-4g-e-5g) mostra como medir o sinal e estimar o gasto.

Canais em SD e HD pedem menos do que um canal em 4K, e o site não diz que todo canal existe nas quatro faixas. Se o 4K corta e o HD segura, o celular está no limite da faixa mais pesada. Assistir tudo em 4K não é obrigatório.

## Uma tela por vez

Os planos padrão são para 1 tela. O mesmo login aberto no celular e na TV ao mesmo tempo são duas reproduções, e uma delas tende a cair. A culpa parece ser do aplicativo, mas é o limite descrito nas [dúvidas frequentes](/faq). Feche o player nos outros aparelhos, espere um minuto e deixe só o celular.

Para mais telas simultâneas, o site fala em preços especiais para pontos adicionais, sem publicar o valor. Pergunte no WhatsApp antes de assumir qualquer número.

## Celular como controle remoto da TV

Quando a TV tem Chromecast, o celular manda a imagem para ela. O fluxo está no guia de [IPTV no Chromecast](/blog/iptv-no-chromecast). Nesse caso a rede da casa passa a ser a rede do celular e a do Chromecast ao mesmo tempo, e as duas precisam estar no mesmo Wi-Fi. Se a imagem pula só na TV, confira o sinal perto dela, não o plano.

Também vale lembrar que o celular continua sendo uma tela. Transmitir e deixar o aplicativo aberto em outro aparelho com o mesmo login volta ao limite de uma tela.

## Bateria, aquecimento e notificações

Vídeo ao vivo por muito tempo esquenta o aparelho e gasta bateria. O site não publica nada sobre isso, então vale só o bom senso: carregador por perto em jogo longo, e capa fina se o aparelho esquenta demais. Se o canal cortar de repente, pode ser uma chamada, um aviso de bateria ou o próprio sistema fechando o aplicativo em segundo plano. Antes de culpar a lista, tente de novo com o modo avião desligado e sem outros aplicativos pesados abertos.

## As quatro horas no celular que você usa

O [teste grátis de 4 horas](/teste-gratis) mostra o celular na sua rede, no horário em que você assiste. Peça no WhatsApp. Os dados chegam na hora.

- Fique na rede em que pretende assistir, e não só no Wi-Fi mais forte da casa.
- Abra um canal ao vivo por cerca de dez minutos, com download e videochamada pausados.
- Abra um filme ou uma série on demand, que estão nos benefícios publicados.
- Veja se a grade de programação aparece. Se não aparecer, o canal ainda pode tocar.
- Confira se outro aparelho ficou com o mesmo login.

Se a lista não abre, releia a mensagem: formato trocado, senha com letra parecida, link pela metade. Se o mesmo acesso abre em outro aparelho e falha só no celular, a lista está chegando. O ajuste é o player, a loja ou o sinal dali. Se a imagem congela em todo canal, siga o guia de [IPTV travando](/blog/iptv-travando).

## Se o teste convencer

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto. O site não publica preço à parte para o celular: o Coffee Play cobra o período do acesso.

Se precisar de ajuda, o WhatsApp do rodapé é (21) 98799-8271 e o e-mail é coffeeplayy@gmail.com, com atendimento 24 horas. Diga o modelo do celular, se é Android ou iPhone, qual player está usando, se o canal toca e se você já tentou em outra rede. Não mande a senha em grupo.

Comece pelo celular que já está no seu bolso, com uma tela por vez, na rede que você vai usar. As quatro horas dizem se essa combinação serve, antes de um período mais longo.
`,
  },
  {
    kind: "article",
    slug: "iptv-na-tv-box",
    publishedAt: "2026-11-24",
    path: "/blog/iptv-na-tv-box",
    title: "IPTV na TV Box: MXQ, Mi Box, Android TV e Roku | Coffee Play",
    description:
      "MXQ, Mi Box, Fire Stick e Roku são TV Boxes compatíveis com o Coffee Play. Veja o que checar na caixa, os 10 Mega, a tela única e o teste grátis de 4 horas.",
    h1: "IPTV na TV Box: MXQ, Mi Box, Android TV e Roku",
    eyebrow: "Guia",
    intro:
      "A TV Box é o caminho de quem tem uma TV comum, sem as lojas de aplicativos de uma Smart TV, ou de quem quer um aparelho só para o IPTV. No site do Coffee Play ela aparece com MXQ, Mi Box, Fire Stick e Roku, além do Android TV. Antes de comprar ou configurar uma caixa, vale saber o que o site afirma e o que ele deixa em aberto.",
    related: [
      { href: "/instalacao/android-tv-box", label: "Coffee Play no Android TV e TV Box" },
      { href: "/blog/iptv-no-fire-stick", label: "IPTV no Fire Stick" },
      relatedBase.aparelho,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o site publica sobre a TV Box

A página [Coffee Play no Android TV e TV Box](/instalacao/android-tv-box) coloca na lista de compatíveis o Android TV, o MXQ, o Mi Box, o Fire Stick e o Roku. A exigência é a mesma dos outros aparelhos: uma conexão de no mínimo 10 Mega. O acesso chega no WhatsApp ou no e-mail, de forma imediata e automática, depois do teste ou do pagamento.

O site não publica modelo mínimo de caixa, versão de sistema, memória, espaço livre nem se a saída é 4K. Também não diz que uma caixa roda melhor do que outra. Quem promete esse tipo de ranking como se fosse regra do Coffee Play está inventando. O que existe é uma lista de nomes compatíveis e o suporte de segunda a segunda, 24 horas, para quando a caixa que você tem não aparece ali.

## Quando a TV Box faz sentido

Há três situações comuns. A primeira é a TV que não é inteligente: ligar uma caixa na entrada HDMI dá a ela uma tela de aplicativos. A segunda é a Smart TV cuja loja não tem o player que você queria, caso em que a caixa resolve sem trocar o televisor. A terceira é a TV mais antiga, em que o aplicativo que você quer simplesmente não existe.

Se a sua Smart TV já abre a lista com folga, não precisa comprar uma caixa. O [teste grátis de 4 horas](/teste-gratis) na TV que você tem responde isso antes de gastar com hardware. A comparação entre os aparelhos está em [melhor aparelho para IPTV](/blog/melhor-aparelho-para-iptv), e o caminho da própria Smart TV está em [IPTV na Smart TV](/blog/iptv-na-smart-tv).

## O acesso e o player

O Coffee Play não impõe aplicativo e não publica um player oficial da marca. A mensagem do WhatsApp ou do e-mail traz um link de lista, ou então servidor, usuário e senha. Os dois formatos estão explicados em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes). O aplicativo só organiza a tela, e os campos vêm da mensagem.

O [TiviMate](/apps/tivimate) é descrito no site como um player pensado para Android TV, Google TV e TV Box. O [IPTV Smarters Pro](/apps/iptv-smarters-pro) e o [XCIPTV](/apps/xciptv) também são usados em caixa, e os guias deles mostram os campos que cada tela pede. Nenhum dos três é app da marca, e algumas funções internas do TiviMate são pagas dentro do próprio aplicativo, sem relação com o plano do Coffee Play.

Instale sempre pela loja da própria caixa, quando o player estiver lá. Arquivo solto ou APK de site desconhecido não faz parte do atendimento publicado, e este guia não indica nenhum. Se a loja não mostrar o player que você tinha em mente, chame o WhatsApp e diga o modelo da caixa antes de seguir um passo a passo achado fora do site.

## Roku e o que o site não diz

O Roku está na lista de TV Boxes compatíveis, mas o site não traz um passo a passo próprio nem cita um player específico para ele. O mesmo vale para caixas de marca desconhecida que vendem com o nome genérico de MXQ. O site não diz qual player abre em cada uma, e este guia também não vai chutar.

O caminho seguro é o mesmo nos dois casos: pedir o teste, abrir a loja da caixa, ver quais players aparecem e conferir se algum aceita M3U ou Xtream. Se nenhum aparecer, o suporte diz o que fazer naquele modelo. Instalar pacotes de fora da loja não faz parte do atendimento publicado. Os [cuidados ao assinar](/blog/iptv-e-seguro) valem para o aparelho também.

## Os 10 Mega na sala

Dez mega é o piso informado, não uma garantia de 4K com a casa cheia. Meça ao lado da TV, e não ao lado do roteador. Muita caixa fica dentro de um rack fechado ou atrás do painel, e ali o Wi-Fi chega fraco mesmo com um plano largo no contrato. Tirar a caixa do canto morto, aproximar o roteador ou usar o cabo de rede, quando a caixa tem porta, costuma pesar mais do que trocar de player.

O catálogo é o mesmo em qualquer caixa: mais de 90.000 conteúdos, canais em 4K, Full HD, HD e SD, filmes e séries on demand, guia de programação (EPG) e canais adultos opcionais. Canais em SD e HD pedem menos da rede do que um canal em 4K. Se o 4K corta e o HD segura, a rede está no limite da faixa mais pesada. A conta está em [qual internet para 4K](/blog/internet-para-iptv-4k), e o passo seguinte, se a imagem congela em todo canal, está em [IPTV travando](/blog/iptv-travando).

## Uma tela por vez

Os planos padrão são para 1 tela. A caixa da sala e o celular no sofá, com o mesmo login, são duas reproduções, e uma delas tende a cair. Parece defeito da caixa, mas é o limite descrito nas [dúvidas frequentes](/faq). Feche o aplicativo nos outros aparelhos, espere um minuto e deixe só a TV.

Para a sala e o quarto funcionarem juntos, o site fala em preços especiais para pontos adicionais, sem publicar o valor. Pergunte no WhatsApp antes de assumir que um acesso cobre as duas caixas.

## As quatro horas na caixa

Peça o teste no WhatsApp. Os dados chegam na hora. Use a caixa na TV de verdade, no horário em que a família assiste.

- Confira se a TV está na entrada HDMI certa e se o controle da caixa responde.
- Abra um canal ao vivo por cerca de dez minutos, com a casa quieta.
- Abra um filme ou uma série on demand, que estão nos benefícios publicados.
- Veja se a grade de programação aparece. Se não aparecer, o canal ainda pode tocar.
- Confira se outro aparelho ficou com o mesmo login.

Se a lista não abre, releia a mensagem: formato trocado, senha com letra parecida, link pela metade. Se o mesmo acesso abre no celular e falha só na caixa, a lista está chegando. O ajuste é o player, a loja ou o sinal naquele ponto da sala.

## Se o teste convencer

Os períodos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00. Sem multa, sem fidelidade, com renovação manual. A tabela está em [planos](/planos). O pagamento informado é PIX, cartão de crédito ou boleto. O site não publica preço à parte para a TV Box: o Coffee Play cobra o período do acesso.

Se precisar de ajuda, o WhatsApp do rodapé é (21) 98799-8271, com atendimento 24 horas. Diga a marca e o modelo da caixa, qual player está usando, se o canal toca e se você já tentou em outra rede. Não mande a senha em grupo.
`,
  },
  {
    kind: "article",
    slug: "iptv-smarters-tivimate-ou-xciptv",
    publishedAt: "2026-11-27",
    path: "/blog/iptv-smarters-tivimate-ou-xciptv",
    title: "IPTV Smarters, TiviMate ou XCIPTV: qual usar | Coffee Play",
    description:
      "IPTV Smarters, TiviMate ou XCIPTV? Compare em que aparelho cada um aparece, como entra o acesso em M3U ou Xtream e o que testar nas 4 horas grátis.",
    h1: "IPTV Smarters, TiviMate ou XCIPTV: qual usar",
    eyebrow: "Comparativo",
    intro:
      "Os três nomes aparecem lado a lado na página de aplicativos do Coffee Play. Nenhum deles é o app oficial do Coffee Play, e o site não obriga ninguém a usar um deles. A escolha depende primeiro do aparelho que você tem, depois do que está na loja dele e, por último, de qual tela a sua casa entende melhor.",
    related: [
      relatedBase.apps,
      relatedBase.m3u,
      relatedBase.aparelho,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## Resposta curta

Em celular Android, comece olhando o [IPTV Smarters Pro](/apps/iptv-smarters-pro) ou o [XCIPTV](/apps/xciptv). Em Android TV, Google TV ou TV Box, o [TiviMate](/apps/tivimate) entra na comparação, ao lado dos outros dois. Se a loja do aparelho mostra só um deles, a decisão está praticamente tomada: teste esse antes de procurar outro.

Isso não é um ranking. O Coffee Play não publica nota, medição de velocidade nem um vencedor entre os três. O player organiza a tela. O catálogo e o acesso vêm da mensagem que você recebe no WhatsApp ou no e-mail, e trocar de aplicativo não muda o plano.

## IPTV Smarters Pro

O guia do site descreve o Smarters como um player usado em celular Android, TV Box e alguns outros aparelhos. Ele aparece na página de [apps](/apps) porque a tela pede exatamente os dois formatos mais comuns de lista: login Xtream ou endereço M3U.

Com servidor, usuário e senha, abra a opção de login, Xtream Codes ou API. O nome da playlist é livre, só para você reconhecer depois. Com um link único, procure adicionar playlist, lista ou URL M3U e cole o endereço inteiro. Quando a lista traz a grade, o guia de programação costuma ficar na área de canais ao vivo.

Faz sentido começar por ele quando a casa alterna entre celular Android e caixa, e a mesma pessoa quer reconhecer os campos nos dois aparelhos. O plano padrão continua sendo de 1 tela, então os dois não tocam juntos com o mesmo login.

## TiviMate

O TiviMate é pensado para Android TV, Google TV e TV Box, e muita gente também o usa no Fire Stick. Ao adicionar a playlist, escolha Xtream Codes se a mensagem trouxer os três dados, ou M3U se trouxer um link. O guia de programação depende da lista e da opção ligada no próprio player.

Há dois limites para saber antes. Smart TV Samsung, LG ou Sony sem Android pode não ter o TiviMate na loja. E algumas funções internas dele são pagas dentro do aplicativo. O Coffee Play não publica esse valor, que não faz parte do plano. Dá para adicionar a lista e assistir sem tratar o extra como obrigatório.

Ele entra na lista de candidatos quando o aparelho principal é a TV da sala, usada com controle remoto. Se a sua televisão já reproduz bem com outro player, não compre uma caixa só por causa deste.

## XCIPTV

O XCIPTV é mais um player de lista, comum em TV Box e celular Android. Aceita o trio de URL do servidor, usuário e senha, ou um link único de playlist. Use o modo que a mensagem indicar. Colar o link M3U no campo de senha não funciona, e o erro parece acesso vencido.

A recomendação do site é usar o XCIPTV só se ele já estiver na loja do seu aparelho. O Coffee Play não distribui o arquivo de instalação. Se a grade de programação não aparecer, procure EPG, guia ou horário nas configurações. Os canais podem estar funcionando mesmo sem ela.

## Escolha pelo aparelho

- Celular Android: Smarters ou XCIPTV. Veja também [IPTV no celular](/blog/iptv-no-celular).
- Android TV, Google TV e TV Box: TiviMate, Smarters ou XCIPTV, conforme a loja da caixa. O caminho está em [IPTV na TV Box](/blog/iptv-na-tv-box).
- Fire Stick: confira o que a loja oferece. Os detalhes estão em [IPTV no Fire Stick](/blog/iptv-no-fire-stick).
- Smart TV sem Android: o TiviMate pode não existir ali. Use um player da própria loja que aceite o seu formato, como explica [IPTV na Smart TV](/blog/iptv-na-smart-tv).
- iPhone, iPad e computador: os guias dos três apps no site não trazem instruções para eles. Peça orientação no WhatsApp antes de instalar qualquer coisa.

A lista de aparelhos compatíveis com o serviço está em [instalação por aparelho](/instalacao). Compatibilidade do Coffee Play com um aparelho não significa que os três players existam na loja dele.

## O acesso entra do mesmo jeito

A troca de aplicativo não pede um acesso novo por si só. O que muda é o nome dos botões. Um link longo vai na opção de playlist ou M3U. Servidor, usuário e senha vão na opção Xtream ou login. Copie direto da mensagem, sem espaço nas pontas e sem completar um link cortado. A diferença entre os dois formatos está em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes).

Instale sempre pela loja do próprio aparelho. Arquivo solto ou APK de site desconhecido não faz parte do atendimento publicado, e este guia não indica nenhum. Servidor genérico ou login de demonstração achado em tutorial também não abre o Coffee Play. Os [cuidados ao assinar](/blog/iptv-e-seguro) explicam por que desconfiar.

## Como comparar nas 4 horas

O [teste grátis de 4 horas](/teste-gratis) é tempo suficiente para experimentar mais de um player, desde que um de cada vez. Faça o mesmo roteiro nos dois para a comparação ser justa:

- Adicione o acesso e veja se a lista carrega sem erro.
- Abra o mesmo canal ao vivo por alguns minutos, no mesmo cômodo.
- Abra um filme ou uma série on demand.
- Procure o guia de programação e confira o horário.
- Passe o controle para quem mais usa a TV e veja se a pessoa encontra um canal sozinha.
- Feche o primeiro player antes de abrir o segundo.

Se a imagem trava nos dois, no mesmo canal e horário, desconfie da rede antes do aplicativo. O mínimo publicado é de 10 Mega, medido perto do aparelho. O passo a passo está em [IPTV travando](/blog/iptv-travando). Se só um dos players falha, revise o formato escolhido e os campos dele.

## Depois da escolha

Os planos publicados são mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00, sem multa, sem fidelidade e com renovação manual. A tabela está em [planos](/planos), e o pagamento pode ser feito por PIX, cartão de crédito ou boleto. Telas adicionais têm preços especiais, não publicados no site.

O suporte atende no WhatsApp (21) 98799-8271, 24 horas. Diga o modelo do aparelho, qual dos três players está usando, o formato que recebeu e em que passo parou. Não envie a senha em grupo nem em print.
`,
  },
  {
    kind: "article",
    slug: "iptv-nao-abre",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-29",
    path: "/blog/iptv-nao-abre",
    title: "IPTV não abre: lista, login e tela preta | Coffee Play",
    description:
      "IPTV não abre? Veja o que conferir quando a lista não carrega, o login dá erro ou a tela fica preta, antes de chamar o suporte 24 horas no WhatsApp.",
    h1: "IPTV não abre: lista, login e tela preta",
    eyebrow: "Guia",
    intro:
      "Você abre o aplicativo para assistir e nada acontece: a lista não termina de carregar, o login é recusado ou o canal fica preto. Quase sempre dá para descobrir de que lado está a falha com alguns testes simples, feitos na ordem certa, sem apagar tudo logo de início.",
    related: [relatedBase.m3u, relatedBase.travando, relatedBase.apps, relatedBase.faq],
    minWords: 800,
    maxWords: 1500,
    body: `
## Descubra em que passo parou

“Não abre” descreve problemas bem diferentes. Antes de mexer em qualquer coisa, veja em que ponto a tela para. Se o aplicativo nem inicia, o assunto é o aplicativo ou o aparelho. Se ele inicia e recusa o acesso, o assunto são os dados digitados ou a conexão. Se a lista aparece e o canal fica preto, o acesso já entrou e a falha está depois dele.

- O aplicativo fecha sozinho ou não passa da tela inicial.
- Aparece erro de login, usuário inválido ou falha ao entrar.
- A lista fica carregando e não termina, ou termina vazia.
- Os canais aparecem, mas a imagem não começa.
- Funcionava antes e deixou de abrir.

Anote a frase exata que aparece na tela. Cada player escreve o erro de um jeito, e a mesma mensagem pode ter mais de uma causa. Por isso vale conferir os itens abaixo em ordem, mudando uma coisa de cada vez.

## O aplicativo não abre

Quando o problema é antes da lista, feche o aplicativo por completo e abra de novo. Se continuar, desligue o aparelho da tomada ou reinicie o celular, espere um pouco e ligue outra vez. Veja também se há espaço livre, [limpe o cache do aplicativo](/blog/iptv-limpar-cache-e-memoria) e confira se a loja do próprio aparelho oferece uma atualização do aplicativo ou do sistema.

Se só um player falha, outro que esteja na loja do aparelho e aceite o mesmo formato serve de comparação. A página de [apps](/apps) mostra como alguns deles pedem o acesso, e o texto [Smarters, TiviMate ou XCIPTV](/blog/iptv-smarters-tivimate-ou-xciptv) ajuda a escolher. O Coffee Play não exige um aplicativo único. Antes de apagar e reinstalar, confirme que você ainda tem a mensagem com os dados, porque o player pode perder o que estava salvo.

## A lista não carrega

O acesso chega no WhatsApp ou no e-mail quando o teste é solicitado ou o pagamento é confirmado. Essa mensagem é a referência. Compare o que está no aplicativo com o que está nela, e não com a memória.

Se você recebeu um link único, ele entra na opção de playlist, lista ou URL M3U. Esses endereços costumam ser longos. Um pedaço que ficou de fora na hora de copiar, ou um espaço colado no fim, já basta para a lista falhar. Copie direto da mensagem, de preferência colando no próprio aparelho. Digitando com o controle remoto, revise com calma antes de salvar.

Se a lista começa a carregar e demora muito, espere terminar ao menos uma vez antes de cancelar. Fechar no meio e tentar de novo várias vezes não mostra onde está o problema. Se ela termina vazia, remova a entrada com erro e cadastre outra vez a partir da mensagem original.

## Erro de login com usuário e senha

Quando a mensagem traz servidor, usuário e senha, use a opção de login, Xtream Codes ou API. Os três campos são diferentes, e o nome da playlist é só um apelido para você. A explicação dos dois formatos está em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes).

- Confira maiúsculas e minúsculas, uma a uma.
- Olhe letras e números parecidos, como a letra O e o número zero, ou a letra l e o número 1.
- Apague espaços antes e depois de cada campo.
- Veja se o teclado não colocou a primeira letra em maiúscula sozinho.
- Copie o endereço do servidor inteiro, do jeito que veio.
- Não cole um link M3U dentro do campo de senha.

Não complete um endereço que a mensagem não trouxe e não use dados de tutorial de terceiros. Eles não abrem o Coffee Play. Se depois da revisão o erro continuar, peça ao suporte para conferir ou reenviar o acesso.

## A lista abre, mas a tela fica preta

Aqui o aplicativo já recebeu a lista. Teste mais de um canal e também um filme ou uma série on demand. Se um canal falha e os outros tocam, anote o nome dele e o horário. Se nada toca, siga para a conexão.

O mínimo publicado pelo Coffee Play é uma internet de 10 Mega. Meça perto do aparelho em que você assiste, não ao lado do roteador. Reinicie o roteador uma vez e, se a TV tiver entrada de rede, experimente o cabo. Outra rede, como o roteador do celular, também serve de comparação por alguns minutos, lembrando que isso gasta os dados móveis. Veja em [qual internet preciso para IPTV 4K](/blog/internet-para-iptv-4k) por que um canal em 4K pede mais folga que um em HD.

Quando a imagem começa e depois congela, o caso é outro, e o passo a passo está em [IPTV travando](/blog/iptv-travando). Quando só falta a grade de programação e os canais tocam, veja o guia de [EPG no IPTV](/blog/epg-guia-de-programacao-iptv).

## Parou depois de funcionar

Pense no que mudou: troca de aparelho, aplicativo reinstalado, roteador novo ou outra pessoa usando o acesso. Os planos padrão são para 1 tela. Se o mesmo login ficou aberto na TV e no celular, feche em um deles, espere um minuto e abra só no outro. Quem precisa de telas simultâneas deve consultar o preço de pontos adicionais, que não está publicado no site.

Confira também o período contratado. A renovação do Coffee Play é manual, então vale olhar a data do último pagamento. Se estiver na dúvida, pergunte ao suporte antes de apagar a lista. Os períodos e valores estão em [planos](/planos), e o pagamento pode ser feito por PIX, cartão de crédito ou boleto.

## Compare em outro aparelho

Esse é o teste que mais separa as causas, desde que o primeiro aparelho fique fechado. Abra o mesmo acesso em um segundo aparelho compatível, na mesma rede.

- Abriu no segundo: os dados funcionam, então revise o aplicativo e o sinal do primeiro.
- Não abriu em nenhum: revise os campos, depois a internet, e chame o suporte.
- Abriu em outra rede e não na sua: o caminho a investigar é o Wi-Fi, o roteador ou a operadora.

Os aparelhos compatíveis e o caminho de cada um estão em [instalação por aparelho](/instalacao). Quem ainda vai assinar pode fazer essa conferência dentro do [teste grátis de 4 horas](/teste-gratis), no aparelho e no cômodo em que pretende assistir.

## O que evitar

Não instale arquivo solto ou APK de site desconhecido para tentar resolver. Não entregue seu usuário a quem promete consertar em grupo ou rede social. Não publique foto da tela em que a senha ou o link completo apareçam, porque quem copia esses dados passa a disputar a sua única tela. Há mais orientações em [cuidados ao assinar](/blog/iptv-e-seguro).

## O que dizer ao suporte

O suporte atende no WhatsApp (21) 98799-8271, 24 horas. Uma mensagem completa encurta a conversa: modelo do aparelho, nome do aplicativo, formato recebido, frase do erro, se algum canal toca, se o acesso abre em outro aparelho e se funciona em outra rede. Outras respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "iptv-em-duas-tvs",
    publishedAt: "2026-12-04",
    path: "/blog/iptv-em-duas-tvs",
    title: "IPTV em duas TVs: como funcionam as telas | Coffee Play",
    description:
      "IPTV em duas TVs ou mais? Veja o que o plano de 1 tela do Coffee Play cobre, como evitar quedas e como perguntar sobre pontos adicionais no WhatsApp.",
    h1: "IPTV em duas TVs: como funcionam as telas",
    eyebrow: "Guia",
    intro:
      "Muita casa tem uma TV na sala, outra no quarto e um celular sempre à mão. A dúvida é se o mesmo acesso serve para todos ao mesmo tempo. A resposta curta depende do plano, e entender o que conta como uma tela evita comprar aparelho à toa e perder o jogo por uma queda sem explicação.",
    related: [relatedBase.faq, relatedBase.planos, relatedBase.aparelho, relatedBase.travando],
    minWords: 800,
    maxWords: 1500,
    body: `
## Resposta curta

Os planos padrão do Coffee Play são para 1 tela. Na prática, isso quer dizer uma reprodução de cada vez por acesso. Se a sala e o quarto precisam assistir ao mesmo tempo, o plano padrão não foi descrito para isso, e a resposta do site é consultar os preços especiais de pontos adicionais. Esse valor não está publicado, então a pergunta certa vai para o WhatsApp, antes de comprar um segundo aparelho.

Ter duas TVs na casa não é problema. O problema aparece quando as duas tocam juntas no mesmo acesso.

## O que conta como uma tela

Uma tela é qualquer aparelho reproduzindo imagem com o seu acesso naquele momento. Não importa se é uma Smart TV, um Fire Stick, uma TV Box, um computador, o celular ou um Chromecast recebendo a transmissão. O que pesa é o número de reproduções simultâneas.

Alguns exemplos do dia a dia:

- TV da sala ligada e celular aberto no bolso com o aplicativo ainda rodando.
- Filme na TV do quarto e jogo na sala, os dois no mesmo acesso.
- Tablet esquecido com o aplicativo aberto enquanto a família assiste na TV.
- Celular transmitindo para o Chromecast e a Smart TV aberta ao mesmo tempo.

Nos quatro casos há duas reproduções. Quando uma delas aparece como falha do canal, a causa muitas vezes é essa, e não o sinal.

## Sintomas de duas telas no mesmo acesso

O site descreve o efeito assim: quando duas pessoas abrem o mesmo login ao mesmo tempo, uma das duas tende a cair, voltar ou ficar em buffer. Dá para reconhecer o padrão:

- A imagem funcionava e parou assim que alguém abriu outro aparelho.
- O canal fecha e abre sozinho, sem que a internet tenha caído.
- A lista parece inválida de repente, num acesso que abria normalmente.
- O problema some quando só uma TV fica ligada.

Antes de trocar de aplicativo ou reiniciar o roteador, faça o teste simples: feche o aplicativo em todos os outros aparelhos, inclusive no celular, espere um minuto e abra só no que você quer usar. Se a imagem firmar, você achou a causa. Se continuar travando com uma tela só, o caminho é outro, e está em [IPTV travando](/blog/iptv-travando).

## Se a casa tem mais de uma TV, mas ninguém assiste junto

Muita casa tem duas ou três TVs e usa uma por vez: a família na sala à noite e uma pessoa no quarto de manhã, por exemplo. Nesse caso, o plano de 1 tela pode ser suficiente, desde que o outro aparelho esteja realmente fechado.

O cuidado é de rotina:

- Feche o aplicativo ao sair de um cômodo, em vez de só desligar a TV com o controle. Em alguns aparelhos, desligar não encerra o aplicativo.
- Combine com quem mora com você quem está usando o acesso no momento.
- Lembre do celular e do tablet, que costumam ser os que ficam abertos sem ninguém perceber.

Esse arranjo funciona melhor quando as duas TVs têm o mesmo aplicativo configurado, porque você só precisa seguir a mensagem com os dados para cadastrar o acesso nos dois. A diferença entre os formatos está em [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes).

## Se duas pessoas precisam assistir ao mesmo tempo

É o caso de sala e quarto juntos, de um jogo para a família e um filme para a criança, ou de um casal com horários diferentes. Aqui o plano de 1 tela não cobre a necessidade, e há um caminho publicado: o Coffee Play informa que existem preços especiais para pontos adicionais, e que quem precisa de telas simultâneas deve consultar.

O valor não aparece no site e este guia não vai chutar um número. O que dá para fazer é chegar ao WhatsApp com a pergunta pronta. No WhatsApp do suporte, (21) 98799-8271, que atende 24 horas, informe:

- quantas TVs ou aparelhos precisam tocar ao mesmo tempo;
- o modelo de cada um e se estão na mesma casa;
- qual período você pensa em contratar;
- se já fez o teste grátis e em qual aparelho.

Perguntar custa menos do que comprar duas caixas e deixá-las ligadas num acesso só, as duas caindo no meio do programa. O guia de [melhor aparelho para IPTV](/blog/melhor-aparelho-para-iptv) faz o mesmo alerta antes da compra.

## Compartilhar com outra casa não é o caso

Há uma diferença entre usar o acesso em duas TVs da sua casa, uma de cada vez, e repassar o login para outra residência. Usuário, senha ou link de lista são como a chave de casa. Repassar espalha a credencial, e as duas casas podem acabar disputando a mesma tela única. Os [cuidados ao assinar](/blog/iptv-e-seguro) explicam por que guardar esses dados só com quem mora com você.

Pela mesma razão, não publique foto da tela com a senha ou o link completo em grupo da família ou rede social.

## A internet também divide

Duas telas ligadas não disputam só o acesso. Elas também dividem a internet da casa. O mínimo publicado pelo Coffee Play é de 10 Mega, medido perto do aparelho. Se alguém está em videochamada, baixando uma atualização de jogo ou com câmeras ligadas, a margem diminui, e a imagem pode picotar mesmo com uma tela só.

Por isso, se você contratar pontos adicionais, vale olhar a rede antes. Um canal em 4K pede mais folga que um em HD, como explica [qual internet preciso para IPTV 4K](/blog/internet-para-iptv-4k). Não é obrigatório assistir tudo em 4K: baixar a qualidade em uma das TVs alivia a rede sem trocar nada no acesso.

## Chromecast e o celular como controle

O celular costuma ser o aparelho que atrapalha sem querer. Quando você transmite para o Chromecast, a reprodução é uma só: o celular leva a imagem e a TV só exibe. Mas se a Smart TV tiver o mesmo aplicativo aberto e logado, são duas. O passo a passo da transmissão está em [IPTV no Chromecast](/blog/iptv-no-chromecast).

Use o celular só para escolher o canal, e confira se nenhum outro aparelho ficou com o aplicativo aberto em segundo plano.

## Como conferir no teste grátis

Quem ainda vai assinar pode usar o [teste grátis de 4 horas](/teste-gratis) para ver como a casa se comporta. Escolha o aparelho em que você mais assiste, abra um canal ao vivo por alguns minutos e depois anote o que acontece quando um segundo aparelho abre o mesmo acesso. Se o segundo derruba o primeiro, você já sabe que a sua rotina precisa de ponto adicional, e pode perguntar o valor antes de fechar um período.

Os períodos e valores publicados estão em [planos](/planos): mensal R$ 24,90, trimestral R$ 69,90, semestral R$ 130,00 e anual R$ 250,00, sem multa, sem fidelidade e com renovação manual. O pagamento pode ser feito por PIX, cartão de crédito ou boleto. Os aparelhos compatíveis e o caminho de cada um estão em [instalação por aparelho](/instalacao).

## Resumo para decidir

- Uma TV por vez, com os outros aparelhos fechados: o plano de 1 tela costuma bastar.
- Duas ou mais ao mesmo tempo: pergunte no WhatsApp sobre pontos adicionais, que têm preço especial não publicado.
- Imagem caindo quando outro aparelho abre: feche os demais e espere um minuto antes de culpar o aplicativo.
- Outra residência: não repasse o login.

Mais respostas curtas, inclusive a pergunta sobre mais de uma tela, estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "iptv-atraso-no-jogo-ao-vivo",
    publishedAt: "2026-12-08",
    path: "/blog/iptv-atraso-no-jogo-ao-vivo",
    title: "IPTV com atraso no jogo ao vivo: o que fazer | Coffee Play",
    description:
      "O gol chega depois do grito do vizinho? Entenda o atraso do jogo ao vivo no IPTV, o que dá para reduzir no aparelho e na rede e como testar em casa.",
    h1: "Atraso no jogo ao vivo no IPTV: o que fazer",
    eyebrow: "Guia",
    intro:
      "O vizinho grita gol e na sua tela a bola ainda está no meio do campo. A imagem não trava, não há erro, ela só chega depois. Esse atraso, também chamado de delay, tem uma parte que nasce no caminho da transmissão e outra que se acumula dentro da sua casa. Só a segunda está ao seu alcance.",
    related: [
      { href: "/blog/esporte-filmes-e-series", label: "Como achar esporte na lista" },
      relatedBase.travando,
      relatedBase.internet,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## Atraso não é a mesma coisa que travamento

Os dois estragam o jogo, mas pedem cuidados diferentes. No travamento, a imagem congela, o som corta ou o canal volta do começo. No atraso, tudo roda liso, só que alguns instantes depois do que está acontecendo no estádio. Você percebe quando compara com outra fonte: o rádio, o aviso de um aplicativo de placar, uma mensagem no grupo ou o barulho da rua.

Se a sua imagem para e volta, comece pelo guia de [IPTV travando](/blog/iptv-travando). Se ela está estável e apenas chega tarde, siga por aqui. Misturar os dois leva a mudanças que resolvem um e pioram o outro.

## De onde vem o atraso

Nenhuma transmissão ao vivo é instantânea. Antes de aparecer na sua TV, a imagem é captada, preparada, enviada, distribuída e montada pelo aplicativo. Cada etapa guarda um pedaço do vídeo por um momento. Pela internet, o player ainda costuma juntar uma pequena reserva antes de exibir, para que uma oscilação da rede não vire tela parada. Essa reserva é o chamado buffer.

Por isso é normal que fontes diferentes não batam. O rádio, a TV aberta, a TV por assinatura e o IPTV podem mostrar o mesmo lance em momentos diferentes. O Coffee Play não publica um tempo de atraso e este guia não vai inventar um número. Também não existe ajuste caseiro que faça uma transmissão pela internet virar tempo real.

O que dá para fazer é evitar que a sua casa some atraso em cima do que já vem do caminho.

## Volte para o ponto ao vivo

Este é o teste mais simples e muitas vezes o mais esquecido. Se você pausou o jogo, se a TV ficou ligada por horas no mesmo canal ou se a imagem engasgou várias vezes, a reprodução pode ter ficado para trás. Em muitos players, o vídeo retoma de onde parou, e não do momento atual.

Saia do canal e entre de novo. Se preferir, troque para outro e volte. Compare com a mesma fonte de antes. Quando a diferença diminui, o atraso era acumulado, e vale repetir esse passo poucos minutos antes de a partida começar e no intervalo.

- Abra o canal perto da hora do jogo, em vez de deixá-lo ligado desde cedo.
- Evite pausar o ao vivo se o placar em tempo próximo importa para você.
- Depois de um engasgo longo, feche o canal e abra outra vez.

## Compare canais e qualidades

A mesma lista pode trazer mais de uma versão de um canal, como SD, HD, Full HD ou 4K, e o atraso nem sempre é igual entre elas. Abra uma, anote o relógio do placar, mude para a outra e compare. Não há regra que diga qual vem na frente. Só a medição na sua lista responde.

Uma qualidade mais leve também exige menos da rede, o que reduz engasgos, e engasgo é uma das formas de o atraso crescer. O mínimo publicado pelo Coffee Play é de 10 Mega, e um canal em 4K pede mais folga, como explica [qual internet preciso para IPTV 4K](/blog/internet-para-iptv-4k). Se a lista da sua casa não traz versões diferentes, fique com a que abre estável. O caminho para encontrar o canal está em [como achar esporte, filmes e séries](/blog/esporte-filmes-e-series).

## Buffer e formato no aplicativo

Alguns players deixam escolher o tamanho do buffer. Um buffer maior guarda mais vídeo antes de exibir: ajuda contra travadas e tende a aumentar o atraso. Um buffer menor aproxima a imagem do ao vivo, mas deixa menos margem quando a rede oscila.

Alguns também permitem escolher o formato da transmissão, geralmente com os nomes HLS e MPEG-TS. O HLS entrega o vídeo em pedaços e costuma ficar mais atrás. O MPEG-TS tende a ficar mais perto, mas o resultado depende do acesso, do aparelho e da rede.

Nem todo aplicativo tem essas opções, e o nome e o lugar delas mudam de um para outro. Mexa em uma coisa de cada vez e anote como estava antes, para poder desfazer. Se o canal deixar de abrir ou começar a travar, volte ao ajuste original. O Coffee Play não exige um player único. Os exemplos estão em [apps](/apps) e na comparação entre [Smarters, TiviMate e XCIPTV](/blog/iptv-smarters-tivimate-ou-xciptv).

## Rede e aparelho

Atraso que aumenta ao longo da partida costuma apontar para a casa. Wi-Fi fraco faz o player parar para recarregar, e cada parada pode empurrar a imagem para trás. Aproxime o roteador, use cabo de rede se o aparelho tiver entrada e pause downloads e atualizações durante o jogo.

No aparelho, feche os outros aplicativos e reinicie antes de uma partida importante se ele estiver lento. Quando você transmite do celular para a TV, há mais um passo no caminho. Vale comparar com um aplicativo instalado direto na TV, na TV Box ou no Fire Stick. O texto sobre [IPTV no Chromecast](/blog/iptv-no-chromecast) mostra como a transmissão funciona, e a página de [instalação](/instalacao) separa o caminho de cada aparelho.

## Como não estragar o lance antes da hora

Como parte do atraso não some, o jeito mais eficaz de proteger a surpresa é cuidar do que chega antes da imagem.

- Silencie os avisos de aplicativos de placar durante a partida.
- Silencie os grupos de conversa até o apito final.
- Não deixe o rádio ligado em outro cômodo.
- Em dia de clássico, feche a janela que dá para o bar da esquina.

Em casa com duas TVs, lembre que os planos padrão do Coffee Play são para 1 tela. Abrir o mesmo login na sala e no quarto para comparar o atraso pode derrubar uma das duas. Feche uma antes de abrir a outra. A explicação está em [IPTV em duas TVs](/blog/iptv-em-duas-tvs).

## Faça a medição no teste grátis

Quem ainda não assinou pode usar o [teste grátis de 4 horas](/teste-gratis) para medir isso antes de pagar. Peça o teste num dia e horário em que haja partida ao vivo, e use o aparelho e o cômodo de sempre.

- Escolha uma fonte de comparação e use a mesma do começo ao fim.
- Anote a diferença logo depois de abrir o canal.
- Confira de novo depois de meia hora, sem pausar.
- Teste outra qualidade do canal, se a lista tiver.

Assim você decide com base no que viu na sua casa. O site não promete campeonatos específicos nem transmissão sem atraso, então confira os canais que interessam durante o teste. Se continuar, os períodos e valores estão em [planos](/planos).

## Quando falar com o suporte

Fale com o suporte se a diferença for muito grande, se aparecer só em alguns canais ou se continuar depois de reabrir o canal e conferir a rede. O atendimento é no WhatsApp (21) 98799-8271, 24 horas. Informe o canal, o horário, o aparelho, o aplicativo, se está no Wi-Fi ou no cabo e com o que você comparou. Outras respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "iptv-sem-som-ou-audio-atrasado",
    publishedAt: "2026-12-11",
    path: "/blog/iptv-sem-som-ou-audio-atrasado",
    title: "IPTV sem som ou com áudio atrasado: como resolver | Coffee Play",
    description:
      "A imagem aparece, mas o som some ou chega fora de hora? Veja o que conferir na TV, no aplicativo e na rede para resolver o áudio do IPTV, passo a passo.",
    h1: "IPTV sem som ou com áudio atrasado: como resolver",
    eyebrow: "Guia",
    intro:
      "A imagem está ali, nítida, mas o som não vem. Ou vem, só que a boca se mexe de um jeito e a voz chega de outro. Esse tipo de defeito dá a impressão de que a lista quebrou, quando quase sempre ele nasce num ajuste simples da TV, do aplicativo ou da caixa de som. Este guia põe os testes em ordem, do mais rápido ao mais trabalhoso.",
    related: [
      relatedBase.travando,
      { href: "/blog/iptv-nao-abre", label: "IPTV não abre" },
      relatedBase.apps,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## Primeiro, descubra qual é o seu caso

Som e imagem não falham do mesmo jeito, e cada defeito aponta para um lugar diferente. Antes de mexer em qualquer coisa, observe o que acontece e anote.

- Sem som em todos os canais: costuma ser ajuste da TV, da caixa de som ou do aplicativo.
- Sem som em um canal só: o problema tende a estar naquele canal, e não na sua casa.
- Som cortando e voltando: lembra o travamento, e o caminho é o da rede.
- Som fora de sincronia: a voz chega antes ou depois da imagem.
- Som diferente em filmes e em jogos: pode ser o formato de áudio que o aparelho recebe.

Com esse retrato em mãos, o resto fica mais curto. Se a imagem também congela, vale ler antes o guia de [IPTV travando](/blog/iptv-travando), porque aí o defeito é de entrega e não de áudio.

## Testes de um minuto

Parece óbvio, e por isso mesmo muita gente pula. Faça estes passos antes de qualquer outro.

- Confira se a TV ou o aplicativo não está no mudo e se o volume do controle e o da própria TV estão acima de zero.
- Troque de canal e depois de aplicativo ou aparelho, se tiver outro por perto. Se outro canal tem som, o primeiro é que está com defeito.
- Feche o canal e abra de novo. Reiniciar o aplicativo resolve mais casos do que parece.
- Desligue o aparelho da tomada por alguns instantes e ligue outra vez, para zerar a memória dele.

Se o som voltou, ótimo. Se não, siga para a saída de áudio.

## A saída de áudio da TV ou da caixa

Muita TV deixa escolher por onde o som sai: alto-falante interno, saída óptica, HDMI ARC, fones, caixa de som ou barra de som. Se você ligou uma barra de som e depois desligou, a TV pode continuar mandando o áudio para uma saída que já não existe. O resultado é imagem perfeita e silêncio total.

Entre no menu de som da TV e confira qual saída está marcada. Volte para o alto-falante da TV para testar. Se o som aparecer, o problema é a conexão com a barra ou com o receptor, e o cabo HDMI ou óptico pode estar mal encaixado. Depois de resolver, escolha de novo a saída certa.

No caso de uma TV Box ou de um Fire Stick, o menu de som fica no próprio aparelho, e não só na TV. Os dois podem estar com opções diferentes. Os caminhos de cada aparelho estão em [instalação](/instalacao).

## O formato de áudio

Alguns canais e filmes trazem som em formatos mais avançados, como o surround. Se a sua TV ou a sua barra de som não aceita esse formato, o resultado pode ser silêncio, chiado ou volume muito baixo, mesmo com tudo ligado.

O teste é mudar o formato de saída no menu de som, trocando a opção automática por PCM ou estéreo, quando houver. O nome das opções muda de um aparelho para outro, e o Coffee Play não publica um padrão de áudio por canal, então o que vale é o teste na sua TV. Mude uma opção de cada vez e anote o ajuste original para poder desfazer.

## Faixa de áudio e idioma no aplicativo

Alguns players mostram mais de uma faixa de áudio por canal, como o idioma original ou o dublado. Se a faixa escolhida está vazia, o canal fica sem som mesmo estando tudo certo. Abra o menu de áudio ou de idioma do aplicativo durante a reprodução e troque de faixa.

Esse menu e o seu nome mudam conforme o aplicativo. Se você ainda não sabe qual usar, veja a comparação entre [Smarters, TiviMate e XCIPTV](/blog/iptv-smarters-tivimate-ou-xciptv) e a página de [apps](/apps). O Coffee Play não exige um player único, e o mesmo teste pode ser feito em dois deles para saber se o defeito é do aplicativo ou do canal.

## Quando o som chega fora de sincronia

A voz atrasada em relação à boca costuma aparecer em três situações.

- Aparelho sobrecarregado: com muitos aplicativos abertos, o processamento do vídeo e do som perde o compasso. Feche os outros aplicativos e reinicie.
- Barra de som ou receptor: o som passa por mais um aparelho e chega depois. Muitas TVs e barras têm um ajuste de atraso de áudio, também chamado de sincronia labial. Vá aos poucos, de pequeno em pequeno, e anote o valor de antes.
- Rede oscilando: quando o vídeo engasga, o som e a imagem podem se separar. Aproxime o roteador, use cabo se o aparelho tiver entrada e pause downloads. A explicação do mínimo de [10 Mega](/blog/internet-para-iptv-4k) e da folga necessária para o 4K está no guia de internet.

Teste sem a barra de som, usando só o alto-falante da TV. Se a sincronia voltar, o ajuste é na barra. Se continuar igual, o defeito vem da imagem, do aplicativo ou da rede.

## Quando o problema é só um canal

Se apenas um canal está sem som ou com som estranho e todos os outros estão normais, o ajuste de casa dificilmente vai resolver. Anote o nome, o horário e o aparelho, e confira se o defeito se repete em outro aplicativo. Nem toda falha de áudio vem da sua casa.

Antes de ir ao suporte, confirme se o canal abre direito. Se ele nem abre, o guia de [IPTV não abre](/blog/iptv-nao-abre) cobre a lista, o login e a tela preta.

## Duas telas ao mesmo tempo

Os planos padrão do Coffee Play são para 1 tela. Se o mesmo login está aberto na sala e no quarto, uma das duas pode ficar sem som ou sem imagem. Feche uma antes de abrir a outra e teste de novo. Mais detalhes em [IPTV em duas TVs](/blog/iptv-em-duas-tvs).

## Faça o teste antes de assinar

Quem ainda não assinou pode usar o [teste grátis de 4 horas](/teste-gratis) para checar o áudio na própria TV e no próprio aplicativo, com a barra de som ligada ou desligada, do jeito que vai usar no dia a dia. Experimente um canal de esporte, um de filme e um de notícia, para ver se o som se comporta igual nos três. Se gostar, os períodos e valores estão em [planos](/planos).

## Quando falar com o suporte

Fale com o suporte se o som continuar ausente depois de trocar a saída, o formato e o aplicativo, ou se o defeito aparecer só em alguns canais. O atendimento é no WhatsApp (21) 98799-8271, 24 horas. Diga o canal, o horário, o aparelho, o aplicativo, se há barra de som e o que você já testou. As respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "iptv-wifi-ou-cabo-de-rede",
    publishedAt: "2026-12-15",
    path: "/blog/iptv-wifi-ou-cabo-de-rede",
    title: "IPTV no Wi-Fi ou no cabo de rede: qual escolher | Coffee Play",
    description:
      "O IPTV funciona melhor no Wi-Fi ou no cabo de rede? Veja quando cada um serve, como melhorar o sinal e como testar na sua casa antes de assinar.",
    h1: "IPTV no Wi-Fi ou no cabo de rede: qual escolher",
    eyebrow: "Guia",
    intro:
      "A imagem falha só na TV do quarto, só à noite ou só quando alguém liga o micro-ondas. Antes de culpar a lista, vale olhar por onde a internet chega ao aparelho. Wi-Fi e cabo de rede entregam o mesmo serviço, mas se comportam de um jeito bem diferente quando a casa fica cheia de gente e de aparelhos conectados.",
    related: [
      relatedBase.travando,
      relatedBase.internet,
      relatedBase.aparelho,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## A diferença em poucas linhas

O cabo de rede leva a internet por um fio direto do roteador até o aparelho. O Wi-Fi leva pelo ar, e o ar é compartilhado com vizinhos, paredes, celulares e outros aparelhos da casa. Por isso o cabo costuma ser mais estável, e o Wi-Fi costuma ser mais prático.

Isso não quer dizer que Wi-Fi não funcione. Muita gente assiste sem problema por ele. A regra útil é outra: quanto mais difícil é o ambiente, maior a chance de o cabo fazer diferença. O Coffee Play informa a exigência de pelo menos 10 Mega de internet. Essa velocidade precisa chegar de forma estável ao aparelho, e não só aparecer num teste feito ao lado do roteador.

## Quando o cabo costuma valer a pena

Pense no cabo quando a TV fica longe do roteador, quando há paredes grossas no caminho ou quando o aparelho fica fixo, como a TV da sala. Também ajuda em casas com muitos aparelhos conectados ao mesmo tempo e em dias de jogo ao vivo, em que qualquer engasgo estraga o lance.

- TV ou TV Box que nunca sai do lugar.
- Canais em 4K, que pedem mais folga de rede. O guia de [qual internet preciso para IPTV 4K](/blog/internet-para-iptv-4k) explica essa margem.
- Casa com vários celulares, computadores e câmeras ligados ao mesmo Wi-Fi.
- Problema que aparece sempre no mesmo horário.

Nem todo aparelho tem entrada para cabo. Alguns modelos de TV, TV Box e Fire Stick têm, outros não, e há os que precisam de um adaptador vendido à parte. O Coffee Play não publica uma lista de aparelhos com essa entrada, então confira no manual ou na caixa do seu. Para escolher o aparelho, veja também [o melhor aparelho para IPTV](/blog/melhor-aparelho-para-iptv).

## Quando o Wi-Fi resolve bem

O Wi-Fi é a saída natural para o celular, o tablet e o notebook, e muitas vezes para uma TV perto do roteador, sem parede no meio. Se o aparelho está no mesmo cômodo do roteador e a imagem roda sem engasgos, não há motivo para mexer.

O ponto de atenção é a distância. Quanto mais longe e quanto mais paredes, mais fraco o sinal chega, e o player passa a parar para recarregar. A imagem não precisa cair para você perceber: um canal que abre devagar ou que perde qualidade de repente já sugere sinal fraco.

## Como melhorar o Wi-Fi sem comprar nada

Antes de gastar, tente o que está ao seu alcance. Mude uma coisa de cada vez e teste, para saber o que funcionou.

- Aproxime o roteador da TV ou deixe-o em um ponto alto e aberto, longe de armário, espelho e aquário.
- Reinicie o roteador desligando da tomada por um instante. Faça isso fora do horário de jogo.
- Pause downloads, atualizações e vídeos em outros aparelhos enquanto assiste.
- Se o roteador tem duas redes, uma de 2,4 GHz e outra de 5 GHz, teste a segunda perto dele. Em geral ela tem menos interferência, mas alcança menos longe.
- Se o roteador está longe de tudo, lembre que cada parede reduz o sinal.

Os nomes e os menus mudam de um roteador para outro, e o Coffee Play não controla o equipamento da sua operadora. Se tiver dúvida sobre um ajuste, anote como estava antes, para poder desfazer.

## Opções no meio do caminho

Se o cabo não chega até a TV e o Wi-Fi falha, ainda existem soluções intermediárias, que você pode pesquisar com o fabricante ou com sua operadora de internet: repetidores de sinal, redes em malha e adaptadores que levam a internet pela rede elétrica da casa. Cada uma tem vantagens e limites, e o resultado depende da casa. Só vale comprar depois de medir o problema, e nunca como primeiro passo.

## Como testar na sua casa

O teste mais honesto é no próprio aparelho, no próprio cômodo e no horário em que você costuma assistir.

- Abra um canal ao vivo e deixe rodar por alguns minutos no Wi-Fi.
- Repita no horário de maior uso da casa, e em um canal de esporte, que costuma mostrar o problema primeiro.
- Se possível, ligue o cabo e compare a mesma coisa.
- Anote se o travamento some, diminui ou continua igual.

Se continuar igual nos dois, o defeito provavelmente não é a conexão da casa, e o próximo passo é outro. O guia de [IPTV travando](/blog/iptv-travando) separa as causas, e o de [IPTV não abre](/blog/iptv-nao-abre) cobre lista, login e tela preta.

## Faça isso antes de assinar

Quem ainda não assinou pode usar o [teste grátis de 4 horas](/teste-gratis) para medir tudo isso na sua casa. Peça num dia e horário em que a rede costuma estar mais cheia, use o aparelho que você vai usar de verdade e compare Wi-Fi e cabo, se der. O site não promete resultado por tipo de conexão, então a conclusão tem de vir do seu teste. Se gostar, os períodos e valores estão em [planos](/planos), e o caminho de cada aparelho está em [instalação](/instalacao).

## Duas TVs na mesma casa

Os planos padrão do Coffee Play são para 1 tela. Se você abre o mesmo login em duas TVs ao mesmo tempo para comparar o Wi-Fi com o cabo, uma das duas pode cair, e o teste fica confuso. Feche uma antes de abrir a outra. Mais detalhes em [IPTV em duas TVs](/blog/iptv-em-duas-tvs).

## Quando falar com o suporte

Fale com o suporte se o problema continuar depois de testar no cabo, se aparecer em todos os canais ou se só acontecer em alguns. O atendimento é no WhatsApp (21) 98799-8271, 24 horas. Diga o aparelho, o aplicativo, se está no Wi-Fi ou no cabo, o horário e o que você já testou. As respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "iptv-imagem-pixelada-ou-borrada",
    publishedAt: "2026-12-18",
    path: "/blog/iptv-imagem-pixelada-ou-borrada",
    title: "IPTV com imagem pixelada ou borrada: como melhorar | Coffee Play",
    description:
      "A imagem do IPTV aparece com quadradinhos ou borrada? Veja o que conferir no canal, na TV, no aplicativo e na internet para melhorar a qualidade.",
    h1: "IPTV com imagem pixelada ou borrada: como melhorar",
    eyebrow: "Guia",
    intro:
      "O canal abre, o som está certo, mas a imagem parece desfocada, cheia de quadradinhos ou com cores esquisitas. Isso é diferente de travar: a transmissão segue firme, só que a qualidade não está à altura da sua TV. Na maior parte das vezes a causa está em um ajuste simples, no canal escolhido ou na rede, e dá para descobrir qual é com alguns testes na ordem certa.",
    related: [
      relatedBase.travando,
      relatedBase.internet,
      { href: "/blog/iptv-wifi-ou-cabo-de-rede", label: "IPTV no Wi-Fi ou no cabo" },
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## Pixelada, borrada ou desbotada: o que você está vendo

Cada defeito aponta para um lugar diferente, então vale descrever antes de testar.

- Quadradinhos em blocos, principalmente em cenas de movimento: costuma ter relação com a rede ou com a qualidade que chega ao aparelho.
- Imagem macia, sem detalhe, como se estivesse fora de foco: pode ser a qualidade do próprio canal ou o modo de imagem da TV.
- Cores lavadas ou escuras demais: quase sempre é ajuste da TV.
- Bordas serrilhadas e texto ilegível: lembra uma imagem pequena esticada em uma tela grande.
- A imagem melhora e piora sozinha: sinal de que a internet oscila, e aí o guia de [IPTV travando](/blog/iptv-travando) ajuda a separar as causas.

Anote também se o defeito aparece em todos os canais ou só em um. Essa informação poupa muito tempo mais adiante.

## Nem todo canal tem a mesma qualidade

Esta é a primeira coisa a descartar. Os canais de uma lista não chegam todos na mesma qualidade, porque cada transmissão sai de uma origem diferente. Um canal pode estar nítido e o do lado, mais fraco, na mesma TV e no mesmo minuto. O Coffee Play não publica a resolução de cada canal, e por isso o teste de comparação é seu: abra três ou quatro canais diferentes e veja se o problema se repete.

Se só um canal está ruim e os demais estão bons, o defeito não é da sua casa nem do aparelho. Anote o nome e o horário para levar ao suporte. Se todos estão ruins, siga para os próximos passos.

## O modo de imagem da TV

Muitas TVs trazem modos como cinema, esporte, dinâmico e jogo, e alguns suavizam ou realçam demais a imagem. Um modo com redução de ruído muito forte pode deixar tudo borrado, e um com realce exagerado cria bordas duras e chiado.

- Entre no menu de imagem e troque o modo por um mais neutro, como o padrão ou o cinema.
- Desligue, por um teste, os recursos de suavização de movimento e de redução de ruído, se existirem.
- Confira se a TV não está em um modo de economia de energia, que reduz brilho e contraste.

Os nomes mudam de marca para marca, e o Coffee Play não controla a configuração da sua TV. Anote como estava antes de cada mudança, para poder desfazer, e mude uma opção de cada vez.

## A qualidade que o aplicativo está usando

Alguns aplicativos de IPTV escolhem sozinhos o tamanho da imagem, e outros deixam você ajustar o modo de exibição. Se o player está esticando uma imagem pequena para preencher a tela, ela parece borrada mesmo com tudo certo.

Abra as configurações do player durante a reprodução e procure opções de proporção da tela, de decodificador e de qualidade. Troque uma de cada vez. Se você tem mais de um aplicativo instalado, teste o mesmo canal nos dois: se um deles mostra a imagem melhor, o defeito estava no player. A comparação entre [Smarters, TiviMate e XCIPTV](/blog/iptv-smarters-tivimate-ou-xciptv) e a página de [apps](/apps) ajudam a escolher.

## Internet: o motivo mais comum dos quadradinhos

Quando a rede não entrega dados na velocidade que o canal pede, o player tem de simplificar a imagem para não parar, e aparecem os quadradinhos. É o chamado pixelamento por falta de folga na conexão. O Coffee Play informa a exigência de pelo menos 10 Mega de internet, e essa velocidade precisa chegar de forma estável ao aparelho, e não só aparecer em um teste ao lado do roteador.

- Pause downloads, atualizações e vídeos em outros aparelhos enquanto assiste.
- Aproxime o roteador da TV ou deixe-o em um ponto aberto e alto.
- Se a TV tem entrada para cabo de rede, teste com o cabo e compare.
- Repita o teste no horário em que a casa está mais cheia.

O guia sobre [IPTV no Wi-Fi ou no cabo de rede](/blog/iptv-wifi-ou-cabo-de-rede) detalha como comparar os dois, e o de [qual internet preciso para IPTV 4K](/blog/internet-para-iptv-4k) explica a folga necessária para imagens mais pesadas.

## O cabo e a entrada HDMI

Um cabo HDMI antigo, dobrado ou mal encaixado pode causar chuvisco, cintilação ou perda de cor. Troque a entrada da TV, encaixe o cabo com firmeza e, se tiver outro cabo, teste com ele. No caso de uma TV Box ou de um Fire Stick ligado atrás da TV, confira também se ele não está esquentando demais ou sendo alimentado por uma porta USB fraca da própria TV. Se o aparelho tem fonte própria, use-a.

## O aparelho também conta

Aparelhos antigos ou com a memória cheia têm mais dificuldade de decodificar imagens mais pesadas, e o resultado pode ser uma imagem com perda de detalhe ou com falhas visuais. Feche aplicativos que você não usa, reinicie o aparelho desligando da tomada por alguns instantes e verifique se há atualizações do sistema. O guia do [melhor aparelho para IPTV](/blog/melhor-aparelho-para-iptv) ajuda a comparar as opções, e o caminho de cada um está em [instalação](/instalacao).

Se o aparelho for muito limitado, não existe ajuste que o transforme em outro. Nesse caso, testar em outro aparelho é a forma mais direta de saber se o defeito está nele.

## A resolução da TV e o que ela consegue mostrar

Uma TV pode ter uma tela grande e, mesmo assim, receber uma imagem pequena. Quanto maior a tela, mais evidente fica a falta de detalhe de uma transmissão em qualidade menor. Por isso um canal que parece aceitável no celular pode parecer borrado na TV da sala. Isso é natural e não indica defeito, mas explica por que o mesmo canal agrada em um aparelho e decepciona em outro.

## Faça o teste antes de assinar

Quem ainda não assinou pode usar o [teste grátis de 4 horas](/teste-gratis) para avaliar a imagem na própria TV, com o próprio aplicativo e a própria internet. Abra um canal de esporte, um de filme e um de notícia, no horário em que você costuma assistir, e compare. O site não promete uma qualidade de imagem por canal, então a conclusão vem do seu teste. Se gostar, os períodos e valores estão em [planos](/planos).

## Duas TVs ao mesmo tempo

Os planos padrão do Coffee Play são para 1 tela. Se o mesmo login está aberto em duas TVs, uma delas pode ficar com problemas. Feche uma antes de testar a outra. Mais detalhes em [IPTV em duas TVs](/blog/iptv-em-duas-tvs).

## Quando falar com o suporte

Fale com o suporte se o defeito continuar depois de testar outros canais, outro aplicativo e a rede, ou se aparecer em apenas alguns canais. O atendimento é no WhatsApp (21) 98799-8271, 24 horas. Diga o aparelho, o aplicativo, o nome do canal, o horário, se está no Wi-Fi ou no cabo e o que você já testou. As respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "o-que-testar-no-teste-gratis-de-iptv",
    publishedAt: "2026-12-22",
    path: "/blog/o-que-testar-no-teste-gratis-de-iptv",
    title: "O que testar no teste grátis de IPTV de 4 horas | Coffee Play",
    description:
      "Vai pedir um teste grátis de IPTV? Veja o que conferir nas 4 horas: canais, horários, aparelho, internet e guia de programação, antes de assinar.",
    h1: "O que testar no teste grátis de IPTV de 4 horas",
    eyebrow: "Guia",
    intro:
      "Quatro horas passam rápido, principalmente se você abrir o teste e ficar apenas rodando os canais sem rumo. Quem testa com um roteiro descobre mais e decide com segurança. Este guia mostra o que conferir, em que ordem e em qual horário, para que o teste responda à pergunta que importa: isso funciona na minha TV, na minha internet e com o que eu gosto de assistir?",
    related: [
      relatedBase.teste,
      relatedBase.planos,
      relatedBase.escolher,
      { href: "/blog/epg-guia-de-programacao-iptv", label: "Guia de programação (EPG)" },
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## Para que serve o teste

O teste existe para você avaliar antes de pagar. O site informa que o Coffee Play oferece um [teste grátis de 4 horas](/teste-gratis) para conferir a qualidade e a grade de canais antes de assinar. O pedido é feito pelo WhatsApp e os dados de acesso chegam no WhatsApp ou no e-mail. Não há, no site, um segundo prazo de teste nem uma lista fixa de canais prometida para ele: vale o que o acesso abrir na sua tela. Por isso o teste só ajuda se for feito no cenário real de uso.

## Antes de pedir: prepare o cenário

A pior forma de testar é no aparelho errado. Se a ideia é assistir na TV da sala, peça e use o teste nela, e não no celular do trabalho.

- Escolha o aparelho em que você vai assistir de verdade: Smart TV, TV Box, Fire Stick, celular ou computador. A página de [instalação](/instalacao) mostra os aparelhos compatíveis e o caminho de cada um.
- Confirme a internet. O site informa a exigência de pelo menos 10 Mega e um aparelho compatível.
- Escolha um horário em que você costuma assistir. Testar às 10 da manhã de um dia útil não mostra como a rede se comporta no sábado à noite, com a casa cheia.
- Deixe o aplicativo já instalado, se possível. Se tiver dúvida sobre qual usar, o comparativo de [Smarters, TiviMate e XCIPTV](/blog/iptv-smarters-tivimate-ou-xciptv) ajuda, e a página de [apps](/apps) traz os detalhes de cada um.

Como o teste conta tempo, vale não gastar as primeiras horas instalando e configurando sem pressa. Instale antes e use as quatro horas para avaliar.

## Teste 1: abra o que você realmente assiste

Faça uma lista curta, de cabeça, do que a sua casa vê: jogos de futebol, canais de notícia, filmes, séries, desenho para as crianças, canais de esporte específicos. Depois procure cada item no teste. O Coffee Play informa que tem guia de programação, filmes e séries on demand e canais em 4K, Full HD, HD e SD, mas ele não publica a lista completa nem a quantidade de canais, e por isso a conferência é sua.

Se você quer saber como localizar esporte, filmes e séries, o guia de [como achar esporte, filmes e séries](/blog/esporte-filmes-e-series) mostra o caminho. Anote o que encontrou e o que sentiu falta. Essa anotação vale mais do que qualquer promessa de catálogo.

## Teste 2: a qualidade da imagem

Abra canais de tipos diferentes, porque a qualidade varia de um canal para outro. Compare pelo menos um de esporte, um de filme e um de notícia. Preste atenção em cenas com movimento, como uma bola em campo ou uma câmera panorâmica, que são as mais exigentes.

- A imagem está nítida ou parece esticada?
- Aparecem quadradinhos quando há movimento?
- As cores estão naturais na sua TV?

Se algo parecer estranho, antes de concluir que o problema é do serviço, confira o ajuste da TV e a rede. O guia de [imagem pixelada ou borrada](/blog/iptv-imagem-pixelada-ou-borrada) explica como separar uma coisa da outra.

## Teste 3: estabilidade ao longo das horas

Um canal que abre bem nos primeiros minutos pode se comportar diferente depois de uma hora. Deixe o teste rodar por boa parte das quatro horas, sem ficar trocando de canal o tempo todo, e observe:

- se a imagem congela ou o canal fecha sozinho;
- se o som e a imagem seguem juntos;
- se o aparelho esquenta demais ou fica lento;
- se a qualidade cai quando outras pessoas usam a internet.

Se houver travamentos, o guia de [IPTV travando](/blog/iptv-travando) ajuda a descobrir se a causa é a rede, o aparelho ou o uso de mais de uma tela. Para o Wi-Fi, vale ler [IPTV no Wi-Fi ou no cabo de rede](/blog/iptv-wifi-ou-cabo-de-rede).

## Teste 4: um jogo ao vivo, se houver

Esporte ao vivo é o uso que mais expõe os problemas de rede. Se houver uma partida durante o teste, assista a um trecho. Veja se a imagem segura nos momentos de ação e se o atraso em relação a outra transmissão incomoda você. Um pequeno atraso em relação ao jogo ao vivo é comum em transmissões pela internet, e o guia sobre [atraso no jogo ao vivo](/blog/iptv-atraso-no-jogo-ao-vivo) explica o que dá para ajustar.

## Teste 5: o guia de programação e a navegação

Não adianta ter canais se achá-los dá trabalho. Use o guia de programação (EPG) para ver o que está passando e o que vem depois, e veja se a navegação do aplicativo é confortável com o controle da TV. O guia sobre o [EPG no IPTV](/blog/epg-guia-de-programacao-iptv) explica como ele funciona e por que, às vezes, o horário ou o nome de um programa aparece diferente do que está no ar.

Peça a quem mais usa a TV na casa para mexer um pouco também. O teste é para a família toda, e a opinião de quem vai usar no dia a dia pesa.

## Teste 6: o suporte

Se algo der errado durante o teste, use o suporte. O atendimento é no WhatsApp (21) 98799-8271, 24 horas. Descreva o aparelho, o aplicativo, o canal e o horário, e observe como foi a resposta. Esse contato mostra um pouco de como seria o atendimento depois da assinatura. Para dúvidas rápidas, as [dúvidas frequentes](/faq) trazem respostas curtas.

## Cuidados durante o teste

- Use o acesso de teste em um aparelho de cada vez. Os planos padrão do Coffee Play são para 1 tela, e abrir o mesmo acesso em duas TVs pode causar falhas. O guia de [IPTV em duas TVs](/blog/iptv-em-duas-tvs) explica as telas.
- Não compartilhe os dados de acesso com outras pessoas.
- Para saber o que observar antes de assinar qualquer serviço, leia [como escolher um IPTV confiável](/blog/como-escolher-iptv) e [IPTV é seguro? Cuidados ao assinar](/blog/iptv-e-seguro).

## E depois do teste

Com as anotações em mãos, a decisão fica simples. Se a imagem, os canais e a estabilidade serviram, veja os períodos e valores em [planos](/planos) ou em [comprar IPTV](/comprar-iptv). A renovação é manual, e o pagamento informado é PIX, cartão de crédito ou boleto. Se algo não agradou, você terá um motivo concreto, em vez de uma impressão vaga. E se ficou uma dúvida, fale com o suporte antes de decidir.

Para pedir o teste, use o botão da página de [teste grátis](/teste-gratis), no aparelho em que você vai assistir.
`,
  },
  {
    kind: "article",
    slug: "iptv-funciona-no-4g-e-5g",
    publishedAt: "2026-12-25",
    path: "/blog/iptv-funciona-no-4g-e-5g",
    title: "IPTV funciona no 4G e no 5G? O que conferir | Coffee Play",
    description:
      "IPTV funciona no 4G e no 5G se a conexão chegar a 10 Mega de forma estável. Veja como medir, calcular o gasto de dados e rotear o celular para a TV.",
    h1: "IPTV funciona no 4G e no 5G?",
    eyebrow: "Guia",
    intro:
      "Funciona, desde que o sinal entregue velocidade suficiente e não fique oscilando. O IPTV usa a internet, e tanto faz se ela vem do Wi-Fi da casa ou do chip do celular. O que muda na rede móvel é a estabilidade e o gasto da franquia de dados. Veja o que conferir antes de assistir longe do Wi-Fi.",
    related: [
      { href: "/blog/iptv-no-celular", label: "IPTV no celular" },
      relatedBase.internet,
      relatedBase.travando,
      relatedBase.teste,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## O que o Coffee Play pede da conexão

A exigência publicada é uma internet de no mínimo 10 Mega e um aparelho compatível: TV, celular, TV Box ou computador. O site não separa Wi-Fi, 4G e 5G, e não tem um plano próprio para rede móvel. Se a conexão do chip chega a esse mínimo no lugar em que você está, a condição é a mesma de uma internet fixa.

O símbolo no alto da tela não garante essa velocidade. Ele diz a que tipo de rede o celular se conectou, não quanto ela entrega naquele minuto. Um 4G com bom sinal pode servir melhor do que um 5G fraco, na borda da cobertura.

## 4G ou 5G: o que muda para assistir

O 5G costuma ter mais velocidade disponível, o que ajuda em canais de qualidade mais alta e em locais com muita gente conectada. O 4G também atende quando o sinal está firme. Para um canal ao vivo, manter a velocidade importa mais do que atingir um pico alto por um segundo.

Se o celular fica alternando entre 5G e 4G e a imagem para a cada troca, faça um teste: nas configurações de rede móvel, quando o aparelho permitir, deixe só o 4G por alguns minutos. Se o canal firmar, o problema era a troca de rede. Depois volte ao ajuste normal.

## Meça antes de abrir o canal

Desligue o Wi-Fi para ter certeza de que a medição é do chip e faça um teste de velocidade no lugar exato em que vai assistir. Dentro do quarto e na varanda, o resultado pode ser bem diferente.

- Repita o teste três vezes, com um intervalo curto.
- Olhe a velocidade de download, que é a que traz o vídeo.
- Compare os resultados: 40, 38 e 42 Mega indicam uma rede estável; 40, 6 e 25 avisam que a imagem pode parar.
- Meça no horário em que você pretende assistir, porque a rede móvel fica mais disputada em certos períodos.

O próprio teste de velocidade consome dados. Se a sua franquia é pequena, não repita sem necessidade.

## Quanto o IPTV gasta de dados

O Coffee Play não publica o consumo por canal, e ele varia com a qualidade da transmissão. Dá para fazer uma conta de referência: cada 1 Mega de velocidade usado sem parar durante uma hora equivale a cerca de 0,45 GB.

- Uma transmissão que use 2 Mega gasta perto de 0,9 GB por hora.
- Uma que use 5 Mega gasta perto de 2,25 GB por hora.
- Uma que use 10 Mega gasta perto de 4,5 GB por hora.

Esses números são só a conversão matemática, não uma medição dos canais do Coffee Play. Os 10 Mega são a velocidade mínima pedida para a conexão, e não quer dizer que todo canal use isso o tempo todo.

Para saber o seu gasto real, abra nas configurações do celular a tela de uso de dados por aplicativo, anote o valor do player, assista por 15 minutos na rede móvel e veja quanto aumentou. Multiplique por quatro e você tem uma estimativa por hora, no canal e na qualidade que você usa.

## Como gastar menos

- Prefira um canal em SD ou HD quando houver essa opção. Na tela do celular, a diferença para o 4K aparece bem menos do que em uma TV grande.
- Feche o player ao terminar. Bloquear a tela nem sempre encerra a reprodução.
- Pause backup de fotos e atualizações de aplicativos enquanto estiver fora do Wi-Fi.
- Ative no celular o aviso de limite de dados, se ele existir no seu modelo.

Se o player só para quando está fora do Wi-Fi, veja também a economia de dados do aparelho. Esse recurso pode restringir aplicativos na rede móvel. Libere o player ou desligue a economia durante o teste.

## Atenção ao plano da operadora

A franquia, o preço do pacote extra e o que acontece quando os dados acabam dependem do seu contrato. Em alguns planos a velocidade cai, em outros a conexão para até a renovação. Confira isso no aplicativo da operadora antes de um jogo inteiro. Aplicativos com uso liberado também são definidos por ela, então não conte com o player de IPTV nessa lista sem confirmar.

## Usar o celular como internet da TV

Dá para rotear o 4G ou o 5G do celular e conectar a Smart TV, a TV Box ou o Fire Stick nessa rede. É útil quando a internet da casa caiu, em uma viagem ou em um lugar sem Wi-Fi.

- Ligue o ponto de acesso, ou roteador Wi-Fi, nas configurações do celular.
- Deixe o celular perto da TV e na tomada, porque o roteamento gasta bateria e esquenta o aparelho.
- Conecte a TV à rede criada pelo celular, com a senha que aparece nele.
- Desconecte outros aparelhos que não estejam em uso.
- Abra um canal em HD antes de tentar um em 4K.

Confirme com a operadora se o seu plano permite rotear. Lembre também que uma TV grande convida a escolher qualidade mais alta, e o gasto sobe junto. Para o uso diário na sala, uma internet fixa costuma ser mais previsível; o guia de [Wi-Fi ou cabo de rede](/blog/iptv-wifi-ou-cabo-de-rede) ajuda nessa parte.

## Na rua, no ônibus e na viagem

Em movimento, o celular troca de antena várias vezes, e o sinal pode sumir em túnel, estrada e garagem. Um canal ao vivo sente cada falha, porque não há muito vídeo guardado para cobrir o buraco. Parado e com bom sinal, a chance de assistir sem pausas é maior.

Se você só quer acompanhar um jogo, escolha um canal mais leve e evite trocar toda hora. Quando o lance chega depois do grito do vizinho, a explicação está em [atraso no jogo ao vivo](/blog/iptv-atraso-no-jogo-ao-vivo).

## Uma tela continua sendo uma tela

Os planos padrão do Coffee Play são para 1 tela. Assistir no 4G enquanto alguém usa o mesmo acesso na TV de casa são duas reproduções, mesmo em redes diferentes, e uma delas pode cair. Feche o aplicativo da TV antes de sair. Para usar as duas ao mesmo tempo, consulte os pontos adicionais, explicados em [IPTV em duas TVs](/blog/iptv-em-duas-tvs).

## Travou no 4G ou no 5G? Siga esta ordem

- Teste outro canal. Se só um falha, anote o nome e o horário.
- Meça a velocidade no mesmo lugar, com o Wi-Fi desligado.
- Ligue e desligue o modo avião para o celular se conectar de novo à rede.
- Mude de cômodo ou chegue perto de uma janela.
- Troque para um canal em qualidade menor.
- Abra o mesmo canal no Wi-Fi. Se lá ele toca bem, a causa está na rede móvel.

Se também falhar no Wi-Fi, siga o guia de [IPTV travando](/blog/iptv-travando), que separa rede, aparelho e tela extra.

## Teste na rede que você vai usar

O [teste grátis de 4 horas](/teste-gratis) serve para tirar essa dúvida sem pagar. Se a ideia é assistir no 4G ou no 5G, use parte do tempo com o Wi-Fi desligado e acompanhe o gasto de dados. O caminho em cada aparelho está em [instalação](/instalacao), e os períodos e valores, em [planos](/planos).

O suporte atende 24 horas no WhatsApp (21) 98799-8271. Diga o modelo do celular, o aplicativo, a operadora, a velocidade medida e o canal que falhou. Outras respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
  {
    kind: "article",
    slug: "iptv-limpar-cache-e-memoria",
    publishedAt: "2026-12-29",
    path: "/blog/iptv-limpar-cache-e-memoria",
    title: "IPTV com memória cheia: como limpar o cache | Coffee Play",
    description:
      "O aplicativo de IPTV fecha sozinho ou avisa memória cheia? Veja como limpar o cache no Fire Stick, na TV e no celular sem perder o login da lista.",
    h1: "IPTV com memória cheia: como limpar o cache do aplicativo",
    eyebrow: "Guia",
    intro:
      "O aplicativo demora para abrir, fecha no meio do canal ou a TV avisa que falta memória. Antes de trocar de aparelho, vale limpar o cache e liberar espaço. O cuidado principal é não confundir “limpar cache” com “limpar dados”, porque a segunda opção costuma apagar o seu acesso.",
    related: [
      { href: "/blog/iptv-nao-abre", label: "IPTV não abre" },
      { href: "/blog/iptv-no-fire-stick", label: "IPTV no Fire Stick" },
      relatedBase.travando,
      relatedBase.aparelho,
    ],
    minWords: 800,
    maxWords: 1500,
    body: `
## Limpar cache ou limpar dados: a diferença

Cache são arquivos temporários que o aplicativo guarda para abrir mais rápido, como logotipos de canais e capas de filmes. Dados são o que faz o aplicativo ser seu: a lista cadastrada, o login, os favoritos e os ajustes.

- Limpar cache apaga só os temporários. O aplicativo baixa tudo de novo quando precisar.
- Limpar dados deixa o aplicativo como recém-instalado. Você terá de cadastrar o acesso outra vez.
- Desinstalar remove o aplicativo e, na maioria dos aparelhos, também os dados.

Comece sempre pelo cache. Antes de passar para as outras duas opções, separe o link M3U ou o servidor, o usuário e a senha que você recebeu por WhatsApp ou e-mail. Se não lembra qual dos dois usa, veja [M3U ou Xtream Codes](/blog/m3u-ou-xtream-codes).

## Memória e armazenamento não são a mesma coisa

O aviso de “memória cheia” pode falar de duas coisas. O armazenamento é o espaço onde ficam os aplicativos instalados, as fotos e os arquivos. A memória RAM é o espaço de trabalho, usado pelo que está aberto naquele momento.

- Falta de armazenamento: o aparelho não instala nem atualiza aplicativos, ou mostra um aviso de pouco espaço.
- Falta de memória RAM: o aplicativo fecha sozinho, volta para a tela inicial ou engasga ao abrir uma lista grande.

Limpar o cache e remover aplicativos ajuda no primeiro caso. No segundo, o que resolve é fechar o que está aberto e reiniciar o aparelho.

## Sinais de que o problema está no aparelho

- O menu do player demora a responder, mesmo sem nenhum canal aberto.
- As capas e os logotipos aparecem pela metade ou não aparecem.
- Outros aplicativos também ficaram lentos.
- O mesmo canal, na mesma rede, roda bem em outro aparelho. Feche o primeiro antes de testar, porque os planos padrão são para 1 tela.

Se o menu está rápido e só a imagem para, o cache dificilmente é o culpado. Nesse caso, siga o guia de [IPTV travando](/blog/iptv-travando), que começa pela internet.

## Como limpar o cache no Fire Stick

O caminho abaixo é o que a Amazon indica na ajuda do Fire TV:

- Abra Configurações no menu do Fire TV.
- Entre em Aplicativos e depois em Gerenciar aplicativos instalados.
- Escolha o player que você usa.
- Selecione Limpar cache. Deixe Limpar dados para o caso de o problema continuar.

A mesma tela pode trazer uma opção para limpar o cache de todos os aplicativos de uma vez. O nome exato muda com o idioma e a versão do sistema. Para revisar a configuração do aparelho, veja [IPTV no Fire Stick](/blog/iptv-no-fire-stick).

## Como limpar o cache na TV Samsung

Segundo o suporte da Samsung, os passos podem variar conforme o modelo e a versão do sistema. Em linhas gerais:

- Abra Configurações e escolha Todas as configurações.
- Entre em Suporte e depois em Cuidados com o dispositivo.
- Abra Gerenciar armazenamento e selecione o aplicativo.
- Abra os detalhes do aplicativo e escolha Limpar cache.

A própria Samsung avisa que limpar os dados desconecta as contas do aplicativo, e que limpar o cache não faz isso.

## O que fazer na TV LG

Quando aparece a mensagem de que o aplicativo vai reiniciar para usar melhor a memória, a LG orienta dois passos antes de apagar qualquer coisa:

- Desligue a função Quick Start+, que fica dentro de Configurações, na parte Geral. O submenu muda conforme o ano da TV.
- Tire a TV da tomada e ligue de novo depois de 10 minutos.

Se o aviso voltar, remova aplicativos que ninguém usa e tente outra vez.

## Android TV, TV Box e celular Android

Em aparelhos com Android, o caminho costuma ser parecido: Configurações, Aplicativos, a lista com todos os aplicativos, o player e, por fim, Limpar cache. Em alguns celulares, a opção fica dentro de Armazenamento, na página do aplicativo. TV Box de marcas diferentes podem mudar a ordem e os nomes, então procure pela palavra “aplicativos”.

Na mesma página costuma haver um botão para forçar a parada. Ele fecha o aplicativo por completo e é útil quando o player congela.

## E no iPhone ou iPad

O sistema da Apple não oferece um botão geral de limpar cache por aplicativo. Em Ajustes, Geral e Armazenamento, toque no nome do player para ver quanto ele ocupa. Ali existem duas opções diferentes:

- Desinstalar o app libera o espaço do aplicativo e mantém os documentos e dados.
- Apagar o app remove o aplicativo e os dados dele.

Prefira a primeira. Depois, instale de novo pela App Store e confira se a lista continua cadastrada.

## Como liberar mais espaço

- Remova jogos e aplicativos que você não abre há meses.
- Apague vídeos e downloads antigos do celular ou da TV Box.
- Deixe só um player de IPTV instalado, depois de escolher o que funciona melhor para você.
- Reinicie o aparelho depois da limpeza, para fechar o que ficou aberto.

Evite instalar aplicativos que prometem “acelerar” a TV. Eles também ocupam espaço, e os menus do próprio aparelho já fazem o necessário.

## A lista grande pesa no aparelho

O Coffee Play tem mais de 90.000 conteúdos, entre canais, filmes e séries. Ao abrir, o player precisa organizar nomes, categorias e imagens, e um aparelho simples sente mais esse trabalho.

- Espere a lista terminar de carregar antes de navegar.
- Use os favoritos para chegar direto aos seus canais.
- Se o player permitir, oculte categorias que você não assiste.
- Abra um canal em HD antes de tentar um em 4K.

Atualizar a lista toda vez que abre o aplicativo raramente ajuda. Faça isso quando faltar um canal ou quando o guia de programação estiver errado.

## Limpou tudo e continua fechando

- Procure uma atualização do player na loja do aparelho e outra do sistema.
- Teste um segundo player da loja oficial. Se ele funcionar com o mesmo acesso, a falha está no primeiro. A página de [aplicativos](/apps) mostra exemplos.
- Teste o acesso em outro aparelho, com o primeiro fechado.
- Só então limpe os dados ou reinstale, com o login em mãos.

Se o player abre, mas a lista não entra ou o login é recusado, o passo a passo certo é o de [IPTV não abre](/blog/iptv-nao-abre). E se o aparelho é antigo e já não recebe atualizações, compare as opções em [melhor aparelho para IPTV](/blog/melhor-aparelho-para-iptv).

## Teste antes de trocar de aparelho

O [teste grátis de 4 horas](/teste-gratis) ajuda a descobrir se a sua TV, o seu celular ou a sua TV Box dá conta do recado. Limpe o cache, reinicie e use parte do tempo para abrir canais, filmes e séries no mesmo aparelho do dia a dia. O caminho de cada um está em [instalação](/instalacao), e os períodos e valores, em [planos](/planos).

O suporte atende 24 horas no WhatsApp (21) 98799-8271. Informe o modelo do aparelho, o nome do player e a mensagem que aparece na tela. Não publique o seu usuário e a sua senha em grupos ou comentários. Outras respostas curtas estão nas [dúvidas frequentes](/faq).
`,
  },
];
