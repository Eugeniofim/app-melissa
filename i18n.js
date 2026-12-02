/* Textos do app — PT e EN. Fonte: copy.md. Uma chave por frase. */
'use strict';

const STR = {
  /* hub */
  role:        { pt: 'Guia e fotógrafa · Alsácia e Floresta Negra', en: 'Guide & photographer · Alsace and Black Forest' },
  tagline:     { pt: 'Passeios a pé, de bike e com ensaio de fotos. Grupos pequenos, em português e inglês.', en: 'Walking, bike and photo tours. Small groups, in Portuguese and English.' },
  seeTours:    { pt: 'Ver passeios e reservar', en: 'See tours and book' },
  seeToursSub: { pt: 'Datas livres e reserva na hora', en: 'Live availability, book instantly' },
  whatsapp:    { pt: 'Falar comigo no WhatsApp', en: 'Message me on WhatsApp' },
  reviews:     { pt: 'O que dizem quem já veio', en: 'What past guests say' },
  saveContact: { pt: 'Salvar meu contato', en: 'Save my contact' },
  admEntry:    { pt: 'Área da Melissa', en: "Melissa's area" },
  myBooking:   { pt: 'Minha reserva', en: 'My booking' },

  /* quem sou eu */
  aboutLink:   { pt: 'Quem sou eu', en: 'Get to know me' },
  aboutLinkSub:{ pt: 'Quem vai te guiar e fotografar', en: 'Who will guide and photograph you' },
  aboutTitle:  { pt: 'Prazer, sou a Melissa', en: "Hi, I'm Melissa" },
  aboutBased:  { pt: 'Baseada em', en: 'Based in' },
  aboutLangs:  { pt: 'Português · Inglês · Francês', en: 'Portuguese · English · French' },
  aboutCta:    { pt: 'Ver meus passeios', en: 'See my tours' },
  aboutTalk:   { pt: 'Me chamar no WhatsApp', en: 'Message me on WhatsApp' },
  aboutMeet:   { pt: 'Vamos caminhar juntos?', en: 'Shall we walk together?' },
  aboutMeetSub:{ pt: 'Escolha uma data e eu te encontro no ponto combinado.', en: 'Pick a date and I will meet you at the meeting point.' },

  /* ADM — sua história */
  admAbout:      { pt: 'Sua foto e sua história', en: 'Your photo and your story' },
  admAboutHelp:  { pt: 'É isto que aparece em “Quem sou eu”. Quem vê o rosto de quem vai guiar reserva mais — e desiste menos.', en: 'This is what shows under “Get to know me”. Guests who see their guide book more, and cancel less.' },
  admPhoto:      { pt: 'Sua foto', en: 'Your photo' },
  admPhotoHelp:  { pt: 'Você olhando para a câmera, em um lugar que você guia. Vale uma selfie boa.', en: 'You looking at the camera, somewhere you guide. A good selfie works.' },
  admBadge:      { pt: 'Sua credencial', en: 'Your credential' },
  admBase:       { pt: 'Onde você mora', en: 'Where you live' },
  admBio:        { pt: 'Seu texto', en: 'Your text' },
  admBioHelp:    { pt: 'Escreva como você fala. Uma linha em branco separa os parágrafos.', en: 'Write the way you speak. A blank line separates paragraphs.' },
  aboutSaved:    { pt: 'Sua página foi atualizada', en: 'Your page was updated' },
  admPreview:    { pt: 'Ver como o cliente vê', en: 'See what guests see' },

  /* painel sem login */
  nlTitle: { pt: 'Suas reservas não estão aparecendo aqui', en: 'Your bookings are not showing here' },
  nlWhy:   { pt: 'Os dados dos seus clientes são privados: só você, com sua senha, pode vê-los. Enquanto não entrar, este painel mostra apenas o que está guardado neste aparelho — e não as reservas que chegaram pelo site.',
             en: 'Your guests\' data is private: only you, with your password, can see it. Until you sign in, this panel shows only what is stored on this device — not the bookings that came in through the site.' },
  nlCta:   { pt: 'Entrar na minha conta', en: 'Sign in to my account' },
  nlWrite: { pt: 'E o mais importante: enquanto você não entrar, nada do que editar aqui é salvo de verdade.',
             en: 'And most important: until you sign in, nothing you edit here is actually saved.' },
  nlNotSaved: { pt: '⚠ Não foi salvo — entre na sua conta primeiro', en: '⚠ Not saved — sign in to your account first' },

  /* nova senha pelo link do e-mail */
  npTitle:    { pt: 'Escolha sua nova senha', en: 'Choose your new password' },
  npSub:      { pt: 'O link do e-mail funcionou. Agora é só definir uma senha — pelo menos 8 caracteres.',
                en: 'The email link worked. Now set a password — at least 8 characters.' },
  npNew:      { pt: 'Nova senha', en: 'New password' },
  npAgain:    { pt: 'Repita a senha', en: 'Repeat the password' },
  npSave:     { pt: 'Salvar e entrar', en: 'Save and sign in' },
  npMismatch: { pt: 'As duas senhas não são iguais', en: 'The two passwords do not match' },
  npOk:       { pt: 'Senha trocada. Bem-vinda de volta.', en: 'Password changed. Welcome back.' },
  npFail:     { pt: 'Não deu para trocar. O link pode ter expirado — peça outro.',
                en: 'Could not change it. The link may have expired — request a new one.' },

  /* abertura */
  sndTitle: { pt: 'Abertura do app', en: 'App intro' },
  sndWhy:   { pt: 'A marca se desenha com três sinos e o clique do obturador — guia e fotógrafa. Aparece uma vez por visita e um toque pula.',
              en: 'The mark draws itself with three bells and a shutter click — guide and photographer. Shows once per visit; a tap skips it.' },
  sndOn:    { pt: 'Som ligado', en: 'Sound on' },
  sndOff:   { pt: 'Som desligado', en: 'Sound off' },
  sndTest:  { pt: 'Ouvir', en: 'Play it' },
  sndBlocked:{ pt: 'O navegador só libera som depois de um toque na tela. Toque em qualquer lugar e ouça de novo.',
               en: 'Browsers only allow sound after a tap. Tap anywhere and try again.' },

  /* página do passeio — roteiro, mapa, incluídos */
  fDuration:  { pt: 'Duração', en: 'Duration' },
  fWalk:      { pt: 'A pé', en: 'On foot' },
  fGroup:     { pt: 'Grupo', en: 'Group' },
  fLang:      { pt: 'Idiomas', en: 'Languages' },
  itinerary:  { pt: 'O roteiro, parada a parada', en: 'The route, stop by stop' },
  itineraryWhy:{ pt: 'Os horários são aproximados — o passeio anda no ritmo do grupo, não do relógio.',
                 en: 'Times are approximate — the walk follows the group, not the clock.' },
  /* Antes isto dizia "as quatro paradas" e "o caminho a pe" — mentira em
     qualquer passeio que nao tenha exatamente quatro paradas ou que ande de van. */
  openMap:    { pt: 'Ver o ponto de encontro no mapa', en: 'See the meeting point on the map' },
  included:   { pt: 'Está incluído', en: "What's included" },
  notIncluded:{ pt: 'Não está incluído', en: 'Not included' },
  stopsCount: { pt: 'paradas', en: 'stops' },

  /* editor de roteiro */
  edRoute:    { pt: 'O roteiro do passeio', en: 'The tour route' },
  edRouteWhy: { pt: 'É a parte da página que mais convence. Cada parada com horário, uma foto e uma frase sua — do jeito que você contaria pessoalmente.',
                en: 'This is the part of the page that convinces. Each stop with a time, a photo and a line in your own words.' },
  edDuration: { pt: 'Quanto dura', en: 'How long it lasts' },
  edDistance: { pt: 'Quanto se caminha', en: 'How far you walk' },
  edAddStop:  { pt: 'Adicionar parada', en: 'Add a stop' },
  edNoStops:  { pt: 'Sem paradas ainda. Adicione a primeira — três ou quatro já mudam a página.',
                en: 'No stops yet. Add the first — three or four already change the page.' },
  edTime:     { pt: 'Horário', en: 'Time' },
  edPlace:    { pt: 'Endereço da parada', en: 'Stop address' },
  edStopName: { pt: 'Nome da parada', en: 'Stop name' },
  edStopText: { pt: 'O que acontece ali', en: 'What happens there' },
  edStopPhoto:{ pt: 'Foto do lugar. Uma sua vale mais que uma da internet.', en: 'Photo of the place. One of yours beats a stock one.' },
  edUp:       { pt: 'Subir', en: 'Move up' },
  edDown:     { pt: 'Descer', en: 'Move down' },
  edRemove:   { pt: 'Remover', en: 'Remove' },
  edRemoveAsk:{ pt: 'Remover esta parada?', en: 'Remove this stop?' },
  edIncWhy:   { pt: 'Um item por linha. É o que evita a pergunta "o vin chaud está no preço?" virar desistência.',
                en: 'One item per line. This is what stops "is the mulled wine included?" from becoming a lost booking.' },

  /* vitrine */
  chooseTour:  { pt: 'Escolha o seu passeio', en: 'Choose your tour' },
  fAll: { pt: 'Todos', en: 'All' }, fWalk: { pt: 'A pé', en: 'Walking' },
  fPhoto: { pt: 'Foto', en: 'Photo' }, fBike: { pt: 'Bike', en: 'Bike' },
  fDay: { pt: 'Dia inteiro', en: 'Full day' },
  upTo:        { pt: 'até', en: 'up to' }, people: { pt: 'pessoas', en: 'people' },
  fromPrice:   { pt: 'a partir de', en: 'from' },
  perPerson:   { pt: 'por pessoa', en: 'per person' },
  perSession:  { pt: 'pela sessão', en: 'per session' },
  soldOut:     { pt: 'Esgotado neste mês', en: 'Sold out this month' },
  emptyFilter: { pt: 'Nada aqui neste filtro. Veja todos os passeios.', en: 'Nothing under this filter. See all tours.' },
  back:        { pt: 'Voltar', en: 'Back' },

  /* página do passeio */
  freeCancel:  { pt: 'Cancelamento grátis até 48h antes', en: 'Free cancellation up to 48h before' },
  whereWeMeet: { pt: 'Onde a gente se encontra', en: 'Where we meet' },
  spotsLeft:   { pt: 'vagas', en: 'spots' },

  /* reserva */
  step1: { pt: '1 de 4 · Escolha a data', en: 'Step 1 of 4 · Pick a date' },
  step2: { pt: '2 de 4 · Quantas pessoas', en: 'Step 2 of 4 · How many people' },
  step3: { pt: '3 de 4 · Seus dados e pagamento', en: 'Step 3 of 4 · Your details and payment' },
  step4: { pt: 'Pronto!', en: 'All set!' },
  pickDate:    { pt: 'Escolha uma data', en: 'Pick a date' },
  pickTime:    { pt: 'Agora escolha o horário', en: 'Now pick a time' },
  noDatesMonth:{ pt: 'Nenhuma data neste mês.', en: 'No dates this month.' },
  /* Sem data, o cliente batia num beco. A propria Melissa escreve nos PDFs
     "entre em contato para consultar as datas" — entao o beco vira conversa. */
  noDatesYet: { pt: 'As saídas deste passeio são em datas selecionadas. Me chame que eu te passo as próximas — e seguro seu lugar.',
                en: 'This tour runs on selected dates. Message me and I will share the next ones — and hold your place.' },
  askDatesBtn:{ pt: 'Perguntar as datas no WhatsApp', en: 'Ask about dates on WhatsApp' },
  waAskDates: { pt: 'Oi Melissa! Vi o passeio {tour} no seu app e queria saber as próximas datas 🙂',
                en: 'Hi Melissa! I saw {tour} on your app and would like to know the next dates 🙂' },
  cont:        { pt: 'Continuar', en: 'Continue' },
  peopleLbl:   { pt: 'Pessoas', en: 'People' },
  /* ---- adulto e crianca (pedido da Melissa, 05/09/2026) ----
     A idade limite vem do passeio, entao o rotulo se monta sozinho e nao
     precisa ser traduzido a cada passeio novo. */
  adultosLbl:  { pt: 'Adultos', en: 'Adults' },
  criancasLbl: { pt: 'Crianças', en: 'Children' },
  ateAnos:     { pt: 'até {n} anos', en: 'up to {n} years' },
  precoCrianca:{ pt: 'criança {idade} · {v}', en: 'child {idade} · {v}' },
  precisaAdulto:{ pt: 'A reserva precisa de pelo menos um adulto.', en: 'A booking needs at least one adult.' },
  linhaAdulto: { pt: '{qtd} × adulto {valor}', en: '{qtd} × adult {valor}' },
  linhaCrianca:{ pt: '{qtd} × criança {valor}', en: '{qtd} × child {valor}' },
  paxComKids:  { pt: '{a} adulto(s) + {c} criança(s)', en: '{a} adult(s) + {c} child(ren)' },
  maxNote:     { pt: 'Este passeio vai até {n} pessoas. Para um grupo maior, me chame no WhatsApp.', en: 'This tour takes up to {n}. For a bigger group, message me.' },
  total:       { pt: 'Total', en: 'Total' },
  haveCoupon:  { pt: 'Tem um cupom?', en: 'Have a coupon?' },
  couponOk:    { pt: 'Cupom {c} aplicado', en: 'Coupon {c} applied' },
  couponBad:   { pt: 'Esse cupom não existe ou já venceu. Confira as letras.', en: "That coupon doesn't exist or has expired. Check the letters." },
  fullName:    { pt: 'Nome completo', en: 'Full name' },
  email:       { pt: 'E-mail', en: 'Email' },
  whatsLbl:    { pt: 'WhatsApp (com DDI)', en: 'WhatsApp (with country code)' },
  whyWhats:    { pt: 'É por aqui que eu te mando o ponto de encontro e aviso se mudar alguma coisa.', en: 'This is how I send you the meeting point and let you know if anything changes.' },
  instaLbl:    { pt: 'Instagram', en: 'Instagram' },
  /* 21/09/2026: entrou uma reserva com nome "Hjhhhjhj" e WhatsApp com "±".
     A Melissa nao tinha como saber quem era. Agora nome e sobrenome de
     verdade, WhatsApp com o codigo do pais, e Instagram obrigatorio. */
  fillAll:     { pt: 'Preencha nome, e-mail, WhatsApp e Instagram.', en: 'Fill in name, email, WhatsApp and Instagram.' },
  badName:     { pt: 'Escreva seu nome e sobrenome.', en: 'Please enter your first and last name.' },
  badWhats:    { pt: 'WhatsApp com o código do país, ex.: +55 11 99999 9999', en: 'WhatsApp with country code, e.g. +44 7700 900000' },
  /* Dizia "o resto sai do mesmo cartao um dia antes": nao ha cartao salvo, e o
     prazo do saldo e o do passeio (30 dias, no Natal), nao a vespera. */
  payFull:     { pt: 'Pagar tudo de uma vez', en: 'Pay in full' },
  payFullSub:  { pt: 'Resolve numa transferência só.', en: 'Settled in a single transfer.' },
  /* Regra da Melissa (03/09/2026): metade agora, metade ate {d} dias antes —
     e a cobranca do saldo chega por e-mail nesse dia, sem ela precisar lembrar. */
  paySplit:    { pt: 'Metade agora, metade até {d} dias antes', en: 'Half now, half up to {d} days before' },
  paySplitSub: { pt: '{half} agora garante a sua vaga. {d} dias antes do passeio eu te mando por e-mail a cobrança do saldo, com Pix e cartão.',
                 en: '{half} now secures your spot. {d} days before the tour I email you the balance request, with Pix and card.' },
  /* O botao dizia "Pagar 390" e nada era cobrado. Reservar e reservar. */
  payBtn:      { pt: 'Confirmar reserva · {v}', en: 'Confirm booking · {v}' },
  payNowBtn:   { pt: 'Confirmar reserva · sinal de {v}', en: 'Confirm booking · {v} deposit' },
  noHidden:    { pt: 'Sem taxa escondida.', en: 'No hidden fees.' },
  payAfter:    { pt: 'Nada é cobrado agora. Na tela seguinte você vê como pagar.',
                 en: 'Nothing is charged now. The next screen shows how to pay.' },
  confirming:  { pt: 'Guardando o seu lugar…', en: 'Holding your spot…' },
  /* Reserva sem pagamento nao e reserva (regra da Melissa, 03/09/2026).
     A tela nao pode dizer "esta reservado" antes de o dinheiro entrar. */
  /* Reservou tem que pagar (regra da Melissa, 21/09/2026). A tela diz ate
     quando a vaga esta segurada — e que depois disso ela e cancelada. */
  /* Sem pagamento nao e reserva — e PEDIDO, e nao segura vaga (regra da
     Melissa, 21/09/2026). A tela tem que dizer isso sem rodeio. */
  booked:      { pt: 'Falta o pagamento para reservar.', en: 'Pay to complete your booking.' },
  sentAll:     { pt: 'Sua vaga só fica reservada quando o pagamento entrar — cartão ou Pix. Até lá o lugar continua livre para outras pessoas. Este pedido vale até {h}. Guarde o código abaixo.',
                 en: 'Your spot is only booked once the payment arrives — card or Pix. Until then the seat stays open to others. This request is valid until {h}. Keep the code below.' },
  sentAllVelho2:{ pt: 'Pague até lá — cartão ou Pix — para garantir. Se o pagamento não entrar, a reserva é cancelada automaticamente e a vaga volta a ficar livre. Guarde o código abaixo.',
                 en: 'Pay by then — card or Pix — to secure it. If the payment does not arrive, the booking is cancelled automatically and the spot is released. Keep the code below.' },
  sentAllVelho:{ pt: 'Sua vaga fica garantida quando o pagamento (ou o sinal) entrar — aí você recebe um e-mail de confirmação. Guarde o código abaixo.',
                 en: 'Your spot is secured once the payment (or the deposit) arrives — then you get a confirmation email. Keep the code below.' },
  yourCode:    { pt: 'Seu código', en: 'Your code' },
  /* Nao ha cartao salvo: ninguem "cobra" sozinho. Ela avisa e a pessoa paga. */
  balanceNote: { pt: 'O saldo de {v}: em {d} eu te mando a cobrança por e-mail, com Pix e cartão.',
                 en: 'The remaining {v}: on {d} I email you the balance request, with Pix and card.' },
  /* Reserva em cima da hora: o prazo de {balanceDays} dias ja passou. Mostrar
     uma data no passado como prazo e pior do que nao mostrar data nenhuma. */
  balanceSoon: { pt: 'O saldo de {v} eu combino com você antes do passeio.',
                 en: 'We settle the remaining {v} before the tour.' },

  /* ---- como pagar ---- */
  howPay:      { pt: 'Como pagar', en: 'How to pay' },
  howPayNow:   { pt: 'Para garantir a sua vaga', en: 'To secure your spot' },
  howPayNone:  { pt: 'Eu te passo os dados de pagamento no WhatsApp, junto com a confirmação.',
                 en: 'I will send you the payment details on WhatsApp, along with the confirmation.' },
  pixLbl:      { pt: 'Pix (chave)', en: 'Pix key' },
  ibanLbl:     { pt: 'Transferência (IBAN)', en: 'Bank transfer (IBAN)' },
  inNameOf:    { pt: 'em nome de', en: 'in the name of' },
  copyBtn:     { pt: 'Copiar', en: 'Copy' },
  copiedOk:    { pt: 'Copiado', en: 'Copied' },
  payProof:    { pt: 'Pagou por Pix? Me manda o comprovante no WhatsApp — eu registro e você recebe o e-mail de confirmação. No cartão, a confirmação é automática.',
                 en: 'Paid by Pix? Send me the receipt on WhatsApp — I record it and you get the confirmation email. By card, confirmation is automatic.' },
  waitingPay:  { pt: 'Aguardando pagamento · {v}', en: 'Awaiting payment · {v}' },
  /* ---- situacao do pagamento, sempre com a conta inteira ----
     Antes a etiqueta de atraso mostrava so os dias, sem dizer se tinha
     entrado alguma coisa. A Melissa nao conseguia saber, olhando a lista,
     quem pagou metade e quem nao pagou nada. */
  stPago:      { pt: 'Pago', en: 'Paid' },
  stEsperando: { pt: 'Aguardando pagamento · vaga não garantida', en: 'Awaiting payment · spot not secured' },
  stPedido:    { pt: 'Pedido · não ocupa vaga · vale até {h}', en: 'Request · no seat held · valid until {h}' },
  stPedidoVenc:{ pt: 'Pedido vencido · some na próxima rodada', en: 'Request expired · removed on the next run' },
  stCancelPrazo:{ pt: 'Pedido descartado · não pagou', en: 'Request dropped · did not pay' },
  gotPedido:   { pt: 'Recebi · vira reserva', en: 'Received · book it' },
  /* ajuste do prazo */
  admHoras:    { pt: 'Pedido sem pagamento some depois de (horas)', en: 'Unpaid request is dropped after (hours)' },
  admHorasWhy: { pt: 'Reserva do site só vale com pagamento: até o dinheiro entrar é um pedido, e não ocupa vaga. Passado esse tempo sem nada — cartão, ou Pix que você marcou "Recebi" — o robô descarta o pedido e te avisa.',
                 en: 'The spot is held for this long. If nothing arrives — card, or Pix you marked "Received" — the robot cancels it and the seat is released. You get an email when that happens.' },
  stSinal:     { pt: 'Sinal recebido · vaga garantida', en: 'Deposit received · spot secured' },
  stAtrasado:  { pt: 'Atrasado há {n} dias', en: '{n} days late' },
  stDeTotal:   { pt: '{pago} de {total}', en: '{pago} of {total}' },
  stFalta:     { pt: 'falta {v}', en: '{v} to go' },
  stAte:       { pt: 'até {d}', en: 'by {d}' },
  /* ---- caixa de datas do editor ----
     Os tres campos da data avulsa nao tinham rotulo: o "7" na tela era
     "vagas", mas nada dizia isso. E a repeticao semanal ocupava o topo
     sendo o caso raro — os passeios dela sao em datas escolhidas. */
  dtMarcadas:  { pt: 'Datas já marcadas', en: 'Dates already set' },
  dtNenhuma:   { pt: 'Nenhuma data ainda. Adicione a primeira abaixo.',
                 en: 'No dates yet. Add the first one below.' },
  dtAdicionar: { pt: 'Adicionar uma data', en: 'Add a date' },
  dtDia:       { pt: 'Dia', en: 'Day' },
  dtHora:      { pt: 'Horário', en: 'Time' },
  dtVagas:     { pt: 'Vagas', en: 'Seats' },
  dtBotao:     { pt: '+ Adicionar data', en: '+ Add date' },
  dtRepetir:   { pt: 'Repetir toda semana', en: 'Repeat every week' },
  dtRepetirOpc:{ pt: 'Opcional. Só para passeios que saem sempre nos mesmos dias da semana.',
                 en: 'Optional. Only for tours that run on the same weekdays every week.' },
  dtEscolhaDia:{ pt: 'Em quais dias da semana?', en: 'On which weekdays?' },
  dtPeriodo:   { pt: 'Durante que período?', en: 'For how long?' },
  /* ---- ingles automatico ---- */
  enAuto:      { pt: 'Escreva só em português. O inglês é traduzido sozinho quando você salva.',
                 en: 'Write in Portuguese only. English is translated automatically when you save.' },
  enVer:       { pt: 'Ver e ajustar o inglês', en: 'View and edit the English' },
  enTraduzindo:{ pt: 'Traduzindo para o inglês…', en: 'Translating to English…' },
  enPronto:    { pt: 'Inglês traduzido', en: 'English translated' },
  /* O minimo dela ("nao saio com menos de 3") e informacao, nao trava:
     antes um casal simplesmente nao conseguia reservar. */
  minAviso:    { pt: 'A saída acontece a partir de {n} pessoas. Pode reservar — eu aviso se faltar gente.',
                 en: 'The tour runs from {n} people. Go ahead and book — I will let you know if we are short.' },
  linhaPreco:  { pt: '{qtd} × {valor}', en: '{qtd} × {valor}' },
  /* ---- lancar reserva na mao ----
     Muita gente fecha por WhatsApp, no Instagram ou pessoalmente. Sem isto
     essas reservas ficam fora do app: a agenda mente e o caixa tambem. */
  novaRes:     { pt: '+ Lançar reserva', en: '+ Add booking' },
  novaResTit:  { pt: 'Reserva fechada fora do app', en: 'Booking made outside the app' },
  novaResSub:  { pt: 'Quem fechou por WhatsApp, Instagram ou pessoalmente entra aqui — e passa a contar na agenda e no caixa.',
                 en: 'Anyone who booked via WhatsApp, Instagram or in person goes here — and starts counting in your calendar and cash.' },
  nrPasseio:   { pt: 'Qual passeio', en: 'Which tour' },
  nrData:      { pt: 'Data', en: 'Date' },
  nrHora:      { pt: 'Horário', en: 'Time' },
  nrPessoas:   { pt: 'Pessoas', en: 'People' },
  nrCriancas:  { pt: 'Dessas, crianças', en: 'Of those, children' },
  /* O horario da reserva lancada a mao TEM que ser o de uma saida publicada.
     Em 06/09/2026 ela lancou 4 pessoas as 09:00 num dia cuja saida e
     "10:00 as 18h": a reserva entrou, mas nao tirou vaga nenhuma daquela
     saida, e o site continuou oferecendo 7 lugares. Agora e uma lista. */
  nrSemSaida:  { pt: 'Este dia não tem saída publicada. A reserva vai ser salva, mas não vai tirar vaga de nenhuma saída — publique a data no passeio se quiser que ela conte.',
                 en: 'This day has no published departure. The booking will be saved, but it will not take a seat from any departure — publish the date on the tour if you want it to count.' },
  nrNome:      { pt: 'Nome', en: 'Name' },
  nrWhats:     { pt: 'WhatsApp', en: 'WhatsApp' },
  nrEmail:     { pt: 'E-mail (se tiver)', en: 'Email (if any)' },
  nrValor:     { pt: 'Valor total (€)', en: 'Total (€)' },
  nrValorAuto: { pt: 'Calculado pelo preço do passeio. Pode mudar se você combinou outro valor.',
                 en: 'Worked out from the tour price. Change it if you agreed something else.' },
  nrRecebido:  { pt: 'Já recebeu quanto? (€)', en: 'How much have you received? (€)' },
  nrComo:      { pt: 'Como recebeu', en: 'How you received it' },
  nrNada:      { pt: 'Ainda não recebi nada', en: 'Nothing received yet' },
  nrSalvar:    { pt: 'Lançar reserva', en: 'Add booking' },
  nrFeita:     { pt: 'Reserva lançada', en: 'Booking added' },
  nrFaltaNome: { pt: 'Escreva o nome da pessoa.', en: 'Write the person name.' },
  nrFaltaData: { pt: 'Escolha a data.', en: 'Pick the date.' },
  nrSemVaga:   { pt: 'Não cabe: só restam {n} vagas nessa saída.', en: 'Does not fit: only {n} seats left on that departure.' },
  /* ---- extrato separado ----
     O que entra na conta europeia vai para o contador na Franca. Pix cai no
     Brasil e nao entra nessa contabilidade. Separado, ela manda um so. */
  exEuropa:    { pt: 'Conta europeia · vai para o contador', en: 'European account · goes to the accountant' },
  exBrasil:    { pt: 'Pix Brasil · fora da contabilidade francesa', en: 'Pix Brazil · outside the French books' },
  exRegra:     { pt: 'Pix entra como Brasil. Dinheiro, transferência e cartão entram como conta europeia.',
                 en: 'Pix counts as Brazil. Cash, transfer and card count as the European account.' },
  exNadaEuro:  { pt: 'Nada recebido em conta europeia neste período.', en: 'Nothing received in the European account for this period.' },
  exNadaBr:    { pt: 'Nenhum Pix neste período.', en: 'No Pix in this period.' },
  exCsvCont:   { pt: 'CSV do contador', en: 'Accountant CSV' },
  exCsvTudo:   { pt: 'CSV completo', en: 'Full CSV' },
  exTotalGeral:{ pt: 'Total recebido no período', en: 'Total received in the period' },
  /* ---- tema claro / escuro ---- */
  temaTit:     { pt: 'Aparência', en: 'Appearance' },
  temaHelp:    { pt: 'Vale para você e para quem abrir o app. No automático, cada pessoa vê conforme o próprio aparelho.',
                 en: 'Applies to you and to anyone opening the app. On automatic, each person sees it according to their own device.' },
  temaAuto:    { pt: 'Automático', en: 'Automatic' },
  temaClaro:   { pt: 'Claro', en: 'Light' },
  temaEscuro:  { pt: 'Escuro', en: 'Dark' },
  temaSalvo:   { pt: 'Aparência salva', en: 'Appearance saved' },
  temaAutoSub: { pt: 'Segue o aparelho de quem abrir', en: 'Follows each device' },
  temaClaroSub:{ pt: 'Sempre claro', en: 'Always light' },
  temaEscuroSub:{ pt: 'Sempre escuro', en: 'Always dark' },
  /* ---- puxar tudo de novo ---- */
  ressyncTit:  { pt: 'O app está mostrando algo errado?', en: 'Is the app showing something wrong?' },
  ressyncHelp: { pt: 'Apaga o que está guardado neste aparelho e busca tudo de novo do servidor. Seus passeios e reservas não se perdem — eles ficam no servidor, não aqui.',
                 en: 'Clears what is stored on this device and fetches everything again from the server. Your tours and bookings are not lost — they live on the server, not here.' },
  ressyncBtn:  { pt: 'Puxar tudo do servidor', en: 'Fetch everything from the server' },
  /* ---- erros de login em portugues, na tela, sem sumir ----
     Antes o motivo aparecia num aviso passageiro e em ingles cru
     ("Invalid login credentials"). Quem tentava entrar nao via por que falhou. */
  lgErrSenha:  { pt: 'E-mail ou senha não conferem. Confira e tente de novo.',
                 en: 'Email or password do not match. Check and try again.' },
  lgErrConfirm:{ pt: 'Falta confirmar o e-mail. Procure a mensagem de confirmação na sua caixa de entrada.',
                 en: 'You still need to confirm your email. Look for the confirmation message in your inbox.' },
  lgErrMuitas: { pt: 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.',
                 en: 'Too many attempts in a row. Wait a few minutes and try again.' },
  lgErrRede:   { pt: 'Não consegui falar com o servidor. Verifique sua internet.',
                 en: 'Could not reach the server. Check your connection.' },
  lgEsqueci:   { pt: 'Se não lembra a senha, use "Esqueci minha senha" aqui embaixo.',
                 en: 'If you do not remember it, use "I forgot my password" below.' },
  /* ---- backup ----
     O dado dela vive num servidor so. Sem uma copia fora dele, um problema
     de conta apaga o negocio dela. Isto nao substitui backup automatico,
     mas tira o "copia unica". */
  bkpTit:      { pt: 'Backup dos seus dados', en: 'Back up your data' },
  bkpHelp:     { pt: 'Baixa tudo para o seu computador: clientes, reservas, pagamentos, passeios e datas. Guarde numa pasta sua. Faça isso uma vez por semana na temporada.',
                 en: 'Downloads everything to your computer: clients, bookings, payments, tours and dates. Keep it in your own folder. Do this weekly during the season.' },
  bkpTudo:     { pt: 'Baixar tudo (arquivo de segurança)', en: 'Download everything (safety file)' },
  bkpClientes: { pt: 'Baixar clientes e reservas (planilha)', en: 'Download clients and bookings (spreadsheet)' },
  bkpFeito:    { pt: 'Backup baixado — guarde numa pasta sua', en: 'Backup downloaded — keep it in your own folder' },
  bkpVazio:    { pt: 'Ainda não há nada para baixar.', en: 'Nothing to download yet.' },
  bkpUltimo:   { pt: 'Último backup: {d}', en: 'Last backup: {d}' },
  bkpNunca:    { pt: 'Você ainda não fez nenhum backup.', en: 'You have not made a backup yet.' },
  ressyncPerg: { pt: 'Buscar tudo de novo do servidor? Nada é apagado no servidor.',
                 en: 'Fetch everything from the server again? Nothing is deleted on the server.' },
  enFalhou:    { pt: 'Não consegui traduzir agora — o inglês anterior foi mantido. Salvo assim mesmo?',
                 en: 'Could not translate right now — the previous English was kept. Save anyway?' },
  addCal:      { pt: 'Colocar na agenda Google', en: 'Add to Google Calendar' },
  msgMelissa:  { pt: 'Falar com a Melissa', en: 'Message Melissa' },
  bookAgain:   { pt: 'Fazer outra reserva', en: 'Book again' },
  lastSpotGone:{ pt: 'Alguém pegou a última vaga enquanto você preenchia. Escolha outro horário.', en: 'Someone just took the last spot. Pick another time.' },

  /* ADM comum */
  admToday:   { pt: 'Hoje', en: 'Today' },
  admTours:   { pt: 'Meus passeios', en: 'My tours' },
  admBookings:{ pt: 'Reservas', en: 'Bookings' },
  admMoney:   { pt: 'Extrato', en: 'Statement' },
  admCoupons: { pt: 'Cupons e brindes', en: 'Coupons & gifts' },
  admSettings:{ pt: 'Ajustes', en: 'Settings' },
  goodMorning:{ pt: 'Bom dia, Melissa', en: 'Good morning, Melissa' },
  noDepToday: { pt: 'Hoje você não tem saída. Bom descanso.', en: 'No departures today. Enjoy the break.' },
  viewSite:   { pt: 'Ver meu site', en: 'View my site' },
  exit:       { pt: 'Sair', en: 'Sign out' },

  /* passeios ADM */
  emptyTours:  { pt: 'Você ainda não tem passeios. Crie o primeiro e ele já aparece no seu site — leva uns 3 minutos.', en: 'No tours yet. Create your first one and it goes live on your site — takes about 3 minutes.' },
  newTour:     { pt: '+ Novo passeio', en: '+ New tour' },
  firstTour:   { pt: 'Criar meu primeiro passeio', en: 'Create my first tour' },
  duplicate:   { pt: 'Duplicar', en: 'Duplicate' },
  duplicated:  { pt: 'Copiei "{n}". Mude o que precisar e publique.', en: 'Copied "{n}". Change what you need and publish.' },
  live:        { pt: 'No ar', en: 'Live' },
  draft:       { pt: 'Rascunho — só você vê', en: 'Draft — only you see it' },
  seasonal:    { pt: 'Sazonal', en: 'Seasonal' },
  published:   { pt: 'No ar. Já dá para reservar.', en: 'Live. People can book now.' },
  unpublished: { pt: 'Fora do ar. Ninguém consegue reservar.', en: 'Offline. Nobody can book.' },
  edit:        { pt: 'Editar', en: 'Edit' },
  tType:    { pt: 'Que tipo é?', en: 'What kind is it?' },
  tWalk: { pt: 'A pé', en: 'Walking' }, tPhotoT: { pt: 'Photo tour', en: 'Photo tour' },
  tSession: { pt: 'Sessão de foto', en: 'Photo session' }, tBike: { pt: 'Bike', en: 'Bike' },
  tDay: { pt: 'Dia inteiro, de van', en: 'Full day, by van' },
  admPay:     { pt: 'Como você recebe', en: 'How you get paid' },
  admPayHelp: { pt: 'Isto aparece para o cliente logo depois da reserva. Deixe em branco o que você não usa — o que estiver vazio simplesmente não aparece.',
                en: 'This is shown to the client right after booking. Leave blank whatever you do not use — empty fields are not shown.' },
  admPixKey:  { pt: 'Chave Pix · é só isto que o Pix precisa', en: 'Pix key · this is all Pix needs' },
  admPixName: { pt: 'Nome no Pix', en: 'Pix account name' },
  admPixCity: { pt: 'Cidade da conta', en: 'Account city' },
  admPixHelp: { pt: 'Nome e cidade são opcionais: quem paga vê o titular real que o banco resolve pela sua chave. Se preencher, use sem acento.',
                en: 'Name and city must match your bank account — the payer bank checks them. No accents.' },
  admCard:     { pt: 'Aceitar cartão (Stripe)', en: 'Accept card (Stripe)' },
  admCardHelp: { pt: 'O cliente paga com cartão na hora, direto na sua conta Stripe. O app calcula o valor sozinho e registra o pagamento quando ele cai.',
                 en: 'The client pays by card on the spot, straight into your Stripe account. The app works out the amount and records the payment when it lands.' },
  admCardNota: { pt: 'O cartão não passa pelo app: o cliente paga na página do Stripe. Você não guarda número de cartão nenhum.',
                 en: 'The card never touches the app: the client pays on Stripe\'s page. You never store card numbers.' },
  /* ---- cartao pelo Stripe ---- */
  cardPagar: { pt: 'Pagar {v} com cartão', en: 'Pay {v} by card' },
  cardComo:  { pt: 'Você vai para a página segura do Stripe. O cartão não passa por aqui.',
               en: 'You are taken to Stripe\'s secure page. The card never touches this site.' },
  cardTit:   { pt: 'Pagar no cartão', en: 'Pay by card' },
  cardIndo:  { pt: 'Abrindo o pagamento…', en: 'Opening payment…' },
  cardErro:  { pt: 'Não consegui abrir o pagamento. Tente o Pix ou fale comigo.',
               en: 'Could not open the payment. Try Pix or get in touch.' },
  pgConferindo: { pt: 'Conferindo seu pagamento…', en: 'Checking your payment…' },
  pgEspere:     { pt: 'Um instante, estou perguntando ao banco.', en: 'One moment, asking the bank.' },
  pgOkTit:      { pt: 'Pagamento confirmado', en: 'Payment confirmed' },
  pgOk:         { pt: 'Recebemos seu pagamento. Agora sim: sua reserva <b>{code}</b> está feita e a vaga é sua — a Melissa já foi avisada.',
                  en: 'We received your payment. Your booking <b>{code}</b> is secured — Melissa has been notified.' },
  pgDuvidaTit:  { pt: 'Ainda não consegui confirmar', en: 'Could not confirm yet' },
  pgDuvida:     { pt: 'Se o valor saiu do seu cartão, está tudo certo — às vezes o banco demora alguns minutos. Guarde o código <b>{code}</b> e, se quiser, fale com a Melissa.',
                  en: 'If your card was charged, you are fine — banks sometimes take a few minutes. Keep the code <b>{code}</b> and reach out to Melissa if you like.' },
  backTours:    { pt: '← Ver os passeios', en: '← See the tours' },
  /* link da cobranca do saldo (#/pagar/<id>), que chega no e-mail */
  pgAbrindo:    { pt: 'Abrindo o pagamento seguro…', en: 'Opening secure payment…' },
  pgSaldoErro:  { pt: 'Não consegui abrir o pagamento agora. Tente de novo em instantes ou fale comigo no', en: 'Could not open the payment right now. Try again shortly or message me on' },
  pgSaldoTit:   { pt: 'Pagar o saldo da sua reserva', en: 'Pay your booking balance' },
  pgSaldoNow:   { pt: 'Falta pagar', en: 'Remaining to pay' },
  dateFull:     { pt: 'lotado', en: 'full' },
  /* ---- cobranca por Pix na tela do cliente ---- */
  pixTit:      { pt: 'Pagar por Pix', en: 'Pay with Pix' },
  /* O valor em real vai DENTRO do codigo: sem ele o banco pergunta quanto e
     e o cliente nao sabe — foi o que travou a primeira venda (07/09/2026). */
  pixValor:    { pt: '{brl} · equivale a {eur}', en: '{brl} · equals {eur}' },
  pixComo:     { pt: 'No computador, aponte a câmera do celular para o código acima. No celular, copie e cole no seu banco em "Pix Copia e Cola". O valor já vai junto — você não digita nada.',
                 en: 'On a computer, point your phone camera at the code above. On a phone, copy and paste it into your bank under "Pix Copia e Cola". The amount is already included.' },
  /* Sem cotacao o codigo sai sem valor. Dizer isso e melhor que deixar a
     pessoa parada no banco sem saber quanto pagar. */
  /* De onde saiu o numero. A Melissa pediu (07/09/2026) e tem razao:
     ninguem aceita um valor em real sem saber de onde veio, e dizer a fonte
     evita a conversa de "por que essa cotacao?" no meio da venda.
     So diz "Banco Central Europeu" quando e de fato a cotacao crua dele —
     com margem por cima, vira "cambio usado", que e a verdade. */
  pixFonte:    { pt: 'Câmbio do Banco Central Europeu de hoje · 1 € = R$ {taxa}',
                 en: 'European Central Bank rate today · 1 € = R$ {taxa}' },
  pixFonteDela:{ pt: 'Câmbio usado · 1 € = R$ {taxa}',
                 en: 'Rate used · 1 € = R$ {taxa}' },
  pixSemValor: { pt: 'Este código vai sem o valor. Me chame no WhatsApp que eu passo o valor exato em reais.',
                 en: 'This code has no amount. Message me on WhatsApp and I will send you the exact amount in reais.' },
  pixCopiar:   { pt: 'Copiar código Pix', en: 'Copy Pix code' },
  pixCopiado:  { pt: 'Código copiado', en: 'Code copied' },
  pixDepois:   { pt: 'Depois de pagar, me manda o comprovante no WhatsApp — eu confirmo na hora.',
                 en: 'After paying, send me the receipt on WhatsApp and I will confirm right away.' },
  /* ---- cotacao do Pix (07/09/2026) ---- */
  admFxTit:   { pt: 'O valor do Pix em reais', en: 'The Pix amount in reais' },
  admFxHelp:  { pt: 'O Pix só existe em real, então o código precisa levar o valor convertido — senão o banco pergunta quanto é e o cliente não sabe. A cotação vem do Banco Central Europeu e atualiza sozinha.',
                en: 'Pix only works in reais, so the code must carry the converted amount — otherwise the bank asks how much and the client has no idea. The rate comes from the European Central Bank and updates on its own.' },
  admFxTaxa:  { pt: 'Fixar a cotação (R$ por € 1)', en: 'Fix the rate (R$ per € 1)' },
  admFxTaxaWhy:{ pt: 'Deixe em branco para usar a cotação do dia. Preencha só se você combinou um câmbio com o cliente e não quer que o número mude.',
                 en: 'Leave blank to use the rate of the day. Fill it only if you agreed a rate with the client and do not want the number to move.' },
  admFxMargem:{ pt: 'Margem sobre a cotação (%)', en: 'Margin over the rate (%)' },
  admFxMargemWhy:{ pt: 'Deixe em zero para cobrar a cotação limpa — é o número que bate com o banco do cliente. Suba só se quiser cobrir o spread da conversão.',
                   en: 'Leave at zero to charge the clean rate — that is the number that matches the client\'s bank. Raise it only to cover the conversion spread.' },
  fxResumo:   { pt: 'Hoje 1 € = R$ {taxa}. Com isso, {eur} sai a {brl}.',
                en: 'Today 1 € = R$ {taxa}. With this, {eur} comes to {brl}.' },
  fxFixada:   { pt: 'Cotação fixada por você: 1 € = R$ {taxa}. {eur} sai a {brl}.',
                en: 'Rate fixed by you: 1 € = R$ {taxa}. {eur} comes to {brl}.' },
  fxSemCotacao:{ pt: '⚠ Sem cotação agora — o código Pix vai sair SEM valor e o cliente não vai saber quanto pagar. Fixe uma cotação no campo acima.',
                 en: '⚠ No rate right now — the Pix code will go out WITHOUT an amount and the client will not know how much to pay. Fix a rate in the field above.' },
  fxVelha:    { pt: 'cotação de antes, a rede não respondeu', en: 'older rate, the network did not respond' },
  admIban:    { pt: 'IBAN', en: 'IBAN' },
  admIbanName:{ pt: 'Nome na conta', en: 'Account holder' },
  admPayNote: { pt: 'Recado sobre o pagamento (opcional)', en: 'Note about payment (optional)' },
  admHome:     { pt: 'Sua primeira tela', en: 'Your first screen' },
  admHomeHelp: { pt: 'É o que a pessoa vê ao abrir o app. A foto fica atrás do seu logotipo.',
                 en: 'This is what people see when they open the app. The photo sits behind your logo.' },
  admHomePhoto:{ pt: 'Foto de fundo', en: 'Background photo' },
  admHomeText: { pt: 'Frase de apresentação', en: 'Intro line' },
  homeSaved:   { pt: 'Primeira tela salva', en: 'Home screen saved' },
  payFieldsSaved: { pt: 'Dados de pagamento salvos', en: 'Payment details saved' },
  /* ---- aviso por e-mail de reserva nova ---- */
  admAviso:     { pt: 'Aviso de reserva nova', en: 'New booking alert' },
  /* A Melissa perguntou se isto precisa, ja que o Stripe avisa. Precisa:
     o Stripe so avisa cartao. Pix e reserva ainda sem pagamento so chegam aqui. */
  admAvisoHelp: { pt: 'Quando alguém reservar pelo site, chega um e-mail aqui com o passeio, a data, quantas pessoas e o contato. Precisa mesmo: o Stripe só avisa quando pagam com cartão — reserva por Pix, ou ainda sem pagamento, só chega por este aviso. É só responder o e-mail que a resposta vai direto para o cliente.',
                  en: 'When someone books on the site, an email lands here with the tour, date, number of people and their contact. You do need it: Stripe only notifies card payments — a Pix booking, or one not paid yet, only reaches you here. Just hit reply and it goes straight to the client.' },
  admAvisoMail: { pt: 'Seu e-mail', en: 'Your email' },
  admAvisoNota: { pt: 'O aviso é conferido a cada meia hora, não na hora exata da reserva. A reserva em si aparece no painel na mesma hora.',
                  en: 'Alerts are checked every half hour, not the instant a booking happens. The booking itself shows up in the panel immediately.' },
  admAvisoBad:  { pt: 'Isso não parece um e-mail', en: 'That does not look like an email' },
  admAvisoSaved:{ pt: 'E-mail de aviso salvo', en: 'Alert email saved' },
  /* ---- e-mail para o cliente ---- */
  admCli:     { pt: 'Mandar a confirmação por e-mail quando o pagamento entrar',
                en: 'Email the confirmation once the payment arrives' },
  admCliHelp: { pt: 'O cliente recebe UMA mensagem, e só quando pagou. Cartão: o Stripe registra e a confirmação sai sozinha. Pix: quando você tocar "Recebi" na reserva, a confirmação sai sozinha. Em até 30 minutos.',
                en: 'The client gets ONE message, and only once they have paid. Card: Stripe records it and the confirmation goes out on its own. Pix: when you tap "Received" on the booking, the confirmation goes out on its own. Within 30 minutes.' },
  admCliNota: { pt: 'Quem fez o pedido e não pagou não recebe nada — não é reserva e não ocupa vaga.',
                en: 'Whoever booked and did not pay gets nothing — the spot is not secured.' },
  confClienteFeito: { pt: 'confirmação automática por e-mail', en: 'automatic email confirmation' },
  /* ---- apagar reserva (pedido da Melissa, 03/09/2026) ----
     Ela precisa tirar do painel a reserva de teste, a duplicada e a que o
     cliente desmarcou. Sao duas coisas diferentes, e a diferenca importa:
     CANCELAR guarda o registro e libera a vaga; APAGAR nao deixa rastro. */
  apagarX:      { pt: 'Apagar reserva', en: 'Delete booking' },
  apagarTit:    { pt: 'O que fazer com esta reserva?', en: 'What to do with this booking?' },
  soCancelar:   { pt: 'Só cancelar', en: 'Just cancel' },
  apagarDeVez:  { pt: 'Apagar de vez', en: 'Delete for good' },
  cancelarPerg: { pt: 'Cancelar a reserva de {nome} ({code})?\n\nA vaga volta a ficar livre e a reserva continua na lista, marcada como cancelada.',
                  en: 'Cancel {nome}\'s booking ({code})?\n\nThe seat is freed and the booking stays in the list, marked as cancelled.' },
  cancelarOk:   { pt: 'Reserva cancelada. A vaga está livre de novo.', en: 'Booking cancelled. The seat is free again.' },
  /* mudar a data de uma reserva e a conta de lugares de cada data (v1.64.9) */
  mudarData:    { pt: 'Mudar data', en: 'Change date' },
  mudarTit:     { pt: 'Mudar para:', en: 'Move to:' },
  mudarOk:      { pt: 'Mudar', en: 'Move' },
  mudarSemSaida:{ pt: 'Este passeio não tem outra data publicada. Abra a data nova no passeio primeiro.', en: 'This tour has no other published date. Add the new date to the tour first.' },
  mudarLotaPerg:{ pt: 'Essa data tem {n} vagas livres e a reserva é de {p} pessoas.\n\nMudar mesmo assim? Depois aumente os lugares dessa data no passeio.',
                  en: 'That date has {n} free spots and the booking is for {p} people.\n\nMove anyway? Then raise the seats of that date in the tour.' },
  mudarPerg:    { pt: 'Mudar a reserva de {nome}\nde {de}\npara {para}?\n\nO valor e os pagamentos continuam iguais. As vagas das duas datas se acertam sozinhas.',
                  en: 'Move {nome}\'s booking\nfrom {de}\nto {para}?\n\nPrice and payments stay the same. Seats on both dates adjust by themselves.' },
  mudarFeito:   { pt: 'Reserva mudada para {quando}. As vagas já foram acertadas.', en: 'Booking moved to {quando}. Seats are already adjusted.' },
  semSaidaAviso:{ pt: 'Esse dia não tem mais saída: a reserva não está tirando vaga. Use “Mudar data”.', en: 'There is no departure on this day any more: this booking is not taking seats. Use “Change date”.' },
  depLugares:   { pt: 'Lugares', en: 'Seats' },
  depLugaresPerg:{ pt: 'Quantos lugares tem, no total, a saída de {quando}?\n(Conte também os que já estão reservados.)', en: 'How many seats in total on {quando}?\n(Include those already booked.)' },
  depLugaresRuim:{ pt: 'Escreva o número de lugares.', en: 'Type the number of seats.' },
  depLugaresPouco:{ pt: 'Já há {res} pessoas reservadas nessa data. O total não pode ser menor que isso.', en: 'There are already {res} people booked on that date. The total cannot be lower.' },
  depTirarPerg: { pt: 'Há {res} pessoas com reserva em {quando}.\n\nSe você tirar a data, a reserva continua na lista, mas sem data: mude a data dela em Reservas → “Mudar data”.\n\nTirar a data mesmo assim?',
                  en: 'There are {res} people booked on {quando}.\n\nIf you remove the date the booking stays in the list, but with no date: move it in Bookings → “Change date”.\n\nRemove the date anyway?' },
  apagarPerg:   { pt: 'Apagar de vez a reserva de {nome} ({code})?\n\nEla some da lista, da agenda e dos relatórios, em todos os seus aparelhos. Não tem como desfazer.',
                  en: 'Delete {nome}\'s booking ({code}) for good?\n\nIt disappears from the list, the calendar and the reports, on all your devices. This cannot be undone.' },
  apagarDinheiro:{ pt: '\n\nATENÇÃO: esta reserva tem {v} registrado como recebido. Esse valor sai do extrato junto.',
                   en: '\n\nWARNING: this booking has {v} recorded as received. That amount leaves your statement too.' },
  apagarFeito:  { pt: 'Reserva apagada.', en: 'Booking deleted.' },
  apagarErro:   { pt: 'Não consegui apagar — o banco recusou. Nada foi perdido: a reserva continua aí. Fale com o Eugênio.',
                  en: 'Could not delete — the database refused. Nothing was lost: the booking is still there. Talk to Eugênio.' },
  apagarSemRede:{ pt: 'Sem internet agora. A reserva continua aí — tente de novo quando a rede voltar.',
                  en: 'No internet right now. The booking is still there — try again when you are back online.' },
  apagando:     { pt: 'Apagando…', en: 'Deleting…' },
  /* ---- o que o cliente recebe, editavel por ela ---- */
  emConfTit:    { pt: '1. Confirmação — sai sozinha quando o pagamento entra', en: '1. Confirmation — goes out on its own once the payment arrives' },
  emConfQuando: { pt: 'Cartão pelo Stripe, ou Pix que você marcou "Recebi". É o único e-mail que o cliente recebe: diz que a vaga está garantida.',
                  en: 'Card via Stripe, or Pix you marked as "Received". The only email the client gets: it says the spot is secured.' },
  emSaldoNota:  { pt: '— se ainda faltar saldo: quanto falta e em que dia chega a cobrança —',
                  en: '— if there is still a balance: how much and on which day the request arrives —' },
  emSaldoTit:   { pt: '2. Cobrança do saldo — sai sozinha 30 dias antes do passeio', en: '2. Balance request — goes out on its own 30 days before the tour' },
  emSaldoQuando:{ pt: 'Só para quem pagou metade. Diz quanto falta e traz o Pix e o link para pagar com cartão. Texto fixo, não precisa mexer.',
                  en: 'Only for those who paid half. Says how much is left and brings the Pix code and the card link. Fixed text, nothing to edit.' },
  emOla:    { pt: '“Olá, [nome do cliente]!”', en: '“Hello, [client name]!”' },
  emIntro:  { pt: 'Sua abertura', en: 'Your opening line' },
  emDados:  { pt: '— passeio, data, pessoas, total, código, ponto de encontro —',
              en: '— tour, date, people, total, code, meeting point —' },
  emPS:     { pt: 'Seu recado final', en: 'Your closing note' },
  emPSex:   { pt: 'ex.: Leve sapato confortável e uma jaqueta — o dia é frio lá em cima.',
              en: 'e.g. Bring comfortable shoes and a jacket.' },
  emPSexEn: { pt: 'ex.: Bring comfortable shoes and a warm jacket.',
              en: 'e.g. Bring comfortable shoes and a warm jacket.' },
  emAssina: { pt: '“Melissa Hallais · Voyages & Images · Guia credenciada · Colmar, Alsácia”',
              en: '“Melissa Hallais · Voyages & Images · Licensed guide · Colmar, Alsace”' },
  emVazio:  { pt: 'Deixe em branco para usar o texto padrão. O que você escrever aqui aparece no e-mail exatamente assim.',
              en: 'Leave blank to use the default text. What you write here appears in the email exactly as typed.' },
  emConfIntroPad:   { pt: 'Seu pagamento foi recebido e sua vaga está garantida. Nos vemos em breve!',
                      en: 'Seu pagamento foi recebido e sua vaga está garantida. Nos vemos em breve!' },
  emConfIntroPadEn: { pt: 'Your payment has arrived and your place is secured. See you soon!',
                      en: 'Your payment has arrived and your place is secured. See you soon!' },
  tRegion:  { pt: 'Onde acontece?', en: 'Where is it?' },
  alsace: { pt: 'Alsácia', en: 'Alsace' }, blackforest: { pt: 'Floresta Negra', en: 'Black Forest' },
  tName:    { pt: 'Como você chama esse passeio? (PT)', en: 'Tour name (PT)' },
  tNameEn:  { pt: 'E em inglês', en: 'And in English' },
  tDesc:    { pt: 'Conte o que a pessoa vai viver (PT)', en: 'Tell people what they’ll experience (PT)' },
  tDescEn:  { pt: 'Em inglês', en: 'In English' },
  tDescHelp:{ pt: 'Escreva como você fala.', en: 'Write the way you speak.' },
  tMeeting: { pt: 'Ponto de encontro', en: 'Meeting point' },
  tPrice:   { pt: 'Quanto custa (€)', en: 'Price (€)' },
  tPriceMode:{ pt: 'Cobrado', en: 'Charged' },
  tMin:     { pt: 'Não saio com menos de', en: "I don't run it with fewer than" },
  tMax:     { pt: 'Levo no máximo', en: 'I take at most' },
  tPay:     { pt: 'Como você quer receber', en: 'How you want to be paid' },
  tPayFull: { pt: 'Tudo na reserva', en: 'In full at booking' },
  tPaySplit:{ pt: 'Metade na reserva, metade 30 dias antes', en: 'Half at booking, half 30 days before' },
  savePub:  { pt: 'Salvar e publicar', en: 'Save and publish' },
  saveDraft:{ pt: 'Salvar como rascunho', en: 'Save as draft' },
  delTour:  { pt: 'Apagar "{n}"?', en: 'Delete "{n}"?' },
  delTourN: { pt: 'Existem {n} reservas futuras nele. Elas não somem, mas ninguém mais consegue reservar.', en: 'It has {n} upcoming bookings. They stay, but nobody can book it again.' },
  delDo:  { pt: 'Apagar passeio', en: 'Delete tour' }, keep: { pt: 'Manter', en: 'Keep' },

  /* calendário ADM */
  whenRuns:  { pt: 'Quando este passeio acontece', en: 'When this tour runs' },
  noDates:   { pt: 'Sem datas ainda. Sem data, ninguém consegue reservar.', en: 'No dates yet. Without dates, nobody can book.' },
  repeats:   { pt: 'Repete toda semana', en: 'Repeats weekly' },
  repeatsEg: { pt: 'Ex.: toda terça, quinta e sábado às 16h30', en: 'E.g. every Tue, Thu and Sat at 4:30 pm' },
  addRule:   { pt: 'Adicionar repetição', en: 'Add repetition' },
  oneOff:    { pt: 'Adicionar uma data solta', en: 'Add a one-off date' },
  blockDays: { pt: 'Bloquear dias (férias, compromissos)', en: 'Block days (holidays, other plans)' },
  seats:     { pt: 'Vagas nesta saída', en: 'Spots on this departure' },
  fromLbl: { pt: 'De', en: 'From' }, untilLbl: { pt: 'Até', en: 'Until' },
  timeLbl: { pt: 'Horário', en: 'Time' },
  wd: { pt: ['dom','seg','ter','qua','qui','sex','sáb'], en: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] },

  /* reservas ADM */
  emptyBookings: { pt: 'Nenhuma reserva ainda. Assim que alguém reservar, aparece aqui.', en: 'No bookings yet. As soon as someone books, it shows up here.' },
  paid:      { pt: 'Pago', en: 'Paid' },
  depositPaid:{ pt: 'Sinal pago · faltam {v}', en: 'Deposit paid · {v} due' },
  chargesTomorrow: { pt: 'Cobro amanhã, sozinho', en: 'Charges tomorrow, automatically' },
  daysLate:  { pt: 'Atrasado há {n} dias', en: '{n} days late' },
  /* O botão antigo dizia "Cobrar agora" e o que ele fazia era dar baixa.
     Agora cada botão diz exatamente o que faz. */
  askPay:    { pt: 'Cobrar no WhatsApp', en: 'Ask on WhatsApp' },
  askPayMail:{ pt: 'Cobrar por e-mail', en: 'Ask by email' },
  sendMsg:   { pt: 'Falar no WhatsApp', en: 'Message on WhatsApp' },
  gotBalance:{ pt: 'Recebi o saldo', en: 'Balance received' },
  howGot:    { pt: 'Recebi por', en: 'Received by' },
  mPix:      { pt: 'Pix', en: 'Pix' },
  mCard:     { pt: 'Cartão', en: 'Card' },
  mCash:     { pt: 'Dinheiro', en: 'Cash' },
  mTransfer: { pt: 'Transferência', en: 'Transfer' },
  mApple:    { pt: 'Apple Pay', en: 'Apple Pay' },
  mOther:    { pt: 'Outro', en: 'Other' },
  cancelSm:  { pt: 'Deixa', en: 'Cancel' },

  /* preco escalonado — quem reserva primeiro paga menos */
  fromPrice: { pt: 'a partir de', en: 'from' },
  earlyNote: { pt: 'para as {n} primeiras pessoas desta data · depois {v}',
               en: 'for the first {n} people on this date · then {v}' },
  earlyLeft: { pt: 'Ainda restam {n} lugares por este valor', en: '{n} seats left at this price' },
  earlyGone: { pt: 'As primeiras vagas desta data já foram', en: 'The early seats for this date are gone' },
  priceSplit:{ pt: '{a} × {va} + {b} × {vb}', en: '{a} × {va} + {b} × {vb}' },

  /* editor de passeio — espelha o formato dos PDFs que ela ja usa */
  edTagline:  { pt: 'Frase da capa', en: 'Cover line' },
  edTaglineWhy:{ pt: 'A linha que aparece embaixo do nome. É ela que faz a pessoa querer ler o resto.',
                 en: 'The line under the title. It is what makes people read on.' },
  edMoney:    { pt: 'Valor e reserva', en: 'Price and booking' },
  edEarly:    { pt: 'Quem reserva primeiro paga menos', en: 'Early bookers pay less' },
  edEarlyWhy: { pt: 'Deixe em zero se o preço for único. A contagem é por data: cada saída tem suas primeiras vagas.',
                en: 'Leave at zero for a single price. Counted per date: each departure has its own early seats.' },
  edEarlySeats:{ pt: 'Quantas vagas no valor menor', en: 'How many seats at the lower price' },
  /* preco de crianca — fica junto do valor, no editor do passeio */
  edCrianca:   { pt: 'Preço para criança', en: 'Child price' },
  edCriancaWhy:{ pt: 'Deixe em zero se não houver valor de criança — aí o cliente escolhe só "pessoas". Criança ocupa vaga igual, e o desconto das primeiras vagas vale só para adulto.',
                 en: 'Leave at zero for no child price — the guest then just picks "people". A child takes a seat like anyone else, and the early-seat discount applies to adults only.' },
  edCriancaVal:{ pt: 'Valor da criança', en: 'Price per child' },
  edCriancaIdade:{ pt: 'Idade máxima', en: 'Maximum age' },
  edLatePrice:{ pt: 'Valor depois dessas vagas', en: 'Price after those seats' },
  edPriceNote:{ pt: 'Observação sobre o valor', en: 'Note about the price' },
  edGroup:    { pt: 'Tamanho do grupo', en: 'Group size' },
  edMinWhy:   { pt: 'Abaixo disso a saída não acontece — o cliente vê esse número.',
                en: 'Below this the departure does not run — guests see this number.' },
  edTerms:    { pt: 'Condições', en: 'Terms' },
  edBalanceDays:{ pt: 'Saldo até quantos dias antes', en: 'Balance due how many days before' },
  edBalanceWhy:{ pt: 'Padrão 30 = um mês antes. Nesse dia o robô manda ao cliente a cobrança do saldo por e-mail.',
                en: 'Default 30 = one month before. On that day the robot emails the client the balance request.' },
  edCancel:   { pt: 'Política de cancelamento', en: 'Cancellation policy' },
  edCancelWhy:{ pt: 'Aparece no topo da página. Se o sinal não é reembolsável, escreva aqui — o padrão promete cancelamento grátis.',
                en: 'Shown at the top of the page. If the deposit is non-refundable, say so — the default promises free cancellation.' },
  edClosing:  { pt: 'Frase de fechamento', en: 'Closing line' },
  edClosingWhy:{ pt: 'A última coisa que a pessoa lê antes de decidir. Nos seus PDFs é o "Descubra uma Floresta Negra que só existe no inverno".',
                 en: 'The last thing they read before deciding.' },
  minNote:    { pt: 'Saída confirmada a partir de {n} pessoas.', en: 'Departure confirmed from {n} people.' },

  /* barra fixa de salvar e aviso do calendario */
  sbNew:  { pt: 'Passeio novo', en: 'New tour' },
  sbTour: { pt: 'Este passeio', en: 'This tour' },

  /* secoes da pagina do passeio — os mesmos titulos dos PDFs dela */
  secProgram:  { pt: 'O programa', en: 'The programme' },
  secDates:    { pt: 'Datas e horários', en: 'Dates and times' },
  secIncludes: { pt: 'O que inclui', en: "What's included" },
  secPrice:    { pt: 'Valor e reserva', en: 'Price and booking' },
  fLeaves:     { pt: 'Saídas', en: 'Departure' },
  fHours:      { pt: 'Horário', en: 'Hours' },
  datesAutoSave: { pt: 'As datas são salvas na hora que você adiciona — não precisa apertar Salvar aqui.',
                   en: 'Dates are saved the moment you add them — no need to press Save here.' },
  charged:   { pt: 'Recebido. {v} de {n}.', en: 'Received. {v} from {n}.' },
  cancelled: { pt: 'Cancelada', en: 'Cancelled' },
  msgWhats:  { pt: 'Falar no WhatsApp', en: 'Message on WhatsApp' },
  origin:    { pt: 'Origem', en: 'Origin' },

  /* extrato */
  stTitle:  { pt: 'Extrato de recebimentos', en: 'Payment statement' },
  thisWeek: { pt: 'Esta semana', en: 'This week' },
  thisMonth:{ pt: 'Este mês', en: 'This month' },
  stCols:   { pt: ['Data','Cliente','Serviço','Tipo','Forma','Valor'], en: ['Date','Guest','Service','Kind','Method','Amount'] },
  kindFull: { pt: 'Integral', en: 'Full' }, kindDep: { pt: 'Sinal', en: 'Deposit' }, kindBal: { pt: 'Saldo', en: 'Balance' },
  received: { pt: 'Recebido no período', en: 'Received in this period' },
  stEmpty:  { pt: 'Nada recebido neste período.', en: 'Nothing received in this period.' },
  dlCsv:    { pt: 'Baixar em Excel', en: 'Download Excel' },
  print:    { pt: 'Imprimir / PDF', en: 'Print / PDF' },

  /* cupons */
  emptyCoupons: { pt: 'Nenhum cupom ativo. Um desconto de 10% para quem já veio costuma trazer gente de volta.', en: 'No active coupons. 10% off for past guests usually brings people back.' },
  newCoupon: { pt: '+ Novo cupom', en: '+ New coupon' },
  cCode:  { pt: 'Código que o cliente digita', en: 'Code guests will type' },
  cPct:   { pt: 'Desconto (%)', en: 'Discount (%)' },
  cUntil: { pt: 'Vale até', en: 'Valid until' },
  cOnce:  { pt: '1 vez por pessoa', en: 'Once per person' },
  cUses:  { pt: 'Usado {n} vezes', en: 'Used {n} times' },
  create: { pt: 'Criar', en: 'Create' },

  /* ajustes */
  language:   { pt: 'Idioma do painel', en: 'Panel language' },
  tutorial:   { pt: 'Tutorial', en: 'Tutorial' },
  tutorialOn: { pt: 'Ver o tutorial de novo', en: 'See the tutorial again' },
  resetDemo:  { pt: 'Recomeçar com dados de exemplo', en: 'Reset with sample data' },
  resetWarn:  { pt: 'Isso apaga tudo que você criou e volta ao exemplo. Fazer isso?', en: 'This deletes everything you created and restores the sample. Do it?' },

  vName:  { pt: 'Dê um nome ao passeio.', en: 'Give the tour a name.' },
  vDesc:  { pt: 'Escreva o que a pessoa vai viver.', en: 'Describe what guests will experience.' },
  vMeet:  { pt: 'Diga onde vocês se encontram.', en: 'Say where you meet.' },
  vPrice: { pt: 'O preço precisa ser maior que zero.', en: 'Price must be greater than zero.' },
  vMinMax:{ pt: 'O mínimo não pode ser maior que o máximo.', en: 'Minimum cannot exceed maximum.' },
  vFix:   { pt: 'Faltou preencher {n} campo(s) — marquei em vermelho.', en: '{n} field(s) missing — marked in red.' },

  tPhoto:     { pt: 'Foto do passeio', en: 'Tour photo' },
  tPhotoHelp: { pt: 'Escolha uma foto sua. É ela que aparece no card e no topo da página do passeio.', en: 'Pick one of your photos. It shows on the card and at the top of the tour page.' },
  tPhotoOk:   { pt: 'Foto trocada. Salve para publicar.', en: 'Photo changed. Save to publish.' },
  tPhotoBad:  { pt: 'Não consegui ler essa imagem. Tente um JPG ou PNG.', en: 'Could not read that image. Try a JPG or PNG.' },

  /* consentimento de marketing (RGPD) */
  consentLbl:  { pt: 'Quero receber as novidades da Melissa por e-mail e WhatsApp', en: "I'd like to hear from Melissa by email and WhatsApp" },
  consentWhy:  { pt: 'Datas novas, promoções e as fotos dos passeios. Sem isso, você só recebe o que é da sua reserva. Pode sair quando quiser.', en: 'New dates, offers and tour photos. Without it you only get what concerns your booking. You can opt out anytime.' },
  consentYes:  { pt: 'Aceita novidades', en: 'Opted in' },
  consentNo:   { pt: 'Só reserva', en: 'Booking only' },
  clCanMail:   { pt: '{n} autorizaram contato', en: '{n} opted in' },
  clOnlyOptIn: { pt: 'Só quem autorizou', en: 'Opted in only' },
  clAll:       { pt: 'Todos', en: 'Everyone' },
  badEmail:    { pt: 'Confira o e-mail — parece que falta alguma coisa.', en: 'Check the email — something looks off.' },

  /* conta da Melissa */
  loginTitle:  { pt: 'Área da Melissa', en: "Melissa's area" },
  loginSub:    { pt: 'Entre para ver suas reservas e gerir seus passeios.', en: 'Sign in to see your bookings and manage your tours.' },
  loginEmail:  { pt: 'Seu e-mail', en: 'Your email' },
  loginPass:   { pt: 'Sua senha', en: 'Your password' },
  loginBtn:    { pt: 'Entrar', en: 'Sign in' },
  loginFirst:  { pt: 'É meu primeiro acesso — criar minha senha', en: 'First time — create my password' },
  loginBack:   { pt: 'Já tenho senha', en: 'I already have a password' },
  loginCreate: { pt: 'Criar minha conta', en: 'Create my account' },
  loginForgot: { pt: 'Esqueci minha senha', en: 'I forgot my password' },
  loginSent:   { pt: 'Enviei um link para {e}. Abra o e-mail e clique nele.', en: 'I sent a link to {e}. Open your email and click it.' },
  loginConfirm:{ pt: 'Conta criada! Enviei um e-mail de confirmação para {e}. Clique no link e volte aqui para entrar.', en: 'Account created! I sent a confirmation email to {e}. Click the link and come back to sign in.' },
  loginWrong:  { pt: 'E-mail ou senha não conferem.', en: "Email or password don't match." },
  loginWeak:   { pt: 'A senha precisa de pelo menos 8 caracteres.', en: 'Password needs at least 8 characters.' },
  loginNoEmail:{ pt: 'Escreva o seu e-mail.', en: 'Enter your email.' },
  loginHi:     { pt: 'Bem-vinda de volta, Melissa.', en: 'Welcome back, Melissa.' },
  loginOut:    { pt: 'Você saiu. Sua área está trancada.', en: "You're signed out. Your area is locked." },
  loginWait:   { pt: 'Entrando…', en: 'Signing in…' },
  loginSafe:   { pt: 'Só você entra aqui. Seus clientes nunca veem esta tela.', en: 'Only you get in here. Your guests never see this screen.' },
  loginTaken:  { pt: 'Esta área já pertence a outra conta. Fale com o Eugênio.', en: 'This area already belongs to another account.' },
  protectTitle:{ pt: 'Proteja sua área com uma senha', en: 'Protect your area with a password' },
  protectWhy:  { pt: 'Hoje qualquer pessoa com o link chega no seu painel. Crie sua conta e só você entra.', en: 'Right now anyone with the link reaches your panel. Create your account so only you get in.' },
  protectNow:  { pt: 'Criar minha senha agora', en: 'Create my password now' },
  protectLater:{ pt: 'Agora não', en: 'Not now' },

  /* agenda */
  admAgenda:  { pt: 'Agenda', en: 'Calendar' },
  admTarefas: { pt: 'Tarefas', fr: 'Tâches', en: 'Tasks' },
  agTitle:    { pt: 'Sua agenda', en: 'Your calendar' },
  agNoDep:    { pt: 'Nenhuma saída neste dia.', en: 'No departures this day.' },
  agDayOf:    { pt: 'Saídas de {d}', en: 'Departures on {d}' },
  agLegend:   { pt: 'Os pontos mostram as saídas do dia. Toque num dia para ver quem vem.', en: 'Dots show the day’s departures. Tap a day to see who’s coming.' },
  agBooked:   { pt: '{n} reservados', en: '{n} booked' },
  agFree:     { pt: '{n} vagas', en: '{n} spots' },
  agPrev:     { pt: 'Mês anterior', en: 'Previous month' },
  agNext:     { pt: 'Próximo mês', en: 'Next month' },
  agToday:    { pt: 'Hoje', en: 'Today' },

  /* clientes */
  admClients: { pt: 'Clientes', en: 'Clients' },
  clTitle:    { pt: 'Sua base de clientes', en: 'Your client base' },
  clEmpty:    { pt: 'Ainda não há clientes. Eles entram sozinhos quando alguém reserva.', en: 'No clients yet. They appear automatically when someone books.' },
  clCols:     { pt: ['Cliente', 'Passeios', 'Gasto', 'Último', 'Contato'], en: ['Client', 'Tours', 'Spent', 'Last', 'Contact'] },
  clTotal:    { pt: '{n} pessoas · {v} no total', en: '{n} people · {v} in total' },
  clDlCsv:    { pt: 'Baixar lista (CSV)', en: 'Download list (CSV)' },
  clRepeat:   { pt: 'Voltou {n}×', en: 'Returned {n}×' },
  clNew:      { pt: 'Primeira vez', en: 'First time' },

  /* relatórios */
  admReports: { pt: 'Relatórios', en: 'Reports' },
  rpTitle:    { pt: 'Como foi o período', en: 'How the period went' },
  rpRevenue:  { pt: 'Recebido', en: 'Received' },
  rpDeps:     { pt: 'Saídas', en: 'Departures' },
  rpPax:      { pt: 'Pessoas', en: 'People' },
  rpTicket:   { pt: 'Média por pessoa', en: 'Average per person' },
  rpDue:      { pt: 'Ainda a receber', en: 'Still to receive' },
  rpByMonth:  { pt: 'Recebido mês a mês', en: 'Received month by month' },
  rpByWeek:   { pt: 'Recebido nas últimas 8 semanas', en: 'Received in the last 8 weeks' },
  rpByTour:   { pt: 'Desempenho por passeio', en: 'Performance by tour' },
  rpTourCols: { pt: ['Passeio', 'Saídas', 'Pessoas', 'Ocupação', 'Recebido'], en: ['Tour', 'Departures', 'People', 'Occupancy', 'Received'] },
  rpGeo:      { pt: 'De onde são seus clientes', en: 'Where your clients are from' },
  rpGeoHelp:  { pt: 'País e cidade de quem reservou pelo site, pela conexão na hora da reserva. Ajuda a saber para quem falar.',
                en: 'Country and city of whoever booked on the site, from their connection at booking time. Helps you know who to talk to.' },
  rpGeoSem:   { pt: '{n} sem informação (lançadas à mão, ou a conexão não disse de onde era)',
                en: '{n} without information (entered by hand, or the connection did not say)' },
  rpEmpty:    { pt: 'Sem movimento neste período.', en: 'No activity in this period.' },
  oSite:      { pt: 'Site', en: 'Website' },
  oInsta:     { pt: 'Instagram', en: 'Instagram' },
  oWhats:     { pt: 'WhatsApp', en: 'WhatsApp' },
  oAgency:    { pt: 'Agência', en: 'Agency' },
  oFriend:    { pt: 'Indicação', en: 'Referral' },

  /* demonstração */
  demoOn:     { pt: 'Modo demonstração', en: 'Demo mode' },
  demoWhat:   { pt: 'O app está com passeios e clientes de exemplo para você experimentar tudo funcionando. Quando a Melissa quiser começar de verdade, é só limpar.', en: 'The app has sample tours and clients so you can try everything. When Melissa is ready to start for real, just clear it.' },
  demoClear:  { pt: 'Limpar tudo e começar do zero', en: 'Clear everything and start fresh' },
  demoConfirm:{ pt: 'Isto apaga TODOS os passeios, reservas e clientes de exemplo — em todos os aparelhos. Não dá para desfazer. Continuar?', en: 'This deletes ALL sample tours, bookings and clients — on every device. This cannot be undone. Continue?' },
  demoCleared:{ pt: 'Pronto. App zerado — crie o seu primeiro passeio.', en: 'Done. App is empty — create your first tour.' },
  demoRestore:{ pt: 'Repor os exemplos', en: 'Restore samples' },
  demoRestored:{ pt: 'Exemplos repostos.', en: 'Samples restored.' },

  /* whatsapp */
  waHello:   { pt: 'Oi Melissa! Vi seu app de passeios e quero saber mais 🙂', en: 'Hi Melissa! I found your tours app and would love to know more 🙂' },
  waSendBooking: { pt: 'WhatsApp Melissa', en: 'WhatsApp Melissa' },
  waBookingMsg: { pt: 'Oi Melissa! Acabei de reservar: {tour}, {when}. Meu código é {code}. Sou {name} 🙂', en: 'Hi Melissa! I just booked: {tour}, {when}. My code is {code}. I’m {name} 🙂' },
  waHi:      { pt: 'Oi {name}! Aqui é a Melissa 🙂 Sobre o seu passeio {tour}, {when} — está tudo certo por aí?', en: 'Hi {name}! Melissa here 🙂 About your {tour} on {when} — all good on your end?' },
  waCharge:  { pt: 'Oi {name}! Aqui é a Melissa 🙂 Faltam {v} do passeio {tour} ({when}). É só pagar por aqui, no Pix ou no cartão: {link} — depois me manda o comprovante. Obrigada!', en: 'Hi {name}! Melissa here 🙂 {v} is still due for {tour} ({when}). You can pay here, by Pix or card: {link} — then send me the receipt. Thank you!' },
  yourContact:{ pt: 'Seu contato', en: 'Your contact' },
  yourWhats: { pt: 'Seu WhatsApp (com DDI)', en: 'Your WhatsApp (with country code)' },
  yourInsta: { pt: 'Seu Instagram (sem @)', en: 'Your Instagram (without @)' },
  contactHelp:{ pt: 'É para onde vão os botões de WhatsApp e Instagram do site inteiro.', en: 'Every WhatsApp and Instagram button on the site points here.' },
  contactSaved:{ pt: 'Contato salvo. Todos os botões do site já apontam para ele.', en: 'Contact saved. Every button on the site now points to it.' },
  placeholderWarn:{ pt: 'Este número é de exemplo — troque pelo seu WhatsApp de verdade.', en: 'This is a sample number — replace it with your real WhatsApp.' },
  saveBtn:   { pt: 'Salvar', en: 'Save' },

  /* divulgar */
  share:      { pt: 'Divulgar', en: 'Share' },
  shareLink:  { pt: 'O link dos seus clientes', en: 'Your guests’ link' },
  copyLink:   { pt: 'Copiar link', en: 'Copy link' },
  copied:     { pt: 'Link copiado.', en: 'Link copied.' },
  qrTitle:    { pt: 'QR Code', en: 'QR Code' },
  qrHelp:     { pt: 'Imprima ou mostre na tela — a pessoa aponta a câmera e cai direto nos seus passeios.', en: 'Print it or show it on screen — guests point their camera and land on your tours.' },
  dlQr:       { pt: 'Baixar o QR', en: 'Download QR' },
  installTitle:{ pt: 'Instalar como aplicativo', en: 'Install as an app' },
  installHelp:{ pt: 'Vira um ícone na tela, abre em tela cheia e funciona até sem internet.', en: 'Becomes an icon on your screen, opens full-screen and even works offline.' },
  installBtn: { pt: 'Instalar neste aparelho', en: 'Install on this device' },
  installIos: { pt: 'No iPhone: abra no Safari → botão Compartilhar → “Adicionar à Tela de Início”.', en: 'On iPhone: open in Safari → Share button → “Add to Home Screen”.' },
  installed:  { pt: 'Instalado! Procure o ícone verde na sua tela.', en: 'Installed! Look for the green icon on your screen.' },
  autoUpd:    { pt: 'Atualizações são automáticas: quando eu publico uma melhoria, o app se atualiza sozinho nos seus aparelhos.', en: 'Updates are automatic: when an improvement is published, the app updates itself on your devices.' },
  syncNote:   { pt: 'Por enquanto, cada aparelho guarda os próprios dados. A sincronização entre celular e laptop chega com o banco na nuvem (próxima etapa).', en: 'For now each device keeps its own data. Sync between phone and laptop arrives with the cloud database (next step).' },

  /* tutorial — balões */
  tutSkip: { pt: 'Pular tutorial', en: 'Skip tutorial' },
  tutNext: { pt: 'Entendi', en: 'Got it' },
  tutDone: { pt: 'Pronto! Qualquer dúvida, o tutorial volta pelos Ajustes.', en: 'Done! You can replay this anytime from Settings.' },
};

let LANG = (function () { try { return JSON.parse(localStorage.getItem(DB_KEY))?.settings?.lang || 'pt'; } catch (e) { return 'pt'; } })();

function t(key, vars) {
  const e = STR[key];
  let s = e ? (e[LANG] ?? e.pt) : key;
  if (Array.isArray(s)) return s;
  if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
  return s;
}
function setLang(l) { LANG = l; DB.settings.lang = l; save(); }
function eur(n) { return '€ ' + Number(n).toLocaleString(LANG === 'pt' ? 'pt-BR' : 'en-GB'); }
/* dia e hora de um instante (o prazo de pagamento): "21/09 às 23:50" */
function fmtHora(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return '';
  return LANG === 'pt'
    ? d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ' at ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}
function fmtDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return LANG === 'pt'
    ? d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })
    : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
