/* Mini Lab SQL interativo para a página de vendas (dados reais: governadores TSE 2022) */
(function () {
  "use strict";

  var COLUNAS = ["nome_urna", "sigla_uf", "sigla_partido", "genero", "raca", "idade", "votos", "resultado"];
  var NUMERICAS = { idade: true, votos: true };
  var DADOS_BRUTOS = [["Professor Nilson","AC","PSOL","MASCULINO","BRANCA",58,1125,"NÃO ELEITO"],["Petecão","AC","PSD","MASCULINO","PARDA",62,27393,"NÃO ELEITO"],["David Hall","AC","AGIR","MASCULINO","PARDA",35,771,"NÃO ELEITO"],["Gladson Cameli","AC","PP","MASCULINO","PARDA",45,242100,"ELEITO"],["Jorge Viana","AC","PT","MASCULINO","PARDA",63,103265,"NÃO ELEITO"],["Marcio Bittar","AC","UNIÃO","MASCULINO","PARDA",59,4773,"NÃO ELEITO"],["Mara Rocha","AC","MDB","FEMININO","PARDA",49,47173,"NÃO ELEITO"],["Professor Cicero Albuquerque","AL","PSOL","MASCULINO","PRETA",57,17749,"NÃO ELEITO"],["Rui Palmeira","AL","PSD","MASCULINO","BRANCA",46,157746,"NÃO ELEITO"],["Luciano Almeida","AL","PRTB","MASCULINO","PARDA",53,2110,"NÃO ELEITO"],["Rodrigo Cunha","AL","UNIÃO","MASCULINO","PARDA",41,407220,"2º TURNO"],["Collor","AL","PTB","MASCULINO","BRANCA",73,223585,"NÃO ELEITO"],["Paulo Dantas","AL","MDB","MASCULINO","PARDA",44,708984,"2º TURNO"],["Bombeiro Luciano Fontes","AL","PMB","MASCULINO","PARDA",44,2737,"NÃO ELEITO"],["Gianfranco","AP","PSTU","MASCULINO","PRETA",49,1588,"NÃO ELEITO"],["Clécio","AP","SOLIDARIEDADE","MASCULINO","PARDA",50,222168,"ELEITO"],["Gilvam Borges","AP","MDB","MASCULINO","PARDA",64,4510,"NÃO ELEITO"],["Gesiel De Oliveira","AP","PRTB","MASCULINO","BRANCA",45,8704,"NÃO ELEITO"],["Jaime Nunes","AP","PSD","MASCULINO","BRANCA",63,176208,"NÃO ELEITO"],["Jairo Palheta","AP","PCO","MASCULINO","PRETA",44,0,"NÃO ELEITO"],["Eduardo Braga","AM","MDB","MASCULINO","PARDA",62,401817,"2º TURNO"],["Carol Braz","AM","PDT","FEMININO","BRANCA",42,87114,"NÃO ELEITO"],["Wilson Lima","AM","UNIÃO","MASCULINO","PARDA",46,819784,"2º TURNO"],["Ricardo Nicolau","AM","SOLIDARIEDADE","MASCULINO","BRANCA",47,217588,"NÃO ELEITO"],["Amazonino Mendes","AM","CIDADANIA","MASCULINO","PARDA",83,355377,"NÃO ELEITO"],["Nair Blair","AM","AGIR","FEMININO","PRETA",51,0,"NÃO ELEITO"],["Dr Israel Tuyuka","AM","PSOL","MASCULINO","INDIGENA",49,21229,"NÃO ELEITO"],["Henrique Oliveira","AM","PODE","MASCULINO","PARDA",62,9596,"NÃO ELEITO"],["Kleber Rosa","BA","PSOL","MASCULINO","PRETA",48,48239,"NÃO ELEITO"],["Jerônimo","BA","PT","MASCULINO","INDIGENA",57,4019830,"2º TURNO"],["João Roma","BA","PL","MASCULINO","BRANCA",50,738311,"NÃO ELEITO"],["Acm Neto","BA","UNIÃO","MASCULINO","PARDA",44,3316711,"2º TURNO"],["Marcelo Millet","BA","PCO","MASCULINO","BRANCA",37,0,"NÃO ELEITO"],["Giovani Damico","BA","PCB","MASCULINO","BRANCA",30,5951,"NÃO ELEITO"],["Capitão Wagner","CE","UNIÃO","MASCULINO","BRANCA",44,1649213,"NÃO ELEITO"],["Zé Batista","CE","PSTU","MASCULINO","PARDA",49,1507,"NÃO ELEITO"],["Roberto Cláudio","CE","PDT","MASCULINO","BRANCA",47,734976,"NÃO ELEITO"],["Elmano De Freitas","CE","PT","MASCULINO","PARDA",52,2808300,"ELEITO"],["Serley Leal","CE","UP","MASCULINO","PARDA",41,1881,"NÃO ELEITO"],["Chico Malta","CE","PCB","MASCULINO","PARDA",58,3015,"NÃO ELEITO"],["Leandro Grass","DF","PV","MASCULINO","BRANCA",37,434587,"NÃO ELEITO"],["Keka Bagno","DF","PSOL","FEMININO","PRETA",34,13613,"NÃO ELEITO"],["Robson","DF","PSTU","MASCULINO","PRETA",52,841,"NÃO ELEITO"],["Leila Do Vôlei","DF","PDT","FEMININO","BRANCA",51,79597,"NÃO ELEITO"],["Ibaneis Rocha","DF","MDB","MASCULINO","PARDA",51,832633,"ELEITO"],["Izalci","DF","PSDB","MASCULINO","BRANCA",66,70584,"NÃO ELEITO"],["Parente","DF","PSB","MASCULINO","BRANCA",45,0,""],["Lucas Salles","DF","DC","MASCULINO","BRANCA",59,4218,"NÃO ELEITO"],["Coronel Moreno","DF","PTB","MASCULINO","BRANCA",51,94100,"NÃO ELEITO"],["Renan Arruda","DF","PCO","MASCULINO","PARDA",58,0,""],["Teodoro Da Cruz Téo","DF","PCB","MASCULINO","PARDA",64,1155,"NÃO ELEITO"],["Paulo Octávio Po","DF","PSD","MASCULINO","BRANCA",73,123715,"NÃO ELEITO"],["Aridelmo ","ES","NOVO","MASCULINO","BRANCA",58,15786,"NÃO ELEITO"],["Capitão Vinicius Sousa","ES","PSTU","MASCULINO","PRETA",39,4505,"NÃO ELEITO"],["Renato Casagrande","ES","PSB","MASCULINO","BRANCA",62,976652,"2º TURNO"],["Audifax","ES","REDE","MASCULINO","PARDA",58,135512,"NÃO ELEITO"],["Manato","ES","PL","MASCULINO","BRANCA",65,800598,"2º TURNO"],["Claudio Paiva","ES","PRTB","MASCULINO","BRANCA",63,1418,"NÃO ELEITO"],["Guerino Zanon","ES","PSD","MASCULINO","BRANCA",66,146177,"NÃO ELEITO"],["Gustavo Mendanha","GO","PATRIOTA","MASCULINO","BRANCA",40,879031,"NÃO ELEITO"],["Edigar Diniz","GO","NOVO","MASCULINO","PARDA",46,9565,"NÃO ELEITO"],["Ronaldo Caiado","GO","UNIÃO","MASCULINO","BRANCA",73,1806892,"ELEITO"],["Wolmir Amado","GO","PT","MASCULINO","BRANCA",61,243561,"NÃO ELEITO"],["Major Vitor Hugo","GO","PL","MASCULINO","PARDA",45,516579,"NÃO ELEITO"],["Cintia Dias","GO","PSOL","FEMININO","PARDA",45,19577,"NÃO ELEITO"],["Professora Helga","GO","PCB","FEMININO","BRANCA",42,6993,"NÃO ELEITO"],["Vinícius Paixão","GO","PCO","MASCULINO","BRANCA",37,0,"NÃO ELEITO"],["Professor Pantaleão","GO","UP","MASCULINO","BRANCA",72,5400,"NÃO ELEITO"],["Weverton","MA","PDT","MASCULINO","PRETA",43,714352,"NÃO ELEITO"],["Hertz Dias","MA","PSTU","MASCULINO","PRETA",52,5191,"NÃO ELEITO"],["Simplicio","MA","SOLIDARIEDADE","MASCULINO","BRANCA",53,5009,"NÃO ELEITO"],["Edivaldo","MA","PSD","MASCULINO","BRANCA",44,86573,"NÃO ELEITO"],["Frankle Costa","MA","PCB","MASCULINO","BRANCA",44,1889,"NÃO ELEITO"],["Lahesio Bonfim","MA","PSC","MASCULINO","PARDA",44,857744,"NÃO ELEITO"],["Professor Joas Moraes","MA","DC","MASCULINO","PRETA",53,2310,"NÃO ELEITO"],["Carlos Brandão","MA","PSB","MASCULINO","BRANCA",64,1769187,"ELEITO"],["Enilton Rodrigues","MA","PSOL","MASCULINO","PARDA",43,7135,"NÃO ELEITO"],["Moisés Franz","MT","PSOL","MASCULINO","PARDA",56,12948,"NÃO ELEITO"],["Mauro Mendes","MT","UNIÃO","MASCULINO","BRANCA",58,1114549,"ELEITO"],["Marcia Pinheiro","MT","PV","FEMININO","BRANCA",54,267172,"NÃO ELEITO"],["Pastor Marcos Ritela","MT","PTB","MASCULINO","BRANCA",45,233543,"NÃO ELEITO"],["Adonis Marcos","MS","PSOL","MASCULINO","BRANCA",38,3251,"NÃO ELEITO"],["Rose Modesto","MS","UNIÃO","FEMININO","PARDA",45,178599,"NÃO ELEITO"],["Eduardo Riedel","MS","PSDB","MASCULINO","BRANCA",53,361981,"2º TURNO"],["André Puccinelli","MS","MDB","MASCULINO","BRANCA",74,247093,"NÃO ELEITO"],["Marquinhos Trad","MS","PSD","MASCULINO","BRANCA",58,124795,"NÃO ELEITO"],["Giselle","MS","PT","FEMININO","BRANCA",54,135556,"NÃO ELEITO"],["Magno De Souza","MS","PCO","MASCULINO","PARDA",39,0,"NÃO ELEITO"],["Capitão Contar","MS","PRTB","MASCULINO","BRANCA",39,384275,"2º TURNO"],["Renata Regina","MG","PCB","FEMININO","PRETA",36,12514,"NÃO ELEITO"],["Lorene Figueiredo","MG","PSOL","FEMININO","PARDA",56,44898,"NÃO ELEITO"],["Kalil","MG","PSD","MASCULINO","BRANCA",64,3805182,"NÃO ELEITO"],["Marcus Pestana","MG","PSDB","MASCULINO","BRANCA",62,60637,"NÃO ELEITO"],["Vanessa Portugal","MG","PSTU","FEMININO","BRANCA",52,12009,"NÃO ELEITO"],["Carlos Viana","MG","PL","MASCULINO","PARDA",60,783800,"NÃO ELEITO"],["Indira Xavier","MG","UP","FEMININO","PRETA",38,15604,"NÃO ELEITO"],["Zema","MG","NOVO","MASCULINO","BRANCA",58,6094136,"ELEITO"],["Lourdes Francisco","MG","PCO","FEMININO","PRETA",61,0,"NÃO ELEITO"],["Cabo Tristao","MG","PMB","MASCULINO","BRANCA",36,15774,"NÃO ELEITO"],["Zequinha Marinho","PA","PL","MASCULINO","BRANCA",63,1201079,"NÃO ELEITO"],["Adolfo Oliveira","PA","PSOL","MASCULINO","BRANCA",37,56830,"NÃO ELEITO"],["Cleber Rabelo","PA","PSTU","MASCULINO","PRETA",50,5053,"NÃO ELEITO"],["Helder","PA","MDB","MASCULINO","BRANCA",43,3117276,"ELEITO"],["Dr. Felipe","PA","PRTB","MASCULINO","BRANCA",38,31402,"NÃO ELEITO"],["Paulo Roseira","PA","AGIR","MASCULINO","BRANCA",64,1309,"NÃO ELEITO"],["Major Marcony","PA","SOLIDARIEDADE","MASCULINO","PARDA",51,9183,"NÃO ELEITO"],["Shirley Helena Rolim De Souza","PA","PROS","FEMININO","PRETA",49,0,""],["Sofia Couto","PA","PMB","FEMININO","PRETA",56,5355,"NÃO ELEITO"],["Nascimento","PB","PSTU","MASCULINO","PARDA",48,978,"NÃO ELEITO"],["João","PB","PSB","MASCULINO","BRANCA",69,863174,"2º TURNO"],["Pedro Cunha Lima","PB","PSDB","MASCULINO","BRANCA",34,520155,"2º TURNO"],["Adjany Simplicio","PB","PSOL","FEMININO","PARDA",45,9567,"NÃO ELEITO"],["Major Fábio","PB","PRTB","MASCULINO","PARDA",53,2455,"NÃO ELEITO"],["Veneziano","PB","MDB","MASCULINO","BRANCA",52,373511,"NÃO ELEITO"],["Nilvan Ferreira","PB","PL","MASCULINO","PRETA",49,406604,"NÃO ELEITO"],["Adriano Trajano","PB","PCO","MASCULINO","PARDA",49,0,"NÃO ELEITO"],["Requião","PR","PT","MASCULINO","BRANCA",82,1598204,"NÃO ELEITO"],["Professor Ivan","PR","PSTU","MASCULINO","BRANCA",53,4502,"NÃO ELEITO"],["Carlos Massa Ratinho Junior","PR","PSD","MASCULINO","BRANCA",41,4243292,"ELEITO"],["Gomyde","PR","PDT","MASCULINO","BRANCA",52,126945,"NÃO ELEITO"],["Professora Angela","PR","PSOL","FEMININO","BRANCA",45,43176,"NÃO ELEITO"],["Vivi Motta","PR","PCB","FEMININO","BRANCA",31,13577,"NÃO ELEITO"],["Joni Correia","PR","DC","MASCULINO","BRANCA",46,50729,"NÃO ELEITO"],["Solange Ferreira Bueno","PR","PMN","FEMININO","BRANCA",55,0,"NÃO ELEITO"],["Adriano Teixeira","PR","PCO","MASCULINO","PARDA",35,2096,"NÃO ELEITO"],["Claudia Ribeiro","PE","PSTU","FEMININO","BRANCA",51,1745,"NÃO ELEITO"],["Anderson Ferreira","PE","PL","MASCULINO","BRANCA",50,890220,"NÃO ELEITO"],["Raquel Lyra","PE","PSDB","FEMININO","BRANCA",44,1009556,"2º TURNO"],["Miguel Coelho","PE","UNIÃO","MASCULINO","BRANCA",32,884941,"NÃO ELEITO"],["Marília Arraes","PE","SOLIDARIEDADE","FEMININO","BRANCA",38,1175651,"2º TURNO"],["Jadilson Bombeiro","PE","PMB","MASCULINO","PARDA",44,2435,"NÃO ELEITO"],["Danilo Cabral","PE","PSB","MASCULINO","BRANCA",55,885994,"NÃO ELEITO"],["Pastor Wellington","PE","PTB","MASCULINO","BRANCA",49,8020,"NÃO ELEITO"],["João Arnaldo","PE","PSOL","MASCULINO","BRANCA",48,12558,"NÃO ELEITO"],["Jones Manoel","PE","PCB","MASCULINO","PRETA",33,33931,"NÃO ELEITO"],["Ubiracy Olímpio","PE","PCO","MASCULINO","PRETA",62,0,""],["Silvio Mendes","PI","UNIÃO","MASCULINO","BRANCA",73,811806,"NÃO ELEITO"],["Coronel Diego Melo","PI","PL","MASCULINO","BRANCA",43,0,""],["Rafael Fonteles","PI","PT","MASCULINO","BRANCA",37,1115139,"ELEITO"],["Geraldo Carvalho","PI","PSTU","MASCULINO","PRETA",64,1425,"NÃO ELEITO"],["Gustavo Henrique","PI","PATRIOTA","MASCULINO","BRANCA",49,1027,"NÃO ELEITO"],["Madalena Nunes","PI","PSOL","FEMININO","PARDA",60,4759,"NÃO ELEITO"],["Lourdes Melo","PI","PCO","FEMININO","PARDA",69,0,"NÃO ELEITO"],["Ravenna Castro","PI","PMN","FEMININO","PARDA",36,1167,"NÃO ELEITO"],["Gessy Lima","PI","PSC","FEMININO","BRANCA",32,0,"NÃO ELEITO"],["Paulo Ganime ","RJ","NOVO","MASCULINO","BRANCA",39,446580,"NÃO ELEITO"],["Marcelo Freixo","RJ","PSB","MASCULINO","BRANCA",55,2300980,"NÃO ELEITO"],["Juliete","RJ","UP","FEMININO","BRANCA",33,27344,"NÃO ELEITO"],["Rodrigo Neves","RJ","PDT","MASCULINO","BRANCA",46,672291,"NÃO ELEITO"],["Cláudio Castro","RJ","PL","MASCULINO","BRANCA",44,4930288,"ELEITO"],["Cyro Garcia","RJ","PSTU","MASCULINO","PRETA",68,12627,"NÃO ELEITO"],["Wilson Witzel","RJ","PMB","MASCULINO","BRANCA",55,0,""],["Luiz Eugênio","RJ","PCO","MASCULINO","BRANCA",61,0,""],["Eduardo Serra","RJ","PCB","MASCULINO","BRANCA",67,10852,"NÃO ELEITO"],["Nazareno Neris","RN","PMN","MASCULINO","PARDA",48,1325,"NÃO ELEITO"],["Fatima Bezerra","RN","PT","FEMININO","PARDA",67,1066496,"ELEITO"],["Clorisa Linhares","RN","PMB","FEMININO","BRANCA",50,39011,"NÃO ELEITO"],["Fabio Dantas","RN","SOLIDARIEDADE","MASCULINO","BRANCA",51,406461,"NÃO ELEITO"],["Rosália Fernandes","RN","PSTU","FEMININO","BRANCA",55,2437,"NÃO ELEITO"],["Bento","RN","PRTB","MASCULINO","PARDA",60,1178,"NÃO ELEITO"],["Rodrigo Vieira","RN","DC","MASCULINO","BRANCA",42,1045,"NÃO ELEITO"],["Capitão Styvenson","RN","PODE","MASCULINO","PARDA",46,307330,"NÃO ELEITO"],["Danniel Morais","RN","PSOL","MASCULINO","BRANCA",40,3691,"NÃO ELEITO"],["Edegar Pretto","RS","PT","MASCULINO","BRANCA",51,1700374,"NÃO ELEITO"],["Vicente Bogo","RS","PSB","MASCULINO","BRANCA",65,17222,"NÃO ELEITO"],["Rejane De Oliveira","RS","PSTU","FEMININO","PRETA",62,6252,"NÃO ELEITO"],["Ricardo Jobim","RS","NOVO","MASCULINO","BRANCA",47,38887,"NÃO ELEITO"],["Eduardo Leite","RS","PSDB","MASCULINO","BRANCA",38,1702815,"2º TURNO"],["Onyx Lorenzoni","RS","PL","MASCULINO","BRANCA",68,2382026,"2º TURNO"],["Argenta","RS","PSC","MASCULINO","BRANCA",70,126899,"NÃO ELEITO"],["Vieira Da Cunha","RS","PDT","MASCULINO","BRANCA",63,101611,"NÃO ELEITO"],["Luis Carlos Heinze","RS","PP","MASCULINO","BRANCA",72,271540,"NÃO ELEITO"],["Carlos Messalla","RS","PCB","MASCULINO","PARDA",46,4003,"NÃO ELEITO"],["Paulo Roberto","RS","PCO","MASCULINO","PRETA",40,0,""],["Ivo Cassol","RO","PP","MASCULINO","BRANCA",64,0,""],["Coronel Marcos Rocha","RO","UNIÃO","MASCULINO","PARDA",54,330656,"2º TURNO"],["Pimenta De Rondonia","RO","PSOL","MASCULINO","PRETA",58,3660,"NÃO ELEITO"],["Marcos Rogerio","RO","PL","MASCULINO","PARDA",44,315035,"2º TURNO"],["Comendador Val Queiroz","RO","AGIR","MASCULINO","PRETA",46,0,""],["Léo Moraes","RO","PODE","MASCULINO","BRANCA",39,119583,"NÃO ELEITO"],["Daniel Pereira","RO","SOLIDARIEDADE","MASCULINO","AMARELA",57,81421,"NÃO ELEITO"],["Teresa Surita","RR","MDB","FEMININO","BRANCA",66,118856,"NÃO ELEITO"],["Antonio Denarium","RR","PP","MASCULINO","BRANCA",59,163167,"ELEITO"],["Fábio Almeida","RR","PSOL","MASCULINO","PARDA",48,3843,"NÃO ELEITO"],["Rudson Leite","RR","PV","MASCULINO","PARDA",59,1189,"NÃO ELEITO"],["Juraci Escurinho","RR","PDT","MASCULINO","PARDA",50,1878,"NÃO ELEITO"],["Odair Tramontin","SC","NOVO","MASCULINO","BRANCA",61,114087,"NÃO ELEITO"],["Moisés","SC","REPUBLICANOS","MASCULINO","BRANCA",55,693426,"NÃO ELEITO"],["Professor Alex Alano","SC","PSTU","MASCULINO","BRANCA",47,4395,"NÃO ELEITO"],["Jorginho Mello","SC","PL","MASCULINO","BRANCA",66,1575912,"2º TURNO"],["Gean Loureiro","SC","UNIÃO","MASCULINO","BRANCA",50,555615,"NÃO ELEITO"],["Ralf Zimmer","SC","PROS","MASCULINO","BRANCA",43,3828,"NÃO ELEITO"],["Jorge Boeira","SC","PDT","MASCULINO","BRANCA",67,24809,"NÃO ELEITO"],["Décio Lima","SC","PT","MASCULINO","BRANCA",62,710859,"2º TURNO"],["Esperidião Amin","SC","PP","MASCULINO","BRANCA",75,398092,"NÃO ELEITO"],["Leandro Borges","SC","PCO","MASCULINO","BRANCA",32,0,"NÃO ELEITO"],["Vinicius Poit","SP","NOVO","MASCULINO","BRANCA",37,388974,"NÃO ELEITO"],["Carol Vigliar","SP","UP","FEMININO","BRANCA",41,88767,"NÃO ELEITO"],["Altino","SP","PSTU","MASCULINO","BRANCA",56,14859,"NÃO ELEITO"],["Rodrigo Garcia","SP","PSDB","MASCULINO","BRANCA",48,4296293,"NÃO ELEITO"],["Fernando Haddad","SP","PT","MASCULINO","BRANCA",60,8337139,"2º TURNO"],["Tarcísio","SP","REPUBLICANOS","MASCULINO","BRANCA",47,9881995,"2º TURNO"],["Gabriel Colombo","SP","PCB","MASCULINO","BRANCA",33,46727,"NÃO ELEITO"],["Elvis Cezar","SP","PDT","MASCULINO","BRANCA",46,281712,"NÃO ELEITO"],["Edson Dorta","SP","PCO","MASCULINO","BRANCA",51,5305,"NÃO ELEITO"],["Antonio Jorge","SP","DC","MASCULINO","BRANCA",69,10778,"NÃO ELEITO"],["Delegado Alessandro","SE","PSDB","MASCULINO","PARDA",47,82495,"NÃO ELEITO"],["Fábio","SE","PSD","MASCULINO","BRANCA",46,294936,"2º TURNO"],["Prof Aroldo Felix","SE","UP","MASCULINO","PARDA",40,1044,"NÃO ELEITO"],["Dr Cláudio Médico Geriatra","SE","DC","MASCULINO","PARDA",54,2655,"NÃO ELEITO"],["Niully Campos","SE","PSOL","FEMININO","PARDA",34,37366,"NÃO ELEITO"],["Rogério Carvalho","SE","PT","MASCULINO","BRANCA",54,338796,"2º TURNO"],["Valmir De Francisquinho","SE","PL","MASCULINO","PARDA",54,0,""],["Elinos Sabino","SE","PSTU","MASCULINO","PARDA",59,646,"NÃO ELEITO"],["Jorge Alberto","SE","PROS","MASCULINO","BRANCA",70,0,""],["Karol Chaves","TO","PSOL","FEMININO","PRETA",41,2494,"NÃO ELEITO"],["Carmen Hannud","TO","PCO","FEMININO","BRANCA",31,0,"NÃO ELEITO"],["Ronaldo Dimas","TO","PL","MASCULINO","BRANCA",61,186361,"NÃO ELEITO"],["Paulo Mourão","TO","PT","MASCULINO","BRANCA",67,88143,"NÃO ELEITO"],["Wanderlei Barbosa","TO","REPUBLICANOS","MASCULINO","PARDA",59,481496,"ELEITO"],["Coronel Ricardo Macedo","TO","PMB","MASCULINO","BRANCA",58,5043,"NÃO ELEITO"],["Irajá","TO","PSD","MASCULINO","PARDA",40,63048,"NÃO ELEITO"],["Dr Luciano Do Oswaldo Cruz","TO","DC","MASCULINO","BRANCA",48,1232,"NÃO ELEITO"]];

  var CANDIDATOS = DADOS_BRUTOS.map(function (r) {
    return {
      nome_urna: r[0],
      sigla_uf: r[1],
      sigla_partido: r[2],
      genero: r[3],
      raca: r[4],
      idade: r[5],
      votos: r[6],
      resultado: r[7],
    };
  });

  var DEFAULT_SQL = "SELECT nome_urna, sigla_uf, sigla_partido, votos\nFROM candidatos\nORDER BY votos DESC\nLIMIT 5;";

  function erroColuna(nome) {
    return 'Coluna "' + nome + '" não existe na tabela candidatos. Colunas disponíveis: ' + COLUNAS.join(", ") + ".";
  }

  function extrairStrings(sql) {
    var strings = [];
    var out = "";
    var i = 0;
    while (i < sql.length) {
      var ch = sql[i];
      if (ch === "'") {
        var val = "";
        i++;
        while (i < sql.length) {
          if (sql[i] === "'" && sql[i + 1] === "'") {
            val += "'";
            i += 2;
          } else if (sql[i] === "'") {
            i++;
            break;
          } else {
            val += sql[i++];
          }
        }
        var token = "__STR" + strings.length + "__";
        strings.push(val);
        out += token;
      } else if (ch === "-" && sql[i + 1] === "-") {
        while (i < sql.length && sql[i] !== "\n") i++;
      } else if (ch === "/" && sql[i + 1] === "*") {
        i += 2;
        while (i < sql.length && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
        i += 2;
      } else {
        out += ch;
        i++;
      }
    }
    return { sql: out, strings: strings };
  }

  function splitTopLevel(str, sep) {
    var res = [];
    var depth = 0;
    var cur = "";
    var upper = str.toUpperCase();
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if (c === "(") depth++;
      else if (c === ")") depth = Math.max(0, depth - 1);
      if (depth === 0) {
        if (sep === ",") {
          if (c === ",") {
            res.push(cur.trim());
            cur = "";
            continue;
          }
        } else {
          var re = new RegExp("^" + sep + "(?=[\\s(])", "i");
          var prevOk = i === 0 || /[\s)]/.test(str[i - 1]);
          if (prevOk && re.test(upper.slice(i))) {
            res.push(cur.trim());
            cur = "";
            i += sep.length - 1;
            continue;
          }
        }
      }
      cur += c;
    }
    if (cur.trim()) res.push(cur.trim());
    return res;
  }

  function limparColuna(raw, alias) {
    var s = raw.trim();
    if (alias) {
      var p1 = alias.toLowerCase() + ".";
      if (s.toLowerCase().indexOf(p1) === 0) s = s.slice(p1.length);
    }
    if (s.toLowerCase().indexOf("candidatos.") === 0) s = s.slice("candidatos.".length);
    return s.toLowerCase();
  }

  function validarColuna(raw, alias) {
    var col = limparColuna(raw, alias);
    if (COLUNAS.indexOf(col) === -1) throw new Error(erroColuna(raw.trim()));
    return col;
  }

  function resolverValor(token, strings) {
    var t = token.trim();
    var m = t.match(/^__STR(\d+)__$/);
    if (m) return strings[+m[1]];
    if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
    if (/^null$/i.test(t)) return null;
    if (/^true$/i.test(t)) return true;
    if (/^false$/i.test(t)) return false;
    return t;
  }

  function likeParaRegex(padrao, ci) {
    var esc = padrao.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/%/g, ".*")
      .replace(/_/g, ".");
    return new RegExp("^" + esc + "$", ci ? "i" : "");
  }

  function compararValores(a, b) {
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;
    if (typeof a === "number" && typeof b === "number") return a - b;
    return String(a).localeCompare(String(b), "pt-BR");
  }

  function avaliarPredicado(cond, contexto, alias, strings, modoGrupo) {
    var c = cond.trim();
    while (c[0] === "(" && c[c.length - 1] === ")") {
      var inner = c.slice(1, -1).trim();
      var depth = 0, balanced = true;
      for (var i = 0; i < inner.length; i++) {
        if (inner[i] === "(") depth++;
        else if (inner[i] === ")") {
          depth--;
          if (depth < 0) { balanced = false; break; }
        }
      }
      if (balanced && depth === 0) c = inner;
      else break;
    }

    if (/^NOT\s+/i.test(c)) {
      return !avaliarPredicado(c.slice(c.search(/\s+/)).trim(), contexto, alias, strings, modoGrupo);
    }

    // Protege BETWEEN a AND b antes de quebrar AND
    var protegido = c.replace(/\bBETWEEN\s+([^\s]+)\s+AND\s+([^\s]+)/gi, "BETWEEN($1,$2)");
    var orParts = splitTopLevel(protegido, "OR");
    if (orParts.length > 1) {
      return orParts.some(function (p) { return avaliarPredicado(p, contexto, alias, strings, modoGrupo); });
    }
    var andParts = splitTopLevel(protegido, "AND");
    if (andParts.length > 1) {
      return andParts.every(function (p) { return avaliarPredicado(p, contexto, alias, strings, modoGrupo); });
    }

    var mBet = c.match(/^(.+?)\s+(NOT\s+)?BETWEEN\(([^,]+),([^)]+)\)$/i) ||
               c.match(/^(.+?)\s+(NOT\s+)?BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
    if (mBet) {
      var valBet = obterValorExpr(mBet[1], contexto, alias, modoGrupo);
      var v1 = resolverValor(mBet[3], strings);
      var v2 = resolverValor(mBet[4], strings);
      var okBet = valBet != null && valBet >= v1 && valBet <= v2;
      return mBet[2] ? !okBet : okBet;
    }

    var mNull = c.match(/^(.+?)\s+IS\s+(NOT\s+)?NULL$/i);
    if (mNull) {
      var vn = obterValorExpr(mNull[1], contexto, alias, modoGrupo);
      return mNull[2] ? vn != null : vn == null;
    }

    var mIn = c.match(/^(.+?)\s+(NOT\s+)?IN\s*\(([^)]+)\)$/i);
    if (mIn) {
      var vi = obterValorExpr(mIn[1], contexto, alias, modoGrupo);
      var lista = splitTopLevel(mIn[3], ",").map(function (x) { return resolverValor(x, strings); });
      var achou = lista.some(function (item) {
        if (typeof vi === "number" && typeof item === "number") return vi === item;
        return String(vi) === String(item);
      });
      return mIn[2] ? !achou : achou;
    }

    var mLike = c.match(/^(.+?)\s+(NOT\s+)?(I?LIKE)\s+(.+)$/i);
    if (mLike) {
      var vl = obterValorExpr(mLike[1], contexto, alias, modoGrupo);
      var pat = resolverValor(mLike[4], strings);
      if (vl == null || pat == null) return false;
      var re = likeParaRegex(String(pat), /^ILIKE$/i.test(mLike[3]));
      var match = re.test(String(vl));
      return mLike[2] ? !match : match;
    }

    var mOp = c.match(/^(.+?)\s*(!=|<>|>=|<=|=|>|<)\s*(.+)$/);
    if (mOp) {
      var lhs = obterValorExpr(mOp[1], contexto, alias, modoGrupo);
      var rhs = resolverValor(mOp[3], strings);
      if (lhs == null || rhs == null) return false;
      var op = mOp[2];
      if (typeof lhs === "number" || typeof rhs === "number") {
        var na = Number(lhs), nb = Number(rhs);
        if (isNaN(na) || isNaN(nb)) return false;
        if (op === "=") return na === nb;
        if (op === "!=" || op === "<>") return na !== nb;
        if (op === ">") return na > nb;
        if (op === ">=") return na >= nb;
        if (op === "<") return na < nb;
        if (op === "<=") return na <= nb;
      }
      var sa = String(lhs), sb = String(rhs);
      if (op === "=") return sa === sb;
      if (op === "!=" || op === "<>") return sa !== sb;
      if (op === ">") return sa > sb;
      if (op === ">=") return sa >= sb;
      if (op === "<") return sa < sb;
      if (op === "<=") return sa <= sb;
    }

    throw new Error("Não entendi a condição: " + c.replace(/__STR(\d+)__/g, function (_, n) { return "'" + strings[+n] + "'"; }));
  }

  function parseAgregacao(expr, alias) {
    var s = expr.trim();
    var mRound = s.match(/^ROUND\s*\(\s*(.+?)\s*(?:,\s*(\d+)\s*)?\)$/i);
    var casas = null;
    if (mRound) {
      s = mRound[1].trim();
      casas = mRound[2] != null ? +mRound[2] : 0;
    }
    var mAgg = s.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(DISTINCT\s+)?(.+?)\s*\)$/i);
    if (!mAgg) return null;
    var fn = mAgg[1].toUpperCase();
    var distinct = !!mAgg[2];
    var arg = mAgg[3].trim();
    var col = arg === "*" ? "*" : validarColuna(arg, alias);
    if (fn === "COUNT" && col === "*" && distinct) throw new Error("Use COUNT(DISTINCT coluna) especificando uma coluna.");
    return { fn: fn, distinct: distinct, col: col, casas: casas };
  }

  function calcularAgregacao(agg, rows) {
    if (agg.fn === "COUNT" && agg.col === "*") return rows.length;
    var vals = [];
    for (var i = 0; i < rows.length; i++) {
      var v = rows[i][agg.col];
      if (v != null && v !== "") vals.push(v);
    }
    if (agg.distinct) {
      var vistos = Object.create(null);
      var unicos = [];
      for (var j = 0; j < vals.length; j++) {
        var k = typeof vals[j] + ":" + vals[j];
        if (!vistos[k]) { vistos[k] = true; unicos.push(vals[j]); }
      }
      vals = unicos;
    }
    if (agg.fn === "COUNT") return vals.length;
    if (!vals.length) return null;
    var res;
    if (agg.fn === "SUM") {
      if (!NUMERICAS[agg.col]) throw new Error('SUM funciona apenas em colunas numéricas (idade, votos).');
      res = vals.reduce(function (a, b) { return a + Number(b); }, 0);
    } else if (agg.fn === "AVG") {
      if (!NUMERICAS[agg.col]) throw new Error('AVG funciona apenas em colunas numéricas (idade, votos).');
      res = vals.reduce(function (a, b) { return a + Number(b); }, 0) / vals.length;
    } else if (agg.fn === "MIN") {
      res = vals.reduce(function (a, b) { return compararValores(a, b) <= 0 ? a : b; });
    } else if (agg.fn === "MAX") {
      res = vals.reduce(function (a, b) { return compararValores(a, b) >= 0 ? a : b; });
    }
    if (agg.casas != null && typeof res === "number") {
      var f = Math.pow(10, agg.casas);
      res = Math.round(res * f) / f;
    } else if (agg.fn === "AVG" && typeof res === "number") {
      res = Math.round(res * 100) / 100;
    }
    return res;
  }

  function obterValorExpr(expr, contexto, alias, modoGrupo) {
    if (modoGrupo) {
      var key = expr.trim().toLowerCase();
      if (Object.prototype.hasOwnProperty.call(contexto.apelidos, key)) return contexto.apelidos[key];
      var agg = parseAgregacao(expr, alias);
      if (agg) return calcularAgregacao(agg, contexto.rows);
      var col = validarColuna(expr, alias);
      return contexto.rows[0] ? contexto.rows[0][col] : null;
    }
    var aggSimples = parseAgregacao(expr, alias);
    if (aggSimples) throw new Error("Agregações em WHERE não são permitidas; use HAVING com GROUP BY.");
    var c = validarColuna(expr, alias);
    return contexto[c];
  }

  function dividirClausulas(sqlLimpo) {
    var tokens = [];
    var upper = sqlLimpo.toUpperCase();
    var depth = 0;
    var chaves = ["SELECT", "FROM", "WHERE", "GROUP BY", "HAVING", "ORDER BY", "LIMIT", "OFFSET"];
    for (var i = 0; i < sqlLimpo.length; i++) {
      if (sqlLimpo[i] === "(") depth++;
      else if (sqlLimpo[i] === ")") depth = Math.max(0, depth - 1);
      if (depth !== 0) continue;
      var prevOk = i === 0 || /[\s)]/.test(sqlLimpo[i - 1]);
      if (!prevOk) continue;
      for (var k = 0; k < chaves.length; k++) {
        var kw = chaves[k];
        var nextChar = sqlLimpo[i + kw.length];
        if (upper.slice(i, i + kw.length) === kw && (!nextChar || /[\s(*]/.test(nextChar))) {
          tokens.push({ kw: kw, pos: i, end: i + kw.length });
          i += kw.length - 1;
          break;
        }
      }
    }
    var partes = {};
    for (var j = 0; j < tokens.length; j++) {
      var cur = tokens[j];
      var prox = tokens[j + 1];
      var conteudo = sqlLimpo.slice(cur.end, prox ? prox.pos : sqlLimpo.length).trim();
      if (!partes[cur.kw]) partes[cur.kw] = conteudo;
    }
    return partes;
  }

  function executarMiniSQL(sqlBruto) {
    var t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    var prep = extrairStrings(sqlBruto || "");
    var sql = prep.sql.trim().replace(/;+\s*$/, "").trim();
    if (!sql) return { erro: "Escreva uma consulta SQL para executar." };

    if (/^WITH\b/i.test(sql)) {
      return {
        erro: "CTEs (WITH) ficam disponíveis no Lab SQL completo.",
        conviteDemo: true,
      };
    }
    if (!/^SELECT\b/i.test(sql)) {
      return {
        erro: "Nesta prévia rodam apenas consultas SELECT. Para explorar o banco inteiro, abra a demo completa.",
        conviteDemo: true,
      };
    }
    if (/\bJOIN\b/i.test(sql)) {
      return {
        erro: "Esta prévia tem só a tabela candidatos (223 governadores de 2022). Para testar JOIN entre tabelas, abra o Lab SQL completo.",
        conviteDemo: true,
      };
    }

    try {
      var partes = dividirClausulas(sql);
      if (!partes["SELECT"]) return { erro: "Informe quais colunas você quer selecionar depois do SELECT." };
      if (!partes["FROM"]) return { erro: "Faltou o FROM candidatos na consulta." };

      var fromParts = partes["FROM"].trim().split(/\s+/);
      var tabela = fromParts[0].toLowerCase();
      if (tabela !== "candidatos") {
        return {
          erro: 'A tabela "' + fromParts[0] + '" não está nesta prévia (aqui temos só candidatos, com os 223 governadores de 2022).',
          conviteDemo: true,
        };
      }
      var alias = null;
      if (fromParts.length >= 3 && /^AS$/i.test(fromParts[1])) alias = fromParts[2];
      else if (fromParts.length >= 2) alias = fromParts[1];

      // Parse SELECT
      var selBruto = partes["SELECT"].trim();
      var distinct = false;
      if (/^DISTINCT\b/i.test(selBruto)) {
        distinct = true;
        selBruto = selBruto.slice(8).trim();
      }
      var itensBrutos = splitTopLevel(selBruto, ",");
      var itens = [];
      var temAgg = false;
      for (var i = 0; i < itensBrutos.length; i++) {
        var it = itensBrutos[i];
        var mAs = it.match(/^(.+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
        var exprRaw = mAs ? mAs[1].trim() : it.trim();
        var apelido = mAs ? mAs[2].trim() : null;
        if (!mAs) {
          var mAp = it.match(/^([a-zA-Z_][a-zA-Z0-9_.]*|\S+\([^)]*\))\s+([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (mAp && !/^DISTINCT$/i.test(mAp[1])) {
            exprRaw = mAp[1].trim();
            apelido = mAp[2].trim();
          }
        }
        if (exprRaw === "*") {
          for (var cIdx = 0; cIdx < COLUNAS.length; cIdx++) {
            itens.push({ tipo: "col", col: COLUNAS[cIdx], nome: COLUNAS[cIdx] });
          }
          continue;
        }
        var agg = parseAgregacao(exprRaw, alias);
        if (agg) {
          temAgg = true;
          itens.push({
            tipo: "agg",
            agg: agg,
            nome: apelido || (agg.fn.toLowerCase() + (agg.col === "*" ? "" : "_" + agg.col)),
          });
        } else {
          var colName = validarColuna(exprRaw, alias);
          itens.push({ tipo: "col", col: colName, nome: apelido || colName });
        }
      }

      // WHERE
      var filtradas = CANDIDATOS;
      if (partes["WHERE"]) {
        filtradas = CANDIDATOS.filter(function (row) {
          return avaliarPredicado(partes["WHERE"], row, alias, prep.strings, false);
        });
      }

      // GROUP BY + Agregação
      var groupCols = partes["GROUP BY"]
        ? splitTopLevel(partes["GROUP BY"], ",").map(function (g) { return validarColuna(g, alias); })
        : [];
      if (partes["HAVING"] && !groupCols.length && !temAgg) {
        throw new Error("HAVING exige GROUP BY ou função de agregação.");
      }

      var saidas = [];
      if (groupCols.length || temAgg) {
        for (var k = 0; k < itens.length; k++) {
          if (itens[k].tipo === "col" && groupCols.indexOf(itens[k].col) === -1) {
            throw new Error('A coluna "' + itens[k].col + '" precisa estar no GROUP BY ou dentro de uma função como COUNT/SUM.');
          }
        }
        var gruposMap = Object.create(null);
        var gruposOrdem = [];
        for (var rIdx = 0; rIdx < filtradas.length; rIdx++) {
          var row = filtradas[rIdx];
          var chave = groupCols.map(function (gc) { return row[gc] == null ? "\0NULL" : String(row[gc]); }).join("\u0001");
          if (!gruposMap[chave]) {
            gruposMap[chave] = [];
            gruposOrdem.push(gruposMap[chave]);
          }
          gruposMap[chave].push(row);
        }
        if (!groupCols.length && temAgg && gruposOrdem.length === 0) {
          gruposOrdem.push([]);
        }
        for (var gIdx = 0; gIdx < gruposOrdem.length; gIdx++) {
          var gRows = gruposOrdem[gIdx];
          var obj = {};
          var apelidos = Object.create(null);
          for (var pIdx = 0; pIdx < itens.length; pIdx++) {
            var item = itens[pIdx];
            var v = item.tipo === "agg"
              ? calcularAgregacao(item.agg, gRows)
              : (gRows[0] ? gRows[0][item.col] : null);
            obj[item.nome] = v;
            apelidos[item.nome.toLowerCase()] = v;
          }
          if (partes["HAVING"]) {
            var okHav = avaliarPredicado(partes["HAVING"], { rows: gRows, apelidos: apelidos }, alias, prep.strings, true);
            if (!okHav) continue;
          }
          saidas.push({ out: obj, refRows: gRows, apelidos: apelidos });
        }
      } else {
        for (var fIdx = 0; fIdx < filtradas.length; fIdx++) {
          var fRow = filtradas[fIdx];
          var o = {};
          var aps = Object.create(null);
          for (var sIdx = 0; sIdx < itens.length; sIdx++) {
            var itSel = itens[sIdx];
            var val = fRow[itSel.col];
            o[itSel.nome] = val;
            aps[itSel.nome.toLowerCase()] = val;
          }
          saidas.push({ out: o, raw: fRow, apelidos: aps });
        }
        if (distinct) {
          var vistosOut = Object.create(null);
          saidas = saidas.filter(function (entry) {
            var key = itens.map(function (it) { return entry.out[it.nome]; }).join("\u0001");
            if (vistosOut[key]) return false;
            vistosOut[key] = true;
            return true;
          });
        }
      }

      // ORDER BY
      if (partes["ORDER BY"]) {
        var ordItens = splitTopLevel(partes["ORDER BY"], ",").map(function (o) {
          var mOrd = o.trim().match(/^(.+?)\s+(ASC|DESC)$/i);
          return {
            expr: (mOrd ? mOrd[1] : o).trim(),
            desc: mOrd ? /^DESC$/i.test(mOrd[2]) : false,
          };
        });
        var colNames = itens.map(function (it) { return it.nome; });
        saidas.sort(function (a, b) {
          for (var oi = 0; oi < ordItens.length; oi++) {
            var spec = ordItens[oi];
            var va, vb;
            if (/^\d+$/.test(spec.expr)) {
              var idxCol = +spec.expr - 1;
              if (idxCol < 0 || idxCol >= colNames.length) throw new Error("Posição inválida no ORDER BY: " + spec.expr);
              va = a.out[colNames[idxCol]];
              vb = b.out[colNames[idxCol]];
            } else {
              var low = spec.expr.toLowerCase();
              if (Object.prototype.hasOwnProperty.call(a.apelidos, low)) {
                va = a.apelidos[low];
                vb = b.apelidos[low];
              } else if (a.refRows) {
                var aggOrd = parseAgregacao(spec.expr, alias);
                if (aggOrd) {
                  va = calcularAgregacao(aggOrd, a.refRows);
                  vb = calcularAgregacao(aggOrd, b.refRows);
                } else {
                  var gcOrd = validarColuna(spec.expr, alias);
                  va = a.refRows[0] ? a.refRows[0][gcOrd] : null;
                  vb = b.refRows[0] ? b.refRows[0][gcOrd] : null;
                }
              } else {
                var cOrd = validarColuna(spec.expr, alias);
                va = a.raw[cOrd];
                vb = b.raw[cOrd];
              }
            }
            var cmp = compararValores(va, vb);
            if (cmp !== 0) return spec.desc ? -cmp : cmp;
          }
          return 0;
        });
      }

      var linhasFinais = saidas.map(function (x) { return x.out; });
      var offset = partes["OFFSET"] ? Math.max(0, parseInt(partes["OFFSET"], 10) || 0) : 0;
      if (offset) linhasFinais = linhasFinais.slice(offset);
      if (partes["LIMIT"]) {
        var mLim = partes["LIMIT"].match(/^(\d+)/);
        if (!mLim) throw new Error("Informe um número inteiro depois de LIMIT.");
        linhasFinais = linhasFinais.slice(0, parseInt(mLim[1], 10));
      }

      var t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
      return {
        colunas: itens.map(function (it) { return it.nome; }),
        linhas: linhasFinais,
        tempoMs: Math.max(0.1, Math.round((t1 - t0) * 10) / 10),
      };
    } catch (err) {
      return { erro: err.message || "Erro ao interpretar a consulta." };
    }
  }

  // Permite testar o motor diretamente no Node sem DOM
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { executarMiniSQL: executarMiniSQL, DEFAULT_SQL: DEFAULT_SQL, CANDIDATOS: CANDIDATOS };
  }
  if (typeof document === "undefined") return;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function formatarCelula(v) {
    if (v == null || v === "") return '<span class="lab-null">NULL</span>';
    if (typeof v === "number") return Number.isInteger(v) ? v.toLocaleString("pt-BR") : v.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
    return esc(v);
  }

  function urlEmbed(demoUrl) {
    try {
      var u = new URL(demoUrl, location.href);
      u.searchParams.set("embed", "1");
      return u.href;
    } catch (e) {
      return demoUrl + (demoUrl.indexOf("?") === -1 ? "?embed=1" : "&embed=1");
    }
  }

  function init() {
    var box = document.querySelector(".lab-interactive");
    if (!box) return;

    var editor = document.getElementById("lab-mini-sql");
    var btnRun = document.getElementById("lab-mini-run");
    var out = document.getElementById("lab-mini-out");
    var status = document.getElementById("lab-mini-status");
    var demoUrl = box.getAttribute("data-demo-url") || "https://lab.pgdinamica.com/sql/demo";
    var colBtns = box.querySelectorAll(".lab-cols button");

    function renderResultado(sqlText) {
      var res = executarMiniSQL(sqlText);
      if (res.erro) {
        out.innerHTML = '<div class="lab-empty">' + esc(res.erro) + "</div>";
        status.className = "lab-status is-error";
        status.innerHTML = '<span>Confira a consulta acima</span>' +
          '<a class="lab-status-link" href="' + esc(demoUrl) + '" target="_blank" rel="noopener" data-open-demo>Testar no Lab completo →</a>';
        return;
      }

      var maxExibir = 20;
      var visiveis = res.linhas.slice(0, maxExibir);
      if (!visiveis.length) {
        out.innerHTML = '<div class="lab-empty">Nenhuma linha encontrada com esse filtro.</div>';
      } else {
        var head = "<tr>" + res.colunas.map(function (c) {
          return "<th>" + esc(c) + "</th>";
        }).join("") + "</tr>";
        var body = visiveis.map(function (row) {
          return "<tr>" + res.colunas.map(function (c) {
            var v = row[c];
            var cls = typeof v === "number" ? ' class="num"' : "";
            return "<td" + cls + ">" + formatarCelula(v) + "</td>";
          }).join("") + "</tr>";
        }).join("");
        out.innerHTML = '<table class="lab-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>";
      }

      var total = res.linhas.length;
      var resumo = total === 1 ? "1 linha" : total + " linhas";
      if (total > maxExibir) resumo += " (mostrando " + maxExibir + ")";
      status.className = "lab-status is-ok";
      status.innerHTML = "<span>✓ " + esc(resumo) + " · dados reais do TSE 2022</span>" +
        '<a class="lab-status-link" href="' + esc(demoUrl) + '" target="_blank" rel="noopener" data-open-demo>Testar o Lab completo →</a>';
    }

    colBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var col = btn.getAttribute("data-col");
        var ini = editor.selectionStart || 0;
        var fim = editor.selectionEnd || 0;
        var txt = editor.value;
        editor.value = txt.slice(0, ini) + col + txt.slice(fim);
        editor.focus();
        editor.setSelectionRange(ini + col.length, ini + col.length);
      });
    });

    editor.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        renderResultado(editor.value);
      }
    });
    btnRun.addEventListener("click", function () {
      renderResultado(editor.value);
    });

    // Modal da demo completa (carrega iframe só no clique)
    var modal = document.getElementById("lab-demo-modal");
    var frameWrap = document.getElementById("lab-demo-frame-wrap");
    var linkExt = document.getElementById("lab-demo-ext");
    var btnClose = document.getElementById("lab-demo-close");
    var carregado = false;

    function abrirModal(url) {
      if (!modal || !frameWrap) return false;
      var destino = url || demoUrl;
      if (linkExt) linkExt.href = destino;
      if (!carregado) {
        var iframe = document.createElement("iframe");
        iframe.src = urlEmbed(destino);
        iframe.title = "Demonstração ao vivo do Lab SQL";
        iframe.loading = "lazy";
        frameWrap.appendChild(iframe);
        carregado = true;
      }
      modal.hidden = false;
      document.documentElement.style.overflow = "hidden";
      if (btnClose) btnClose.focus();
      return true;
    }

    function fecharModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.documentElement.style.overflow = "";
    }

    if (modal) {
      document.addEventListener("click", function (e) {
        var link = e.target.closest("[data-open-demo]");
        if (!link) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        var href = link.getAttribute("href") || "";
        if (href.indexOf("/demo") === -1) return;
        if (abrirModal(href)) e.preventDefault();
      });
      modal.addEventListener("click", function (e) {
        if (e.target === modal) fecharModal();
      });
      if (btnClose) btnClose.addEventListener("click", fecharModal);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fecharModal();
      });
      window.addEventListener("message", function (e) {
        if (e.data && e.data.type === "lab-demo-fechar") fecharModal();
      });
    }

    // Executa o exemplo inicial assim que a página abre
    renderResultado(editor.value);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
