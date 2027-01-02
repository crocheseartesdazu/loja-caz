/* ==========================================================
   CAZ · Crochês e Artes da Zu — vitrine e sacola
   ========================================================== */

// ⚙️ CONFIGURAÇÕES
const CONFIG = {
  // Nome de usuário do WhatsApp (ou número com DDI+DDD, só dígitos, ex.: 5551999999999)
  whatsapp: "aline.morais.2",
  instagram: "https://www.instagram.com/crocheseartesdazu",
  perfilArtesanato: "https://artesanatogaucho.rs.gov.br/zuleide-104059-saoleopoldo",
};

// 🧺 CATEGORIAS — a ordem aqui é a ordem no site (botões de categoria)
const CATEGORIAS = {
  amigurumis:       { nome: "Amigurumis",          curto: "Amigurumis",      desc: "Bonecos e bichinhos de crochê",    icone: "i-amigurumi",       fundo: "" },
  croche:           { nome: "Crochê",              curto: "Crochê",          desc: "Porta-óculos, porta-copos e decoração", icone: "i-croche",          fundo: "" },
  chinelos:         { nome: "Chinelos",            curto: "Chinelos",        desc: "Chinelos com tiras trançadas à mão. Também por encomenda", icone: "i-croche", fundo: "" },
  acessorios:       { nome: "Acessórios",          curto: "Acessórios",      desc: "Colares, brincos e pulseiras", icone: "i-croche", fundo: "" },
  "chaveiros-croche": { nome: "Chaveiros em crochê", curto: "Chaveiros crochê", desc: "Mini amigurumis para levar junto", icone: "i-chaveiro-croche", fundo: "prod__img--verde" },
  bolsas:           { nome: "Eco bags e bolsas",   curto: "Bolsas",          desc: "Crochê, tecido e personalizadas", icone: "i-bolsa",           fundo: "" },
  panos:            { nome: "Panos de prato",      curto: "Panos de prato",  desc: "Com barrado de crochê",            icone: "i-pano",            fundo: "prod__img--areia" },
  mandalas:         { nome: "Mandalas e amuletos", curto: "Mandalas",        desc: "Olho grego, santos e frases para pendurar", icone: "i-boton",   fundo: "" },
  botons:           { nome: "Botons",              curto: "Botons",          desc: "Com a sua arte ou frase",          icone: "i-boton",           fundo: "prod__img--areia" },
  papelaria:        { nome: "Papelaria",           curto: "Papelaria",       desc: "Cartões, photo cards, tags e mais", icone: "i-papelaria",      fundo: "prod__img--verde" },
  canecas:          { nome: "Canecas",             curto: "Canecas",         desc: "Personalizadas para presentear",   icone: "i-caneca",          fundo: "prod__img--verde" },
  camisetas:        { nome: "Camisetas",           curto: "Camisetas",       desc: "Estampas exclusivas e com nome",   icone: "i-camiseta",        fundo: "" },
  chaveiros:        { nome: "Feltro", curto: "Feltro", desc: "Chaveiros, santinhos e enfeites costurados à mão",           icone: "i-chaveiro",        fundo: "prod__img--areia" },
  lembrancinhas:    { nome: "Lembrancinhas",       curto: "Lembrancinhas",   desc: "Para festas e datas especiais",    icone: "i-lembranca",       fundo: "prod__img--verde" },
};

// 🧶 PRODUTOS — edite à vontade.
//    • Com "preco": produto pronto, valor fixo, vai direto para a sacola.
//    • Sem "preco": produto personalizado, entra na sacola como "sob orçamento".
//    • FOTO: salve em assets/img/produtos/ com o mesmo nome do "id" (ex.: amigurumi-ursinho.jpg).
//      A primeira foto é a capa: use sempre a que mostra o produto inteiro.
//      Sem foto, o card mostra o ícone da categoria.
//    • VÁRIAS FOTOS: use fotos: F("id", 3) para id.jpg, id-2.jpg e id-3.jpg; F("id", 1, true) soma o vídeo id-video.mp4.
//    • cores: ["Rosa", "Vermelha"] — opções que a cliente escolhe na janela do produto.
//    • atacado: 10 — mostra "A partir de 10 unidades, consulte o melhor valor".
//    • destaque: true — aparece entre os 6 produtos em destaque.
const F = (id, n = 1, video = false) => [
  ...Array.from({ length: n }, (_, i) => `assets/img/produtos/${id}${i ? `-${i + 1}` : ""}.jpg`),
  ...(video ? [`assets/img/produtos/${id}-video.mp4`] : []),
];
const PRODUTOS = [
  // Amigurumis
  { id: "jesus-amigurumi", nome: "Jesus Amigurumi com Ovelhinha", categoria: "amigurumis", desc: "Boneco de Jesus em crochê, com faixa vermelha, sandálias e uma ovelhinha de companhia. Lindo para presentear no Natal, batizado ou primeira comunhão.", tag: "Novidade", fotos: F("jesus-amigurumi", 8), destaque: true },
  { id: "amigurumi-ursinho", nome: "Amigurumi Ursinho", categoria: "amigurumis", preco: 89.9, desc: "Ursinho em fio de algodão, 25 cm.", tag: "Mais pedido", fotos: F("amigurumi-ursinho", 2) },
  { id: "fofinhos", nome: "Fofinhos de Crochê", categoria: "amigurumis", desc: "Bolinhas amigurumi bem macias, com carinhas bordadas, em várias cores. Dá vontade de apertar.", tag: "Novidade", fotos: [...F("fofinhos", 3, true), "assets/img/produtos/fofinhos-video-2.mp4"] },
  { id: "amigurumi-michael-jackson", nome: "Amigurumi Michael Jackson", categoria: "amigurumis", desc: "O Rei do Pop em crochê: chapéu e jaqueta com fio brilhante, luva branca e meias brancas. Feito à mão, ponto a ponto.", tag: "Novidade", fotos: F("amigurumi-michael-jackson", 4) },
  { id: "pintinhos-surpresa", nome: "Pintinho Surpresa", categoria: "chaveiros-croche", preco: 29.9, desc: "Chaveiro de pintinho em crochê. São 10 modelos diferentes e o seu chega surpresa, em embalagem fechada: pode vir o de óculos, o de chapéu, o bravinho, o pretinho e outros.", tag: "Surpresa", fotos: ["assets/img/produtos/pintinhos-surpresa.jpg", "assets/img/produtos/pintinho-amigurumi.jpg", "assets/img/produtos/pintinhos-surpresa-3.jpg", "assets/img/produtos/pintinhos-surpresa-4.jpg", "assets/img/produtos/pintinhos-surpresa-5.jpg", "assets/img/produtos/pintinhos-surpresa-6.jpg", "assets/img/produtos/pintinhos-surpresa-7.jpg", "assets/img/produtos/pintinhos-surpresa-8.jpg", "assets/img/produtos/pintinhos-surpresa-9.jpg", "assets/img/produtos/pintinhos-surpresa-10.jpg", "assets/img/produtos/pintinhos-surpresa-11.jpg"], atacado: 10, destaque: true },

  { id: "coelho-cachecol", nome: "Coelho Bege com Cachecol", categoria: "amigurumis", desc: "Coelho de orelhas compridas em crochê bege, com manchinha no olho e cachecol de pelúcia colorido.", tag: "Novidade", fotos: F("coelho-cachecol", 2) },
  { id: "leao-chupeta", nome: "Leãozinho com Chupeta", categoria: "amigurumis", desc: "Leãozinho em crochê com juba vinho, patinhas bordadas e chupeta verde-água. Ótimo para quarto de bebê.", tag: "Novidade", fotos: F("leao-chupeta", 2) },
  { id: "woody-amigurumi", nome: "Woody Amigurumi", categoria: "amigurumis", desc: "O caubói em crochê, com chapéu, colete de vaquinha, lenço vermelho e botas com espora.", tag: "Novidade", fotos: F("woody-amigurumi", 2) },
  { id: "boneca-cabelo-longo", nome: "Boneca de Cabelo Longo", categoria: "amigurumis", desc: "Boneca em crochê com cabelos longos trançados e vestido preto com fenda. Fazemos com o tom de pele, o cabelo e a roupa que você quiser.", tag: "Novidade", fotos: F("boneca-cabelo-longo", 3) },
  { id: "aparecida-amigurumi", nome: "Nossa Senhora Aparecida em Crochê", categoria: "amigurumis", desc: "Nossa Senhora Aparecida em crochê, com manto azul bordado em dourado, coroa e terço. Cada uma sai com detalhes diferentes: pérolas, strass ou laço.", tag: "Novidade", fotos: F("aparecida-amigurumi", 3) },
  { id: "rosa-aparecida", nome: "Rosa com Nossa Senhora no Vaso", categoria: "croche", desc: "Rosa vermelha em crochê que abre e guarda uma Nossa Senhora com terço, num vasinho de fio de malha com pedrinhas.", tag: "Novidade", fotos: F("rosa-aparecida", 1) },
  { id: "monge-lotus", nome: "Monge com Flor de Lótus", categoria: "croche", desc: "Monge em crochê com manto vermelho e dourado, acompanhado de flor de lótus com pedras naturais. Decoração para cantinho de meditação.", tag: "Novidade", fotos: F("monge-lotus", 1) },
  { id: "chaveiro-aranha-teia", nome: "Chaveiro Homem-Aranha e Venom na Teia", categoria: "chaveiros-croche", desc: "Herói pendurado de cabeça para baixo numa teia de crochê. Fica lindo no retrovisor ou na mochila. Tem o herói vermelho e azul e o vilão Venom, todo preto.", tag: "Novidade", fotos: F("chaveiro-aranha-teia", 6), cores: ["Homem-Aranha (vermelho)", "Venom (preto)"] },
  { id: "chaveiro-gato-preto", nome: "Chaveiro Gatinho Preto", categoria: "chaveiros-croche", desc: "Gatinho preto em crochê com olhos grandes e rabinho levantado, preso em argola de chaveiro.", tag: "Novidade", fotos: F("chaveiro-gato-preto", 2) },
  { id: "chaveiro-dragao-branco", nome: "Chaveiro Dragãozinho Branco", categoria: "chaveiros-croche", desc: "Dragãozinho branco em crochê com asinhas, preso em argola de chaveiro.", tag: "Novidade", fotos: F("chaveiro-dragao-branco", 2) },
  { id: "chaveiro-scrat", nome: "Chaveiro Esquilo com Bolota", categoria: "chaveiros-croche", desc: "O esquilo de olhos arregalados agarrado na sua bolota, em crochê. Para pendurar no carro ou na bolsa.", tag: "Novidade", fotos: F("chaveiro-scrat", 2) },
  { id: "chaveiro-totoro", nome: "Chaveiro Totoro", categoria: "chaveiros-croche", desc: "Totoro em crochê cinza com barriguinha bordada, preso em argola de chaveiro.", tag: "Novidade", fotos: F("chaveiro-totoro", 1) },
  { id: "chaveiro-abelhinha", nome: "Chaveiro Abelhinha", categoria: "chaveiros-croche", desc: "Abelhinha redonda em crochê com asas brancas, presa em argola de chaveiro.", tag: "Novidade", fotos: F("chaveiro-abelhinha", 1) },
  { id: "chaveiro-espinha-peixe", nome: "Chaveiro Espinha de Peixe", categoria: "chaveiros-croche", desc: "Espinha de peixe em crochê preto com corrente e argola. Divertido para quem tem gato.", tag: "Novidade", fotos: F("chaveiro-espinha-peixe", 1) },
  { id: "marcador-gatinho", nome: "Marcador de Página Gatinho", categoria: "croche", desc: "Marcador de livro em crochê: o gatinho fica no alto da página e o rabo com a patinha marca onde você parou. Várias cores.", tag: "Novidade", fotos: F("marcador-gatinho", 2) },
  { id: "jogo-banheiro-granny", nome: "Jogo de Banheiro Preto e Cru", categoria: "croche", desc: "Jogo de banheiro em crochê granny preto e cru: tapete grande, tapete da pia e capa de tampa. Fazemos em outras cores.", tag: "Novidade", fotos: F("jogo-banheiro-granny", 3) },
  { id: "kit-cozinha-rosa", nome: "Kit Cozinha Rosa com Flor", categoria: "croche", desc: "Duas peças em crochê rosa e verde com flor em relevo: porta-pano para pendurar e puxa-saco. Fazemos em outras cores.", tag: "Novidade", fotos: F("kit-cozinha-rosa", 3) },
  { id: "cestinho-coelho", nome: "Cestinho Orelhinha de Coelho", categoria: "croche", desc: "Cestinho de fio de malha com orelhinhas de coelho. Para doces, lembrancinha de Páscoa ou organizar miudezas. Várias cores.", tag: "Novidade", fotos: F("cestinho-coelho", 2) },
  { id: "leoes-amigurumi", nome: "Leãozinho Amigurumi", categoria: "amigurumis", desc: "Leãozinho em crochê, com juba marrom e patinhas bordadas. Vendido por unidade.", tag: "Novidade", fotos: F("leoes-amigurumi", 3) },
  { id: "urso-caramelo", nome: "Urso Caramelo Amigurumi", categoria: "amigurumis", desc: "Ursa em crochê amarelo-mostarda e terracota, com olhinhos bordados com cílios.", tag: "Novidade", fotos: F("urso-caramelo", 4) },
  { id: "coelho-azul", nome: "Coelho Azul Amigurumi", categoria: "amigurumis", desc: "Coelho de orelhas compridas em crochê azul, com barriga e patinhas brancas.", tag: "Novidade", fotos: F("coelho-azul", 2) },
  { id: "coelhinha-saia", nome: "Coelhinha de Saia", categoria: "amigurumis", desc: "Coelhinha branca em crochê com lacinho e saia de babados rosa-antigo.", tag: "Novidade", fotos: F("coelhinha-saia", 3) },

  // Crochê
  { id: "porta-oculos", nome: "Porta-óculos de Crochê", categoria: "croche", desc: "Redondo, com fecho de pressão, argola e pingente de franja. Guarda os óculos e fica preso na bolsa.", tag: "Novidade", fotos: [...F("porta-oculos", 1, true), "assets/img/produtos/porta-oculos-2.jpg"] },
  { id: "tapete-humor-pdf", nome: "Tapete do Humor 2027 · Guia em PDF", categoria: "croche", preco: 19.9, desc: "Guia digital para fazer o teu Tapete do Humor: como funciona, material, conta de quanto fio usar, as 4 paletas com cor e humor e o diário para pintar o teu 2027 dia a dia. Enviado por WhatsApp depois do pagamento. Uso pessoal.", tag: "Novidade", fotos: ["assets/img/produtos/tapete-humor-pdf.jpg"] },
  { id: "kit-comeco-tapete-humor", nome: "Kit Começo · Tapete do Humor", categoria: "croche", preco: 219.9, desc: "Tudo para começar o teu Tapete do Humor: 7 novelos de fio de algodão (1 de cada cor da paleta escolhida), agulha de crochê 3,5 mm, cartela impressa da paleta e o guia em PDF de presente.", tag: "Novidade", cores: ["Paleta 1 · Aconchego", "Paleta 2 · Natural", "Paleta 3 · Pastel", "Paleta bônus · Alegria"], fotos: ["assets/img/produtos/kit-comeco-tapete-humor.jpg"] },
  { id: "jogo-americano-humor", nome: "Jogo Americano do Humor · 3 peças", categoria: "croche", preco: 110, desc: "Jogo americano redondo de crochê com 3 peças listradas nas cores da paleta que tu escolher. Feito à mão, por encomenda.", tag: "Novidade", cores: ["Paleta 1 · Aconchego", "Paleta 2 · Natural", "Paleta 3 · Pastel", "Paleta bônus · Alegria"], fotos: ["assets/img/produtos/jogo-americano-humor.jpg"] },
  { id: "porta-copos-flores", nome: "Porta-copos de Flores", categoria: "croche", desc: "Porta-copos em crochê com centro cru e borda de florzinhas em relevo. Vende avulso ou em jogo, nas cores que você preferir.", tag: "Novidade", cores: ["Pink", "Branco", "Vermelho", "Laranja", "Roxo", "Amarelo", "Lilás", "Rosa-pink", "Cores sortidas"], fotos: F("porta-copos-flores", 5) },
  { id: "buque-croche-maes", nome: "Buquê de Flores de Crochê", categoria: "croche", desc: "Buquê de florzinhas de crochê num cone de papel com a frase “Você é a melhor mãe do mundo”. Flores que não murcham, para presentear a mãe. Combina com caneca e porta-copos de flores.", tag: "Novidade", fotos: ["assets/img/produtos/buque-croche-maes.jpg", "assets/img/produtos/porta-copos-flores-5.jpg"] },
  { id: "porta-copos-girassol", nome: "Porta-copos Girassol", categoria: "croche", desc: "Jogo de porta-copos em crochê no formato de girassol, em tons de verde e bege.", tag: "Novidade", fotos: F("porta-copos-girassol", 2) },
  { id: "cesto-coracao", nome: "Cesto Organizador com Coração", categoria: "croche", desc: "Cesto em fio de malha listrado azul e branco, com alças e aplique de coração.", tag: "Novidade", fotos: F("cesto-coracao", 3) },
  { id: "porta-copos", nome: "Kit Porta-copos", categoria: "croche", preco: 39.9, desc: "Conjunto com 4 peças em barbante cru e vinho.", personalizar: true },

  // Chaveiros
  { id: "chaveiro-cuia", nome: "Chaveiro Cuia de Chimarrão", categoria: "chaveiros-croche", preco: 29.99, desc: "Cuia em crochê com bomba e erva, presa em argola de chaveiro. Escolha a cor ou peça outra combinação.", tag: "Pronta entrega", fotos: [...F("chaveiro-cuia", 5), "assets/img/produtos/chaveiro-cuia-6.jpg", "assets/img/produtos/chaveiro-cuia-7.jpg", "assets/img/produtos/chaveiro-cuia-8.jpg", "assets/img/produtos/chaveiro-cuia-9.jpg", "assets/img/produtos/chaveiro-cuia-10.jpg"], cores: ["Rosa", "Vermelha", "Azul", "Verde", "Amarela", "Lilás", "Marrom", "Outra cor (combinar)"], atacado: 5 },
  { id: "chaveiros-capivara", nome: "Chaveiro Capivara", categoria: "chaveiros-croche", desc: "Capivarinhas em crochê em três cores, com corrente de chaveiro. Escolha a sua.", tag: "Pronta entrega", fotos: F("chaveiros-capivara", 5), cores: ["Creme", "Marrom", "Caramelo"], atacado: 10 },
  { id: "chaveiro-olho-grego", nome: "Chaveiro Olho Grego", categoria: "chaveiros-croche", desc: "Olho grego em crochê com franja azul e cartão explicando o significado.", tag: "Pronta entrega", fotos: F("chaveiro-olho-grego", 2), atacado: 10 },
  { id: "chaveiro-hello-kitty", nome: "Chaveiro Hello Kitty", categoria: "chaveiros-croche", preco: 39.9, desc: "Gatinha em crochê com lacinho rosa, presa em argola de chaveiro. Um pouco maior que os outros chaveiros: tem cerca de 10 cm.", tag: "Pronta entrega", atacado: 10 },
  { id: "chaveiro-punho-erguido", nome: "Chaveiro Punho Erguido", categoria: "chaveiros-croche", desc: "Chaveiro em crochê de punho erguido, em tons de marrom e caramelo, com cartão do Dia da Consciência Negra.", tag: "Pronta entrega", fotos: F("chaveiro-punho-erguido", 5), atacado: 10 },
  { id: "chaveiro-amigurumi", nome: "Chaveiro Personalizado de Crochê", categoria: "chaveiros-croche", preco: 25, desc: "Não achou o que queria? A gente faz o seu chaveiro de crochê do seu jeito: bichinho, frutinha, florzinha, na cor que quiser.", atacado: 10, personalizar: true },
  { id: "chaveiro-patrick", nome: "Chaveiro Patrick", categoria: "chaveiros-croche", desc: "O Patrick em crochê, com sunga verde e mosquetão. Olha a parte de trás, que é a melhor.", tag: "Novidade", fotos: F("chaveiro-patrick", 3) },
  { id: "chaveiro-patrick-biquini", nome: "Chaveiro Patrick de Biquíni", categoria: "chaveiros-croche", desc: "O Patrick em crochê de biquíni lilás com lacinho nas costas e mosquetão. Pronto pro verão.", tag: "Novidade", fotos: F("chaveiro-patrick-biquini", 3) },
  { id: "ratinhos-croche", nome: "Chaveiro Ratinho", categoria: "chaveiros-croche", desc: "Ratinho pequenininho de crochê, cinza com orelhinhas e focinho rosa, bigodes e cordão para pendurar. Também fazemos em outras cores.", tag: "Novidade", fotos: F("ratinhos-croche") },
  { id: "chaveiros-bonequinhos", nome: "Chaveiros Bonequinhos", categoria: "chaveiros-croche", desc: "Bonequinhos de crochê com perninhas compridas e cordão para pendurar: porquinho e outros personagens divertidos.", tag: "Novidade", fotos: F("chaveiros-bonequinhos", 2) },
  { id: "chaveiro-polvo", nome: "Chaveiro Polvo", categoria: "chaveiros-croche", desc: "Polvinho de crochê com tentáculos coloridos enroladinhos. Tem em várias cores: verde, azul, vermelho, laranja e amarelo.", tag: "Novidade", fotos: F("chaveiro-polvo", 11) },
  { id: "chaveiro-cachorrinho", nome: "Chaveiro Cachorrinho", categoria: "chaveiros-croche", desc: "Cachorrinho de crochê com orelhinhas caídas, olhos e focinho de segurança. Também fazemos em outras cores.", tag: "Novidade", fotos: F("chaveiro-cachorrinho", 4) },
  { id: "chaveiro-borboleta", nome: "Chaveiro Borboleta", categoria: "chaveiros-croche", desc: "Borboleta de crochê com argola de chaveiro, em azul, amarelo ou laranja com amarelo.", tag: "Novidade", fotos: F("chaveiro-borboleta", 9) },
  { id: "chaveiro-tartaruga", nome: "Chaveiro Tartaruga", categoria: "chaveiros-croche", desc: "Tartaruguinha de crochê com casco verde e corpinho rosado, com argola de chaveiro.", tag: "Novidade", fotos: F("chaveiro-tartaruga", 3) },
  { id: "chaveiro-girassol", nome: "Chaveiro Girassol", categoria: "chaveiros-croche", desc: "Girassol de crochê amarelinho com miolo marrom e alça para pendurar.", tag: "Novidade", fotos: F("chaveiro-girassol", 5) },
  { id: "chaveiro-coracao-boton", nome: "Chaveiro Coração com Boton", categoria: "chaveiros-croche", desc: "Coração de crochê vermelho com boton de frase, como “Teu colo é o meu abrigo” e “Pra sempre nós”. A frase pode ser personalizada.", tag: "Novidade", fotos: F("chaveiro-coracao-boton", 6) },
  { id: "chaveiro-amor-mora-aqui", nome: "Chaveiro O Amor Mora Aqui", categoria: "chaveiros-croche", desc: "Bonequinho de crochê abraçando um boton com a frase “O amor mora aqui”.", tag: "Novidade", fotos: F("chaveiro-amor-mora-aqui") },
  { id: "chaveiro-cruz", nome: "Chaveiro Cruz com Manto", categoria: "chaveiros-croche", desc: "Cruz de crochê com manto vermelho e coraçãozinho brilhante. Em marrom ou bege, com alça para pendurar.", tag: "Novidade", fotos: F("chaveiro-cruz", 4) },
  { id: "chaveiro-feltro", nome: "Chaveiro Personalizado de Feltro", categoria: "chaveiros", preco: 18, desc: "Não achou o que queria? A gente costura o seu chaveiro de feltro do seu jeito: bichinho, florzinha, personagem, na cor que quiser.", atacado: 10, personalizar: true },
  { id: "feltro-gatinho", nome: "Chaveiro Gatinho de Feltro", categoria: "chaveiros", desc: "Gatinho de feltro costurado à mão, com lacinho de cetim e argola de chaveiro. Tem em cinza, branco, malhado e laranja.", tag: "Novidade", fotos: F("feltro-gatinho", 9) },
  { id: "feltro-cachorrinho", nome: "Cachorrinho de Feltro", categoria: "chaveiros", desc: "Cachorrinho peludinho de feltro, todo costurado à mão, com fitinha para pendurar.", tag: "Novidade", fotos: F("feltro-cachorrinho", 3) },
  { id: "feltro-hello-kitty", nome: "Hello Kitty de Feltro", categoria: "chaveiros", desc: "Hello Kitty de feltro com lacinho rosa de bolinhas e macacão lilás, com fitinha para pendurar.", tag: "Novidade", fotos: F("feltro-hello-kitty", 2) },
  { id: "feltro-nossa-senhora", nome: "Nossa Senhora Aparecida de Feltro", categoria: "chaveiros", desc: "Nossa Senhora Aparecida de feltro com manto azul, coroa, florzinhas e pérolas. Costurada à mão.", tag: "Novidade", fotos: F("feltro-nossa-senhora", 2) },
  { id: "feltro-jesus", nome: "Jesus de Feltro", categoria: "chaveiros", desc: "Jesus de feltro com coração vermelho e auréola dourada, com fitinha para pendurar.", tag: "Novidade", fotos: F("feltro-jesus", 2) },
  { id: "feltro-frida", nome: "Frida de Feltro", categoria: "chaveiros", desc: "Frida de feltro com coroa de rosas coloridas, brinquinhos de pérola e cordãozinho para pendurar. Costurada à mão.", tag: "Novidade", fotos: F("feltro-frida") },
  { id: "feltro-natal", nome: "Enfeites de Natal de Feltro", categoria: "chaveiros", desc: "Papai Noel, Grinch e biscoitinho de gengibre de feltro para pendurar na árvore ou presentear.", tag: "Novidade", fotos: F("feltro-natal", 3) },

  // Bolsas
  { id: "bolsa-marinho-dourada", nome: "Bolsa Saco Marinho e Dourado", categoria: "bolsas", preco: 179.99, desc: "Bolsa saco em crochê azul-marinho com zigue-zague dourado, alça de fita, fecho com conta de madeira e pingente de franja.", tag: "Novidade", fotos: F("bolsa-marinho-dourada", 4) },
  { id: "bolsa-roxa", nome: "Bolsa Roxa com Franja", categoria: "bolsas", desc: "Bolsa canelada em crochê roxo vibrante, com alça longa e pingente de franja.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-roxa-nova1.jpg", "assets/img/produtos/bolsa-roxa-2.jpg"] },
  { id: "bolsa-azul-jeans", nome: "Bolsa Tote Azul Jeans", categoria: "bolsas", desc: "Bolsa tote em fio de malha azul, com fecho de metal, pingente de franja e pezinhos de metal na base.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-azul-jeans-nova1.jpg", "assets/img/produtos/bolsa-azul-jeans-2.jpg"] },
  { id: "bolsa-azul-corrente", nome: "Bolsa Azul com Corrente", categoria: "bolsas", desc: "Bolsa em crochê azul com brilho, alça de corrente dourada e pingente de franja.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-azul-corrente-nova1.jpg", "assets/img/produtos/bolsa-azul-corrente.jpg"] },
  { id: "bolsa-coral", nome: "Bolsa Coral Degradê", categoria: "bolsas", desc: "Bolsa em fio de malha em listras de coral e rosa, com alça trançada e fechamento com cordão.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-coral-nova1.jpg", "assets/img/produtos/bolsa-coral-2.jpg"] },
  { id: "bolsa-cinza", nome: "Bolsa Saco Cinza", categoria: "bolsas", desc: "Bolsa saco ampla em crochê cinza, com alça de nó e pingente de franja.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-cinza-nova1.jpg"] },
  { id: "bolsa-marinho", nome: "Bolsa Transversal Marinho", categoria: "bolsas", desc: "Bolsa canelada em crochê azul-marinho, com alça transversal e mosquetões dourados.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-marinho-nova1.jpg", "assets/img/produtos/bolsa-marinho.jpg", "assets/img/produtos/bolsa-marinho-2.jpg", "assets/img/produtos/bolsa-marinho-3.jpg"] },
  { id: "bolsa-vermelha", nome: "Bolsa Vermelha com Corrente", categoria: "bolsas", desc: "Bolsa canelada em crochê vermelho, com fechos de metal e alça de corrente.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-vermelha-nova1.jpg"] },
  { id: "bolsa-amarela", nome: "Bolsa Cesto Amarela", categoria: "bolsas", desc: "Bolsa cesto em fio de malha amarelo, com alças de couro, base estruturada e pingente de franja.", tag: "Novidade", fotos: F("bolsa-amarela", 5) },
  { id: "bolsa-concha-preta", nome: "Bolsa Concha Preta com Alça de Argola", categoria: "bolsas", desc: "Bolsa concha em crochê preto canelado, alça de argola dourada, corrente dourada para usar no ombro e broche de flores douradas.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-concha-preta-nova1.jpg", "assets/img/produtos/bolsa-concha-preta-nova2.jpg", ...F("bolsa-concha-preta", 2)] },
  { id: "bolsa-concha-branca", nome: "Bolsa Concha Branca com Flor", categoria: "bolsas", desc: "Bolsa concha em crochê branco, alça de mão acolchoada em crochê e fecho com florzinha de couro marrom.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-concha-branca-nova1.jpg", ...F("bolsa-concha-branca")] },
  { id: "bolsa-concha-caramelo-verde", nome: "Bolsa Concha Caramelo e Verde", categoria: "bolsas", desc: "Bolsa concha em crochê caramelo com detalhe verde-musgo em V, alças de mão, corrente prateada e fecho de couro.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-concha-caramelo-verde-nova3.jpg", "assets/img/produtos/bolsa-concha-caramelo-verde-nova1.jpg", ...F("bolsa-concha-caramelo-verde")] },
  { id: "bolsa-verde-marrom", nome: "Bolsa Transversal Verde e Marrom", categoria: "bolsas", desc: "Bolsa em fio de malha verde-escuro com tampa marrom, fecho dourado, alça de couro transversal, alça trançada de mão e pingente de franja.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-verde-marrom-nova1.jpg", "assets/img/produtos/bolsa-verde-marrom-nova2.jpg", ...F("bolsa-verde-marrom")] },
  { id: "bolsa-verde-corrente", nome: "Bolsa Verde Limão com Corrente", categoria: "bolsas", desc: "Bolsa em crochê verde-limão com alça trançada com corrente dourada, fecho de couro preto e pingente de franja.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-verde-corrente-nova1.jpg", ...F("bolsa-verde-corrente")] },
  { id: "bolsa-losangos", nome: "Bolsa Losangos Verde e Preta", categoria: "bolsas", desc: "Bolsa em crochê com losangos vazados verde-claro sobre fundo preto, alça de mão, corrente grafite, broche de estrela e pingente de franja.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-losangos-nova3.jpg", "assets/img/produtos/bolsa-losangos-nova1.jpg", "assets/img/produtos/bolsa-losangos-nova2.jpg", ...F("bolsa-losangos")] },
  { id: "bolsa-porta-celular-caramelo", nome: "Bolsa Porta-Celular Caramelo", categoria: "bolsas", preco: 49.9, desc: "Porta-celular em crochê caramelo com alça transversal trançada e mosquetões, para deixar as mãos livres. Modelo simples, sem forro e sem fecho.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-porta-celular-caramelo-nova1.jpg", ...F("bolsa-porta-celular-caramelo")] },
  { id: "bolsa-carteira-verde", nome: "Carteira de Mão Verde", categoria: "bolsas", desc: "Carteira em crochê verde-musgo com fecho magnético e alça de pulso trançada com mosquetão dourado.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-carteira-verde-nova1.jpg", "assets/img/produtos/bolsa-carteira-verde-nova2.jpg", ...F("bolsa-carteira-verde", 2)] },
  { id: "bolsa-carteira-preta", nome: "Carteira de Mão Preta", categoria: "bolsas", desc: "Carteira em crochê preto com cantoneiras douradas e alça de pulso trançada com mosquetão.", tag: "Novidade", fotos: ["assets/img/produtos/bolsa-carteira-preta-nova1.jpg", ...F("bolsa-carteira-preta")] },
  { id: "bolsa-croche", nome: "Bolsa de Crochê", categoria: "bolsas", preco: 149.9, desc: "Bolsa artesanal com alça de madeira e forro.", personalizar: true },
  { id: "eco-bag", nome: "Eco Bag Personalizada", categoria: "bolsas", desc: "Algodão cru com estampa, nome ou frase.", personalizar: true },

  // Panos de prato
  { id: "pano-barrado", nome: "Pano de Prato com Barrado", categoria: "panos", preco: 29.9, desc: "Tecido de algodão com barrado de crochê feito à mão.", personalizar: true },

  // Mandalas e amuletos (MDF com botons e franja)
  { id: "mandala-olho-grego", nome: "Mandala Olho Grego Azul", categoria: "mandalas", desc: "Duas mandalas em MDF com olho grego em azul e pingente de franja azul, para pendurar na porta ou na janela.", tag: "Pronta entrega", fotos: F("mandala-olho-grego", 2) },
  { id: "mandala-olho-grego-ativado", nome: "Mandala Olho Grego Ativado", categoria: "mandalas", desc: "Mandala em MDF com olho grego e frase de proteção, pingente de franja azul. Vem num cartão de apresentação.", tag: "Pronta entrega", fotos: F("mandala-olho-grego-ativado", 2) },
  { id: "mandala-sao-jorge", nome: "Mandala São Jorge", categoria: "mandalas", desc: "Mandala em MDF com a imagem de São Jorge e oração, com pingente de franja preta.", tag: "Pronta entrega", fotos: F("mandala-sao-jorge", 2) },
  { id: "mandala-aparecida", nome: "Mandala Nossa Senhora Aparecida", categoria: "mandalas", desc: "Mandala em MDF com a imagem de Nossa Senhora Aparecida e pingente de franja rosa.", tag: "Pronta entrega" },
  { id: "mandala-aparecida-oracao", nome: "Mandala Aparecida com Oração", categoria: "mandalas", desc: "Duas mandalas em MDF: Nossa Senhora Aparecida e a oração, com pingente de franja dourada.", tag: "Pronta entrega" },
  { id: "mandala-santa-ceia", nome: "Mandala Santa Ceia", categoria: "mandalas", desc: "Mandala em MDF com a Santa Ceia colorida e pingente de franja.", tag: "Pronta entrega" },
  { id: "mandala-orixas", nome: "Mandala Orixás", categoria: "mandalas", desc: "Duas mandalas em MDF com Orixás e a frase “Por onde eu caminho, Orixá vai estar lá”, com franja verde.", tag: "Pronta entrega" },
  { id: "mandala-girassol", nome: "Mandalas Girassol e Frases", categoria: "mandalas", desc: "Mandalas em MDF com girassol e frases de bem-querer, com franjas coloridas.", tag: "Pronta entrega" },
  { id: "guirlanda-ao-entrar-sair", nome: "Guirlanda Ao Entrar e Ao Sair", categoria: "mandalas", desc: "Par de guirlandas de porta em palha com franjas, folhagens e florzinhas, com as frases “Ao entrar, Deus te abençoe” e “Ao sair, Deus te acompanhe”. Unidas por fita de juta para pendurar.", tag: "Novidade", fotos: F("guirlanda-ao-entrar-sair", 3) },

  // Chinelos
  { id: "chinelo-preto-argola", nome: "Chinelo Preto com Argola de Madeira", categoria: "chinelos", desc: "Chinelo com tira grossa trançada à mão em fio de algodão preto e argola de madeira na frente. Elegante e combina com tudo. Também fazemos por encomenda, na cor e numeração que você quiser.", tag: "Novidade", fotos: F("chinelo-preto-argola", 2), destaque: true },
  { id: "chinelo-cru-micangas", nome: "Chinelo Cru com Miçangas de Madeira", categoria: "chinelos", desc: "Trama aberta em fio de algodão cru, com miçangas de madeira nas laterais e solado caramelo. Clima de praia. Também fazemos por encomenda, na cor e numeração que você quiser.", tag: "Novidade", fotos: F("chinelo-cru-micangas", 2) },
  { id: "chinelo-rosa-micangas", nome: "Chinelo Rosa com Miçangas", categoria: "chinelos", desc: "Tira em fio cru com uma fileira de miçangas de madeira, sobre solado rosa claro. Delicado e cheio de charme. Também fazemos por encomenda, na cor e numeração que você quiser.", tag: "Novidade", fotos: F("chinelo-rosa-micangas", 2) },
  { id: "chinelo-lilas-croche", nome: "Chinelo Lilás com Crochê Cru", categoria: "chinelos", desc: "Crochê grosso em fio de algodão cru sobre solado lilás. Macio, confortável e alegre. Também fazemos por encomenda, na cor e numeração que você quiser.", tag: "Novidade", fotos: F("chinelo-lilas-croche", 2) },
  { id: "chinelo-prata-amarrar", nome: "Chinelo Prata de Amarrar", categoria: "chinelos", desc: "Trama em cordão metalizado prata, com tiras longas para amarrar no tornozelo, e solado preto. Também fazemos por encomenda, na cor e numeração que você quiser.", tag: "Novidade", fotos: F("chinelo-prata-amarrar", 2) },

  // Acessórios
  { id: "pulseira-olho-grego", nome: "Pulseira Olho Grego Ajustável", categoria: "acessorios", desc: "Pulseira de cordão ajustável com contas e pingente de proteção: olho grego, infinito, árvore da vida, mão de Fátima e outros modelos. Escolha o teu preferido.", tag: "Novidade", fotos: ["assets/img/produtos/pulseira-olho-grego.jpg"] },
  { id: "pulseira-pedras", nome: "Pulseira de Bolinhas em Tons de Pedra", categoria: "acessorios", desc: "Pulseira elástica de bolinhas em tons de olho de tigre, hematita, ametista, jade e mais. Usa sozinha ou várias juntas.", tag: "Novidade", fotos: ["assets/img/produtos/pulseira-pedras.jpg", "assets/img/produtos/pulseira-pedras-2.jpg"] },
  { id: "pulseira-bolinhas-coloridas", nome: "Pulseira de Bolinhas Coloridas", categoria: "acessorios", desc: "Pulseira elástica de bolinhas lisas: vermelha, rosa, amarela, preta e verde trançada.", tag: "Novidade", cores: ["Vermelha", "Rosa", "Amarela", "Preta", "Verde trançada"], fotos: ["assets/img/produtos/pulseira-bolinhas-coloridas.jpg"] },
  { id: "pulseira-cristal", nome: "Pulseira de Cristal Facetado", categoria: "acessorios", desc: "Pulseira elástica de contas facetadas que brilham na luz: transparente, champanhe, amarelinha, rosa e roxa.", tag: "Novidade", cores: ["Transparente", "Champanhe", "Amarela", "Rosa", "Roxa"], fotos: ["assets/img/produtos/pulseira-cristal.jpg"] },
  { id: "pulseira-signos", nome: "Pulseira de Signo", categoria: "acessorios", desc: "Pulseira elástica de bolinhas coloridas com o símbolo do teu signo. Me diz o signo e a cor no pedido.", tag: "Novidade", personalizar: true, fotos: ["assets/img/produtos/pulseira-signos.jpg"] },
  { id: "conjunto-buzios", nome: "Conjunto Búzios Cascata: Colar, Brinco e Pulseira", categoria: "acessorios", desc: "Conjunto feito com linha de crochê e conchas búzios naturais: colar, par de brincos em cascata (búzios caídos) e pulseira. Peças leves, com acabamento feito à mão. Também fazemos com linha dourada.", tag: "Novidade", fotos: F("conjunto-buzios", 3) },
  { id: "conjunto-buzios-argola", nome: "Conjunto Búzios com Brinco de Argola", categoria: "acessorios", desc: "Conjunto feito com linha de crochê marrom e conchas búzios naturais: colar, par de brincos de argola com búzios e pulseira. Peças leves, com acabamento feito à mão.", tag: "Novidade", fotos: F("conjunto-buzios-argola", 2) },
  { id: "brinco-gota-buzios", nome: "Brinco Gota Dourada com Búzios", categoria: "acessorios", desc: "Brinco com gota dourada trabalhada, correntinhas e conchas búzios nas pontas. Detalhes em metal dourado.", tag: "Novidade", fotos: F("brinco-gota-buzios", 1, true), destaque: true },
  { id: "brinco-buzios-dourado", nome: "Brinco Búzios com Linha Dourada", categoria: "acessorios", desc: "Brinco em cascata com linha de crochê dourada e conchas búzios naturais.", tag: "Novidade", fotos: F("brinco-buzios-dourado") },
  { id: "brinco-buzios-marrom", nome: "Brinco Búzios com Linha Marrom", categoria: "acessorios", desc: "Brinco em cascata com conchas búzios naturais presas em linha de crochê marrom, com gancho dourado.", tag: "Novidade", fotos: [...F("brinco-buzios-marrom", 1, true), "assets/img/produtos/brinco-buzios-marrom-video-2.mp4"] },
  { id: "brinco-madreperola", nome: "Brinco Concha Madrepérola", categoria: "acessorios", desc: "Brinco de concha madrepérola com franjas de miçangas marrons, leve e cheio de brilho natural.", tag: "Novidade", fotos: F("brinco-madreperola") },
  { id: "colar-olho-grego", nome: "Colar Olho Grego Dourado", categoria: "acessorios", desc: "Colar com corrente feita em linha de crochê dourada, com leve brilho, e pingente de olho grego esmaltado com cílios (bijuteria). Proteção e estilo.", tag: "Novidade", fotos: F("colar-olho-grego", 2) },
  { id: "brinco-girassol", nome: "Brinco Girassol de Crochê", categoria: "acessorios", desc: "Par de brincos de girassol em crochê, leves e coloridos, entregues em cartela da CAZ.", tag: "Novidade", atacado: 10 },
  { id: "brinco-petala", nome: "Brinco Pétala com Franja", categoria: "acessorios", desc: "Brincos de pétala branca com franjinha marrom, entregues em cartela da CAZ.", tag: "Pronta entrega", atacado: 10 },

  // Botons
  { id: "botons-monte-seu-kit", nome: "Monte seu Kit: 4 Botons", categoria: "botons", preco: 15.9, desc: "Você escolhe o artista, personagem ou tema favorito (desenhos, Sanrio, séries, games, anime, K-pop, frases, fé e muito mais) e os 4 botons vêm com modelos variados dele. Passe as fotos para ver alguns exemplos. Conte o teu favorito no WhatsApp.", tag: "Pronta entrega", fotos: [...F("botons-monte-seu-kit", 19), "assets/img/produtos/botons-kit.jpg"], opcao: "estilo", cores: ["Desenhos e personagens", "Sanrio e fofinhos", "Séries e filmes", "Anime e games", "Frases", "Fé", "Misturado"], atacado: 10, destaque: true },
  { id: "botons-aparecida", nome: "Kit Botons Nossa Senhora Aparecida", categoria: "botons", preco: 15.9, desc: "Cartela com 4 botons e oração de proteção para a família.", tag: "Pronta entrega", atacado: 10 },
  { id: "botons-olho-grego", nome: "Kit Botons Olho Grego", categoria: "botons", preco: 11.9, desc: "Cartela com 3 botons de olho grego para proteção.", tag: "Pronta entrega", atacado: 10, destaque: true },
  { id: "botons-bencaos", nome: "Kit Bênçãos Diárias", categoria: "botons", preco: 15.9, desc: "Cartela com 4 botons de frases de fé e gratidão.", tag: "Pronta entrega", fotos: F("botons-bencaos", 2), atacado: 10, destaque: true },
  { id: "botons-tudo-vai-dar-certo", nome: "Kit Botons Tudo Vai Dar Certo", categoria: "botons", preco: 15.9, desc: "Cartela quadrada com 4 botons de girassol e frases positivas.", tag: "Pronta entrega", atacado: 10 },
  { id: "botons-girassol", nome: "Cartela Botons Girassol", categoria: "botons", preco: 15.9, desc: "Cartela vertical com 4 botons de girassol, meditação e frases.", tag: "Pronta entrega", atacado: 10 },
  { id: "botons-orixas", nome: "Kit Botons Orixás", categoria: "botons", preco: 15.9, desc: "Cartela vertical com 4 botons: Orixás, frase e “Fé”.", tag: "Pronta entrega", atacado: 10 },
  { id: "botons-naruto", nome: "Kit Botons Naruto", categoria: "botons", preco: 15.9, desc: "Cartela com 4 botons do Naruto.", tag: "Pronta entrega", fotos: F("botons-naruto", 2), atacado: 10, destaque: true },
  { id: "botons-one-piece", nome: "Kit Botons One Piece", categoria: "botons", preco: 15.9, desc: "Cartela com 4 botons de One Piece.", tag: "Pronta entrega", fotos: F("botons-one-piece", 2), atacado: 10 },
  { id: "botons-demon-slayer", nome: "Kit Botons Demon Slayer", categoria: "botons", preco: 15.9, desc: "Cartela com 4 botons de Demon Slayer.", tag: "Pronta entrega", fotos: F("botons-demon-slayer", 2), atacado: 10 },
  { id: "botons-dragon-ball", nome: "Kit Botons Dragon Ball", categoria: "botons", preco: 15.9, desc: "Cartela com 4 botons de Dragon Ball.", tag: "Pronta entrega", atacado: 10 },
  { id: "botons-kpop-cartela", nome: "Kit K-pop com 8 Botons de 32 mm", categoria: "botons", preco: 22.9, desc: "Kit de 8 botons de 32 mm.", tag: "Novidade", fotos: F("botons-kpop-cartela", 6), opcao: "grupo", cores: ["Stray Kids", "KATSEYE", "Babymonster", "BTS", "Outro grupo (conte no WhatsApp)"], atacado: 10, destaque: true },
  { id: "boton-grande", nome: "Boton Grande 58 mm", categoria: "botons", preco: 5.9, desc: "Boton grande avulso, de 58 mm. Você escolhe o artista ou personagem favorito e a gente manda um modelo variado dele, entre os disponíveis. Conte no WhatsApp qual é o teu.", tag: "Pronta entrega", atacado: 10 },
  { id: "botons-kit", nome: "Botons Personalizados", categoria: "botons", desc: "Kits de 4,5 cm com a arte, foto ou frase que quiser, como o “Você ganhou meu coração”.", atacado: 10 },

  // Personalizados — sob orçamento
  { id: "photocards", nome: "Photocards", categoria: "papelaria", preco: 2, desc: "Cartinhas de K-pop, anime e artistas para colecionar, trocar e presentear. Você escolhe o tema e os modelos vão sortidos.", tag: "Pronta entrega", fotos: F("photocards", 9), opcao: "tema", cores: ["K-pop", "Anime", "Artistas e ídolos", "Sortido (todos os temas)"], atacado: 20, oferta: "A partir de 20 unidades: R$ 1,00 cada.", ofertaCurta: "20 ou mais: R$ 1,00 cada", precoAtacado: 1 },
  { id: "tags-personalizadas", nome: "Papelaria Personalizada", categoria: "papelaria", desc: "Cartões, photo cards, marca-páginas, cadernetas pequenas, calendários, tags e etiquetas com o seu tema.", atacado: 10, personalizar: true },
  { id: "caneca-personalizada", nome: "Caneca Personalizada", categoria: "canecas", desc: "Cerâmica 325 ml com nome, foto ou frase.", personalizar: true },
  { id: "camiseta-personalizada", nome: "Camiseta Personalizada", categoria: "camisetas", desc: "Estampa exclusiva, com nome ou a arte que você quiser.", personalizar: true },
  { id: "lembrancinhas-kit", nome: "Lembrancinhas", categoria: "lembrancinhas", desc: "Kits no tema da sua festa ou evento.", atacado: 10, personalizar: true },
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const temPreco = (p) => typeof p.preco === "number";
const linkWhats = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- Categorias e filtros ---------- */
// Só os botões de categoria (nome + ícone pequeno), abaixo dos destaques
function renderCategorias() {
  $("#filtros").insertAdjacentHTML("beforeend", Object.entries(CATEGORIAS).map(([chave, c]) =>
    `<button class="filtro" data-filtro="${chave}" role="tab" aria-selected="false"><svg><use href="#${c.icone}"/></svg>${c.curto}</button>`).join(""));
}

const textoAtacado = (p) => p.oferta || `A partir de ${p.atacado} unidades, consulte o melhor valor.`;

/* ---------- Vitrine ---------- */
const ehVideo = (src) => /\.(mp4|webm)$/i.test(src);
const midiasProduto = (p) => p.fotos || [p.imagem || `assets/img/produtos/${p.id}.jpg`];

// Selo no canto da foto quando o produto tem mais de uma imagem ou um vídeo
function seloMidias(p) {
  const midias = midiasProduto(p);
  const fotos = midias.filter((m) => !ehVideo(m)).length;
  const partes = [fotos > 1 ? `${fotos} fotos` : "", midias.some(ehVideo) ? "vídeo" : ""].filter(Boolean);
  return partes.length ? `<span class="prod__midias">${partes.join(" + ")}</span>` : "";
}

// Produto sem foto própria: arte "Personalize" com o ícone da categoria
function imagemPersonalizar(p) {
  return `<div class="personalizar" role="img" aria-label="${p.nome}: personalize do seu jeito">
    <svg class="personalizar__icone" aria-hidden="true"><use href="#${CATEGORIAS[p.categoria].icone}"/></svg>
    <span class="personalizar__texto">Personalize<small>do seu jeito</small></span>
  </div>`;
}

function visualProduto(p) {
  if (p.personalizar) return imagemPersonalizar(p);
  const cat = CATEGORIAS[p.categoria];
  const foto = midiasProduto(p).find((m) => !ehVideo(m));
  // O ícone fica por baixo; se a foto existir, ela cobre o ícone. Se não existir, some sozinha.
  return `<svg aria-hidden="true"><use href="#${cat.icone}"/></svg>
    <img src="${foto}" alt="${p.nome}" loading="lazy" onerror="this.remove()">`;
}

// Foto do card: com mais de uma foto vira um carrossel (arrastar no celular, setas no computador)
function fotosCard(p) {
  const fotos = midiasProduto(p).filter((m) => !ehVideo(m));
  if (fotos.length < 2) return visualProduto(p);
  return `
    <div class="prod__trilho" data-trilho>
      ${fotos.map((f, n) => `<img src="${f}" alt="${p.nome} — foto ${n + 1}" loading="lazy">`).join("")}
    </div>
    <button class="prod__seta prod__seta--ant" data-passar="-1" aria-label="Foto anterior">‹</button>
    <button class="prod__seta prod__seta--prox" data-passar="1" aria-label="Próxima foto">›</button>
    <span class="prod__pontos" aria-hidden="true">${fotos.map((_, n) => `<i${n ? "" : ' class="ativo"'}></i>`).join("")}</span>`;
}

function passarFoto(botao) {
  const trilho = botao.parentElement.querySelector("[data-trilho]");
  const total = trilho.children.length;
  const atual = Math.round(trilho.scrollLeft / trilho.clientWidth);
  const prox = (atual + Number(botao.dataset.passar) + total) % total;
  trilho.scrollTo({ left: prox * trilho.clientWidth, behavior: "smooth" });
}

// Botão do card: produto com cores abre a janela para escolher; os outros vão direto para a sacola
function botaoCard(p) {
  if (p.cores) return `<button class="prod__add" data-escolher="${p.id}" aria-label="Escolher cor de ${p.nome}"><svg><use href="#i-sacola"/></svg> Escolher</button>`;
  return temPreco(p)
    ? `<button class="prod__add" data-add="${p.id}" aria-label="Adicionar ${p.nome} à sacola"><svg><use href="#i-sacola"/></svg> Adicionar</button>`
    : `<button class="prod__add prod__add--orcamento" data-add="${p.id}" aria-label="Pedir orçamento de ${p.nome}"><svg><use href="#i-sacola"/></svg> Orçar</button>`;
}

function renderProdutos(filtro = "todos") {
  const destaques = PRODUTOS.filter((p) => p.destaque).slice(0, 6);
  const lista = filtro === "todos" ? PRODUTOS.filter((p) => !destaques.includes(p)) : PRODUTOS.filter((p) => p.categoria === filtro);
  $("#gradeProdutos").innerHTML = cardsHTML(lista);
  $("#gradeDestaques").innerHTML = cardsHTML(destaques);
  // Pontinhos acompanham a foto visível
  $$(".prod-grid [data-trilho]").forEach((trilho) => trilho.addEventListener("scroll", () => {
    const atual = Math.round(trilho.scrollLeft / trilho.clientWidth);
    trilho.parentElement.querySelectorAll(".prod__pontos i").forEach((ponto, n) => ponto.classList.toggle("ativo", n === atual));
  }, { passive: true }));
}

function cardsHTML(lista) {
  return lista.map((p, i) => {
    const cat = CATEGORIAS[p.categoria];
    return `
      <article class="prod" style="animation-delay:${i * 50}ms">
        <div class="prod__img ${cat.fundo}">
          <span class="prod__tag ${temPreco(p) ? "" : "prod__tag--orcamento"}">${p.tag || (temPreco(p) ? "Pronta entrega" : "Personalizado")}</span>
          ${fotosCard(p)}
          ${midiasProduto(p).some(ehVideo) ? `<span class="prod__midias">▶ vídeo</span>` : ""}
        </div>
        <div class="prod__corpo">
          <span class="prod__cat">${cat.nome}</span>
          <h3 class="prod__nome"><button class="prod__abrir" data-abrir="${p.id}">${p.nome}</button></h3>
          <p class="prod__desc">${p.desc}</p>
          ${p.cores ? `<p class="prod__cores">${p.cores.length} opções de ${p.opcao || "cor"}</p>` : ""}
          ${p.atacado ? `<p class="atacado atacado--card">${p.ofertaCurta || `A partir de ${p.atacado} un.: consulte o melhor valor`}</p>` : ""}
          <div class="prod__base">
            ${temPreco(p)
              ? `<span class="prod__preco">${p.personalizar ? "a partir de" : "valor"}<strong>${brl(p.preco)}</strong></span>`
              : `<span class="prod__preco prod__preco--orcamento">sob<strong>orçamento</strong></span>`}
            ${botaoCard(p)}
          </div>
        </div>
      </article>`;
  }).join("");
}

/* ---------- Janela do produto ---------- */
let produtoAberto = null;
let midiaAtual = 0;
let focoAntes = null;

function mostrarMidia(i) {
  const midias = midiasProduto(produtoAberto);
  midiaAtual = (i + midias.length) % midias.length;
  const src = midias[midiaAtual];
  $("#modalPrincipal").innerHTML = produtoAberto.personalizar ? imagemPersonalizar(produtoAberto) : ehVideo(src)
    ? `<video src="${src}" autoplay muted loop playsinline controls aria-label="Vídeo de ${produtoAberto.nome}"></video>`
    : `<img src="${src}" alt="${produtoAberto.nome} — foto ${midiaAtual + 1} de ${midias.length}">`;
  $$("#modalMiniaturas button").forEach((b, n) => b.setAttribute("aria-current", n === midiaAtual));
  $("#modalContador").textContent = midias.length > 1 ? `${midiaAtual + 1} / ${midias.length}` : "";
}

function abrirProduto(id) {
  const p = PRODUTOS.find((x) => x.id === id);
  if (!p) return;
  produtoAberto = p;
  focoAntes = document.activeElement;
  const cat = CATEGORIAS[p.categoria];
  const midias = midiasProduto(p);

  $("#modalCat").textContent = cat.nome;
  $("#modalNome").textContent = p.nome;
  $("#modalDesc").textContent = p.desc;
  $("#modalTag").textContent = p.tag || (temPreco(p) ? "Pronta entrega" : "Personalizado");
  $("#modalPreco").innerHTML = temPreco(p)
    ? `${p.personalizar ? "a partir de" : "valor"}<strong>${brl(p.preco)}</strong>`
    : `sob<strong>orçamento</strong>`;
  $("#modalPreco").classList.toggle("prod__preco--orcamento", !temPreco(p));
  const add = $("#modalAdd");
  add.dataset.add = p.id;
  add.classList.toggle("prod__add--orcamento", !temPreco(p));
  add.lastChild.textContent = temPreco(p) ? " Adicionar à sacola" : " Pedir orçamento";

  // Cores: a primeira já vem marcada; a escolhida vai junto para a sacola
  $("#modalCores").hidden = !p.cores;
  $(".modal__cores-rot").textContent = `Escolha o ${p.opcao || "cor"}`.replace("o cor", "a cor");
  $("#modalCoresLista").innerHTML = (p.cores || []).map((cor, n) =>
    `<button class="cor-opcao" role="radio" aria-checked="${n === 0}" data-cor="${cor}">${cor}</button>`).join("");
  if (p.cores) escolherCor(p.cores[0]);

  $("#modalAtacado").hidden = !p.atacado;
  if (p.atacado) $("#modalAtacado").textContent = textoAtacado(p);
  $("#modalWhats").href = linkWhats(`Olá, Zu! Vi no site da CAZ e quero saber mais sobre: ${p.nome} 🧶`);
  $("#modalNota").textContent = temPreco(p)
    ? "Peça pronta. A Zu confirma disponibilidade e entrega pelo WhatsApp."
    : "O valor é combinado com a Zu pelo WhatsApp, conforme cores, quantidade e prazo.";

  $("#modalMiniaturas").innerHTML = midias.length > 1 ? midias.map((m, n) => `
    <button data-midia="${n}" aria-label="${ehVideo(m) ? "Ver vídeo" : `Ver foto ${n + 1}`}">
      ${ehVideo(m) ? `<video src="${m}#t=0.5" muted playsinline preload="metadata" aria-hidden="true"></video><span class="modal__play" aria-hidden="true">▶</span>` : `<img src="${m}" alt="" loading="lazy">`}
    </button>`).join("") : "";
  $("#modalSetas").hidden = midias.length < 2;
  mostrarMidia(0);

  $("#modalProduto").hidden = false;
  $("#modalFundo").hidden = false;
  document.body.style.overflow = "hidden";
  $("#fecharModal").focus();
}

function escolherCor(cor) {
  $$("#modalCoresLista .cor-opcao").forEach((b) => b.setAttribute("aria-checked", b.dataset.cor === cor));
  $("#modalAdd").dataset.add = `${produtoAberto.id}::${cor}`;
}

function fecharProduto() {
  if ($("#modalProduto").hidden) return;
  $("#modalProduto").hidden = true;
  $("#modalFundo").hidden = true;
  $("#modalPrincipal").innerHTML = "";
  document.body.style.overflow = "";
  produtoAberto = null;
  if (focoAntes) focoAntes.focus();
}

function aplicarFiltro(filtro) {
  $$(".filtro").forEach((b) => {
    const ativo = b.dataset.filtro === filtro;
    b.classList.toggle("ativo", ativo);
    b.setAttribute("aria-selected", ativo);
  });
  renderProdutos(filtro);
}

/* ---------- Sacola ---------- */
const CHAVE = "caz-sacola";
let sacola = carregar();

function carregar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; }
}
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch {}
}

// Reinicia uma animação de CSS que já pode ter rodado antes
function repetirAnimacao(el, classe) {
  el.classList.remove(classe); void el.offsetWidth; el.classList.add(classe);
}

// O símbolo da CAZ (novelo com agulha) sai do botão, gira num arco e cai dentro da sacola
function voarParaSacola(origem, aoChegar) {
  const sacolaBtn = $("#abrirSacola");
  if (!origem || matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return aoChegar();

  const de = origem.getBoundingClientRect();
  const para = sacolaBtn.getBoundingClientRect();
  const dx = para.left + para.width / 2 - (de.left + de.width / 2);
  const dy = para.top + para.height / 2 - (de.top + de.height / 2);
  const pico = Math.min(dy, 0) - 110; // altura do arco, acima do ponto mais alto

  const voo = document.createElement("div");
  voo.className = "voo";
  voo.setAttribute("aria-hidden", "true");
  voo.innerHTML = `<svg><use href="#novelo"/></svg>`;
  voo.style.left = `${de.left + de.width / 2}px`;
  voo.style.top = `${de.top + de.height / 2}px`;
  document.body.appendChild(voo);

  const pos = (x, y, escala, giro) => `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${escala}) rotate(${giro}deg)`;
  voo.animate([
    { transform: pos(0, 0, .3, 0), opacity: 0 },
    { transform: pos(dx * .08, -50, 1.25, -30), opacity: 1, offset: .18 },
    { transform: pos(dx * .5, pico * .9 + dy * .2, 1, -200), offset: .55 },
    { transform: pos(dx, dy, .35, -380), opacity: .85 },
  ], { duration: 950, easing: "cubic-bezier(.45, 0, .55, 1)" }).finished
    .catch(() => {})
    .then(() => { voo.remove(); aoChegar(); });
}

function adicionar(id, origem) {
  sacola[id] = (sacola[id] || 0) + 1;
  salvar();
  voarParaSacola(origem, () => {
    renderSacola();
    repetirAnimacao($("#qtdSacola"), "pulsa");
    repetirAnimacao($("#abrirSacola"), "recebe");
  });
  const p = itemDaChave(id, 1);
  toast(temPreco(p) ? `${p.nome} adicionado à sacola 🧶` : `${p.nome} adicionado para orçamento 🧶`);
}

// A chave da sacola é o id do produto, ou "id::cor" quando a cliente escolheu uma cor
function itemDaChave(chave, qtd) {
  const [id, cor] = chave.split("::");
  const p = PRODUTOS.find((x) => x.id === id);
  if (!p) return null;
  // Preço de atacado (ex.: photocards a R$ 1,00 a partir de 20), somando todos os modelos do mesmo produto
  const totalDoProduto = Object.entries(typeof sacola === "object" && sacola ? sacola : {})
    .filter(([k]) => k.split("::")[0] === id).reduce((t, [, q]) => t + q, 0);
  const preco = p.precoAtacado && totalDoProduto >= p.atacado ? p.precoAtacado : p.preco;
  return { ...p, preco, chave, qtd, nome: cor ? `${p.nome} (${cor})` : p.nome };
}

function alterar(id, delta) {
  sacola[id] = (sacola[id] || 0) + delta;
  if (sacola[id] <= 0) delete sacola[id];
  salvar();
  renderSacola();
}

function itensSacola() {
  return Object.entries(sacola)
    .map(([chave, qtd]) => itemDaChave(chave, qtd))
    .filter(Boolean);
}

function renderSacola() {
  const itens = itensSacola();
  const qtdTotal = itens.reduce((s, i) => s + i.qtd, 0);
  const total = itens.filter(temPreco).reduce((s, i) => s + i.qtd * i.preco, 0);
  const temOrcamento = itens.some((i) => !temPreco(i));
  $("#notaOrcamento").hidden = !temOrcamento;
  $("#qtdSacola").textContent = qtdTotal;
  $("#totalSacola").textContent = brl(total);
  $("#finalizar").setAttribute("aria-disabled", !itens.length);
  atualizarLinkPedido();

  $("#itensSacola").innerHTML = itens.length
    ? itens.map((i) => `
        <div class="item">
          <div class="item__img">${visualProduto(i)}</div>
          <div>
            <div class="item__nome">${i.nome}</div>
            <div class="item__preco">${temPreco(i) ? `${i.personalizar ? "a partir de " : ""}${brl(i.preco)} cada` : "Sob orçamento"}</div>
            ${i.atacado && i.qtd >= i.atacado ? `<div class="item__atacado">${i.ofertaCurta ? `${i.qtd} unidades: ${i.ofertaCurta}` : `${i.qtd} unidades: a Zu responde com o melhor valor`}</div>` : ""}
          </div>
          <div class="item__qtd">
            <button data-menos="${i.chave}" aria-label="Diminuir">−</button>
            <span>${i.qtd}</span>
            <button data-mais="${i.chave}" aria-label="Aumentar">+</button>
          </div>
        </div>`).join("")
    : `<div class="sacola__vazia"><svg><use href="#novelo"/></svg>Sua sacola está vazia.<br>Que tal escolher algo feito à mão?</div>`;
}

function abrirSacola(abrir = true) {
  $("#sacola").classList.toggle("aberta", abrir);
  $("#sacola").setAttribute("aria-hidden", !abrir);
  $("#sacolaFundo").hidden = !abrir;
  document.body.style.overflow = abrir ? "hidden" : "";
}

// O botão de envio é um link de verdade para o WhatsApp; o endereço é refeito a cada mudança.
function atualizarLinkPedido() {
  const itens = itensSacola();
  const prontos = itens.filter(temPreco);
  const orcar = itens.filter((i) => !temPreco(i));
  const total = prontos.reduce((s, i) => s + i.qtd * i.preco, 0);
  const obs = $("#obsPedido").value.trim();
  const msg = [
    "Olá, Zu! Vim pelo site da CAZ 🧶",
    ...(prontos.length ? ["", "*Produtos prontos:*", ...prontos.map((i) => `• ${i.qtd}x ${i.nome} — ${brl(i.qtd * i.preco)}`), `Total: ${brl(total)}`] : []),
    ...(orcar.length ? ["", "*Gostaria de um orçamento para:*", ...orcar.map((i) => `• ${i.qtd}x ${i.nome}`)] : []),
    ...(itens.some((i) => i.atacado && i.qtd >= i.atacado) ? ["", "Como é uma quantidade maior, gostaria de saber o melhor valor."] : []),
    "", "Se for minha primeira compra (acima de R$ 100,00), gostaria de usar os 5% de desconto.",
    obs ? `\nDetalhes: ${obs}` : "",
  ].join("\n");
  $("#finalizar").href = linkWhats(msg);
}

/* ---------- Utilidades ---------- */
let tempoToast;
function toast(texto) {
  const t = $("#toast");
  t.textContent = texto;
  t.classList.add("visivel");
  clearTimeout(tempoToast);
  tempoToast = setTimeout(() => t.classList.remove("visivel"), 2400);
}

/* ---------- Eventos ---------- */
document.addEventListener("click", (e) => {
  const midia = e.target.closest("[data-midia]");
  if (midia) return mostrarMidia(Number(midia.dataset.midia));
  const seta = e.target.closest("[data-passar]");
  if (seta) return passarFoto(seta);
  const escolher = e.target.closest("[data-escolher]");
  if (escolher) return abrirProduto(escolher.dataset.escolher);
  const cor = e.target.closest("[data-cor]");
  if (cor) return escolherCor(cor.dataset.cor);
  const alvo = e.target.closest("[data-add],[data-mais],[data-menos]");
  if (!alvo) {
    // Clique em qualquer parte do card (fora do botão de adicionar) abre o produto
    const card = e.target.closest(".prod");
    if (card) abrirProduto(card.querySelector("[data-abrir]").dataset.abrir);
    return;
  }
  if (alvo.dataset.add) adicionar(alvo.dataset.add, alvo);
  if (alvo.dataset.mais) alterar(alvo.dataset.mais, 1);
  if (alvo.dataset.menos) alterar(alvo.dataset.menos, -1);
});

renderCategorias();
$$(".filtro").forEach((b) => b.addEventListener("click", () => aplicarFiltro(b.dataset.filtro)));

$("#abrirSacola").addEventListener("click", () => abrirSacola(true));
$("#fecharSacola").addEventListener("click", () => abrirSacola(false));
$("#sacolaFundo").addEventListener("click", () => abrirSacola(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { fecharProduto(); abrirSacola(false); }
  if (produtoAberto && e.key === "ArrowRight") mostrarMidia(midiaAtual + 1);
  if (produtoAberto && e.key === "ArrowLeft") mostrarMidia(midiaAtual - 1);
});
$("#fecharModal").addEventListener("click", fecharProduto);
$("#modalFundo").addEventListener("click", fecharProduto);
$("#modalAnterior").addEventListener("click", () => mostrarMidia(midiaAtual - 1));
$("#modalProxima").addEventListener("click", () => mostrarMidia(midiaAtual + 1));
$("#finalizar").addEventListener("click", (e) => { if (!itensSacola().length) e.preventDefault(); });
$("#obsPedido").addEventListener("input", atualizarLinkPedido);
$$("[data-whats]").forEach((a) => {
  a.href = linkWhats(a.dataset.whats);
  a.target = "_blank";
  a.rel = "noopener";
});

const btnMenu = $("#btnMenu");
btnMenu.addEventListener("click", () => {
  const aberto = $("#nav").classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});
$$("#nav a").forEach((a) => a.addEventListener("click", () => {
  $("#nav").classList.remove("aberto");
  btnMenu.setAttribute("aria-expanded", false);
}));

$("#linkInsta").href = CONFIG.instagram;
$$("[data-perfil]").forEach((a) => (a.href = CONFIG.perfilArtesanato));
$("#ano").textContent = new Date().getFullYear();

renderProdutos();
renderSacola();

/* ---------- Animação de entrada ao rolar ---------- */
(() => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("visto");
      obs.unobserve(el);
      // devolve as transições próprias do elemento (hover) depois de aparecer
      el.addEventListener("transitionend", () => {
        el.classList.remove("revelar", "visto");
        el.style.transitionDelay = "";
      }, { once: true });
    });
  }, { threshold: 0.15 });
  $$(".secao__cabeca, .cat, .passo, .cliente, .sobre__imagem, .sobre__texto, .contato__inner").forEach((el, i) => {
    el.classList.add("revelar");
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    obs.observe(el);
  });
})();
