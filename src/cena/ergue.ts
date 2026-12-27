import type { Base, Site } from "./contexto"
import { novoPasseio } from "./estado"
import type { Mundo } from "../pensadores/tipos"
import type { Inst } from "./motor"
import { montaTerreno, type Terreno } from "./base/terreno"
import { montaRuido, type Ruido } from "./base/ruido"
import { montaRastro, type Rastro } from "./base/rastro"
import { montaBrotos, type Brotos } from "./base/brotos"
import { montaMateriais, type Materiais } from "./base/materiais"
import { montaPecas, type Pecas } from "./base/pecas"
import { montaChao, type Chao } from "./base/chao"
import { montaBocas, type Bocas } from "./base/bocas"
import { montaTotens, type Totens } from "./mundos/kant/totens"
import { montaBolha, type Bolha } from "./mundos/kant/bolha"
import { montaEscadas } from "./mundos/kant/escadas"
import { montaBosqueDeColunas } from "./mundos/kant/bosqueDeColunas"
import { montaPlacas, type Placas } from "./base/placas"
import { montaPedestais, type Pedestais } from "./mundos/kant/pedestais"
import { montaGaleria, type Galeria } from "./mundos/kant/galeria"
import { montaTorreSolta, type TorreSolta } from "./mundos/kant/torreSolta"
import { montaPonte, type Ponte } from "./mundos/kant/ponte"
import { montaPortaSozinha } from "./mundos/kant/portaSozinha"
import { montaNoite, type Noite } from "./mundos/kant/noite"
import { montaFitas, type Fitas } from "./mundos/kant/fitas"
import { montaPlantio, type Plantio } from "./base/plantio"
import { montaCrescimento, type Crescimento } from "./base/crescimento"
import { montaFerramentas, type Ferramentas } from "./base/ferramentas"
import { montaArvores, type Arvores } from "./base/arvores"
import { montaEsculturas, type Esculturas } from "./base/esculturas"
import { montaLivroAberto, type LivroAberto } from "./base/livro"
import { montaBichos, type Bichos } from "./base/bichos"
import { montaAgua, type Agua } from "./base/agua"
import { montaRua } from "./mundos/kant/rua"
import { montaBosque } from "./mundos/kant/bosque"
import { montaJardim } from "./mundos/kant/jardim"
import { montaLampioes } from "./mundos/kant/lampioes"
import { montaIlhas } from "./mundos/kant/ilhas"
import { montaSinetas } from "./mundos/kant/sinetas"
import { montaLagoNoturno } from "./mundos/kant/lagoNoturno"
import { montaMoldes, type Moldes } from "./base/moldes"
import { montaOvelhas, type Ovelhas } from "./base/ovelhas"
import { montaQuatroPatas, type QuatroPatas } from "./base/quatroPatas"
import { montaLetreiros, type Letreiros } from "./base/letreiros"
import { montaGente, type Gente } from "./base/gente"
import { montaLapides } from "./mundos/nietzsche/lapides"
import { montaIdolos } from "./mundos/nietzsche/idolos"
import { montaDeserto } from "./mundos/nietzsche/deserto"
import { montaPomar } from "./mundos/nietzsche/pomar"
import { montaCrianca } from "./mundos/nietzsche/crianca"
import { montaCorda } from "./mundos/nietzsche/corda"
import { montaEternoRetorno } from "./mundos/nietzsche/eternoRetorno"
import { montaEstrela } from "./mundos/nietzsche/estrela"
import { montaLuzDosCreditos, type LuzDosCreditos } from "./mundos/creditos/luz"
import { montaEnvelope } from "./mundos/creditos/envelope"
import { montaTreino } from "./mundos/creditos/treino"
import { montaRedeDeLuzes } from "./mundos/creditos/redeDeLuzes"
import { montaFio } from "./mundos/creditos/fio"
import { montaPinceis } from "./mundos/creditos/pinceis"
import { montaPilhasDeLivros } from "./mundos/creditos/pilhasDeLivros"
import { montaOitoCaminhos } from "./mundos/creditos/oitoCaminhos"
import { montaRostos } from "./mundos/creditos/rostos"
import { montaVolta, type Volta } from "./mundos/creditos/volta"
import { montaPadroes, type Padroes } from "./mundos/creditos/padroes"
import { montaAtelie, type Atelie } from "./mundos/creditos/atelie"
import { montaNumeros } from "./mundos/creditos/numeros"
import { montaPintura } from "./mundos/creditos/pintura"
import { montaArcoDosDois } from "./mundos/creditos/arcoDosDois"
import { montaCeramicas } from "./mundos/creditos/ceramicas"
import { montaMesaDeCafe } from "./mundos/creditos/mesaDeCafe"
import { montaCompanhia } from "./mundos/creditos/companhia"
import { montaRespeito } from "./mundos/creditos/respeito"
import { montaFaixaQueAvanca } from "./mundos/creditos/faixaQueAvanca"
import { montaMiolo } from "./mundos/creditos/miolo"
import { montaBalu } from "./mundos/creditos/balu"
import { montaPiano } from "./mundos/creditos/piano"
import { montaCais } from "./mundos/creditos/cais"
import { montaBarquinhos } from "./mundos/creditos/barquinhos"
import { preparaObjetosNietzsche, type FormaNietzsche } from "./mundos/nietzsche/objetos"
import { montaCidade } from "./mundos/sartre/cidade"
import { montaOficina } from "./mundos/sartre/oficina"
import { montaSotao } from "./mundos/sartre/sotao"
import { montaCafe } from "./mundos/sartre/cafe"
import { montaPortas } from "./mundos/sartre/portas"
import { montaEscolhas } from "./mundos/sartre/escolhas"
import { montaMultidao } from "./mundos/sartre/multidao"
import { montaPapelEmBranco } from "./mundos/sartre/papelEmBranco"
import { preparaObjetosSartre, type FormaSartre } from "./mundos/sartre/objetos"
import { montaGatos, type Gatos } from "./base/gatos"
import { montaTempo, type Tempo } from "./base/tempo"
import { montaFerramentasMontaigne, type FerramentasMontaigne } from "./mundos/montaigne/ferramentas"
import { montaTorreDosLivros } from "./mundos/montaigne/torreDosLivros"
import { montaPernasDePau } from "./mundos/montaigne/pernasDePau"
import { montaCasasDeBoneca } from "./mundos/montaigne/casasDeBoneca"
import { montaTunelDePaginas } from "./mundos/montaigne/tunelDePaginas"
import { montaAbelhas } from "./mundos/montaigne/abelhas"
import { montaPonteDeLivros } from "./mundos/montaigne/ponteDeLivros"
import { montaVinhedo } from "./mundos/montaigne/vinhedo"
import { montaTorreNoLago } from "./mundos/montaigne/torreNoLago"
import { preparaObjetosMontaigne, type FormaMontaigne } from "./mundos/montaigne/objetos"
import { montaMaos, type Maos } from "./base/maos"
import { montaFerramentasSchopenhauer, type FerramentasSchopenhauer } from "./mundos/schopenhauer/ferramentas"
import { montaGigante } from "./mundos/schopenhauer/gigante"
import { montaOuricos } from "./mundos/schopenhauer/ouricos"
import { montaChuva } from "./mundos/schopenhauer/chuva"
import { montaVeus } from "./mundos/schopenhauer/veus"
import { montaPonteDeMaos } from "./mundos/schopenhauer/ponteDeMaos"
import { montaTrevos } from "./mundos/schopenhauer/trevos"
import { montaVelas } from "./mundos/schopenhauer/velas"
import { montaFerramentasConfucio, type FerramentasConfucio } from "./mundos/confucio/ferramentas"
import { montaVila } from "./mundos/confucio/vila"
import { montaGraos } from "./mundos/confucio/graos"
import { montaLuto } from "./mundos/confucio/luto"
import { montaPerguntas } from "./mundos/confucio/perguntas"
import { montaBalsa } from "./mundos/confucio/balsa"
import { montaSinos } from "./mundos/confucio/sinos"
import { montaLagoDaVila } from "./mundos/confucio/lagoDaVila"
import { preparaObjetosConfucio, type FormaConfucio } from "./mundos/confucio/objetos"
import { montaFerramentasMaquiavel, type FerramentasMaquiavel } from "./mundos/maquiavel/ferramentas"
import { montaLoggia } from "./mundos/maquiavel/loggia"
import { montaTapecarias } from "./mundos/maquiavel/tapecarias"
import { montaOlival } from "./mundos/maquiavel/olival"
import { montaMontanha } from "./mundos/maquiavel/montanha"
import { montaCheia } from "./mundos/maquiavel/cheia"
import { montaArqueiros } from "./mundos/maquiavel/arqueiros"
import { montaFlorenca } from "./mundos/maquiavel/florenca"
import { preparaObjetosMaquiavel, type FormaMaquiavel } from "./mundos/maquiavel/objetos"
import { preparaObjetosSchopenhauer, type FormaSchopenhauer } from "./mundos/schopenhauer/objetos"
import { montaCaverna } from "./mundos/platao/caverna"
import { montaSaida } from "./mundos/platao/saida"
import { montaVale } from "./mundos/platao/vale"
import { montaTeatro } from "./mundos/platao/teatro"
import { montaMar } from "./mundos/platao/mar"
import { montaLira } from "./mundos/platao/lira"
import { montaAlma } from "./mundos/platao/alma"
import { montaEscrita } from "./mundos/platao/escrita"
import { montaOlivalPlatao } from "./mundos/platao/olival"
import { montaPoente } from "./mundos/platao/poente"
import { montaGentilezas, type Gentilezas } from "./base/gentilezas"
import { montaGentilezasKant } from "./mundos/kant/gentilezas"
import { montaGentilezasPlatao } from "./mundos/platao/gentilezas"
import { montaGentilezasNietzsche } from "./mundos/nietzsche/gentilezas"
import { montaGentilezasSartre } from "./mundos/sartre/gentilezas"
import { montaGentilezasMontaigne } from "./mundos/montaigne/gentilezas"
import { montaGentilezasSchopenhauer } from "./mundos/schopenhauer/gentilezas"
import { montaGentilezasConfucio } from "./mundos/confucio/gentilezas"
import { montaGentilezasMaquiavel } from "./mundos/maquiavel/gentilezas"
import { montaGentilezasCreditos } from "./mundos/creditos/gentilezas"
import { montaBifurcacao } from "./comum/bifurcacao"
import { montaEncontro } from "./comum/encontro"
import { montaCapim } from "./comum/capim"
import { montaRevoada } from "./comum/revoada"
import { preparaObjetosPlatao, type FormaPlatao } from "./mundos/platao/objetos"
import { preparaObjetosDaCarta, type FormaCarta } from "./comum/objetosDaCarta"
import { montaAchados, type Achados } from "./comum/achados"
import { montaPrimeiroPlano } from "./comum/primeiroPlano"
import { montaPalavras, type Palavras } from "./comum/palavras"
import { montaAr, type Ar } from "./comum/ar"
import { montaAbertura, type Abertura } from "./comum/abertura"
import { montaOlhar, type Olhar } from "./comum/olhar"
import { montaQuemAnda, type QuemAnda } from "./comum/quemAnda"
import { montaAguada, type Aguada } from "./comum/aguada"
import { montaPortal, type Portal } from "./comum/portal"
import { montaAcabamento, type Acabamento } from "./comum/acabamento"
import { montaMedidas, type Medidas } from "./passeio/medidas"
import { montaFolhasDoResumo, type FolhasDoResumo } from "./passeio/resumo"
import { montaCaminhada, type Caminhada } from "./passeio/caminhada"
import { montaFios, type Fios } from "./passeio/fios"
import { montaCamera, type Camera } from "./passeio/camera"
import { preparaPintaLugar, type PintaLugar } from "./quadro/ceu"
import { preparaPosicionaCamera, type PosicionaCamera } from "./quadro/camera"
import { preparaPoeSol, type PoeSol } from "./quadro/sol"
import { preparaTransformaCaminho, type TransformaCaminho } from "./quadro/caminho"
import { preparaLevaMenina, type LevaMenina } from "./quadro/guia"
import { preparaMoveMenina, type MoveMenina } from "./quadro/corpo"
import { preparaPoeTextos, type PoeTextos } from "./quadro/textos"
import { preparaCuidaEntrada, type CuidaEntrada } from "./quadro/entrada"
import { montaQuadro, type Quadro } from "./quadro/quadro"
import { montaPassagem, type Passagem } from "./passeio/passagem"
import { montaTravessia, type Travessia } from "./passeio/travessia"
import { montaLaco, type Laco } from "./passeio/laco"
import { montaSons } from "./passeio/sons"
import { montaViagens, type Viagens } from "./passeio/viagens"
import { montaLeitura, type Leitura } from "./passeio/leitura"
import { montaTeclas, type Teclas } from "./passeio/teclas"
import { montaPonteiro, type Ponteiro } from "./passeio/ponteiro"
import { montaVida } from "./passeio/vida"

type Cena = Base &
  Terreno &
  Ruido &
  Rastro &
  Brotos &
  Materiais &
  Pecas &
  Chao &
  Bocas &
  Totens &
  Bolha &
  Placas &
  Pedestais &
  Galeria &
  TorreSolta &
  Ponte &
  Noite &
  Fitas &
  Plantio &
  Crescimento &
  Ferramentas &
  Arvores &
  Esculturas &
  LivroAberto &
  Bichos &
  Agua &
  Moldes &
  Ovelhas &
  QuatroPatas &
  Letreiros &
  Gente &
  LuzDosCreditos &
  Volta &
  Padroes &
  Atelie &
  FormaNietzsche &
  FormaSartre &
  Gatos &
  Tempo &
  FerramentasMontaigne &
  FormaMontaigne &
  Maos &
  FerramentasSchopenhauer &
  FerramentasConfucio &
  FormaConfucio &
  FerramentasMaquiavel &
  FormaMaquiavel &
  FormaSchopenhauer &
  Gentilezas &
  FormaPlatao &
  FormaCarta &
  Achados &
  Palavras &
  Ar &
  Abertura &
  Olhar &
  QuemAnda &
  Aguada &
  Portal &
  Acabamento &
  Medidas &
  FolhasDoResumo &
  Caminhada &
  Fios &
  Camera &
  PintaLugar &
  PosicionaCamera &
  PoeSol &
  TransformaCaminho &
  LevaMenina &
  MoveMenina &
  PoeTextos &
  CuidaEntrada &
  Quadro &
  Passagem &
  Travessia &
  Laco &
  Viagens &
  Leitura &
  Teclas &
  Ponteiro

export function* ergue(mundo: Mundo, site: Site): Generator<void, Inst> {
  const cena = { mundo, site, passeio: novoPasseio() } as Cena
  Object.assign(cena, montaTerreno(cena))
  Object.assign(cena, yield* montaRuido(cena))
  Object.assign(cena, montaRastro(cena))
  Object.assign(cena, montaBrotos(cena))
  Object.assign(cena, yield* montaMateriais(cena))
  Object.assign(cena, montaPecas(cena))
  Object.assign(cena, yield* montaChao(cena))
  Object.assign(cena, yield* montaBocas(cena))
  Object.assign(cena, montaTotens(cena))
  Object.assign(cena, montaBolha(cena))
  yield* montaEscadas(cena)
  yield* montaBosqueDeColunas(cena)
  Object.assign(cena, montaPlacas(cena))
  Object.assign(cena, yield* montaPedestais(cena))
  Object.assign(cena, yield* montaGaleria(cena))
  Object.assign(cena, yield* montaTorreSolta(cena))
  Object.assign(cena, yield* montaPonte(cena))
  yield* montaPortaSozinha(cena)
  Object.assign(cena, yield* montaNoite(cena))
  Object.assign(cena, montaFitas(cena))
  Object.assign(cena, yield* montaPlantio(cena))
  Object.assign(cena, yield* montaCrescimento(cena))
  Object.assign(cena, montaFerramentas(cena))
  Object.assign(cena, yield* montaArvores(cena))
  Object.assign(cena, yield* montaEsculturas(cena))
  Object.assign(cena, montaLivroAberto(cena))
  Object.assign(cena, yield* montaBichos(cena))
  Object.assign(cena, montaAgua(cena))
  yield* montaRua(cena)
  yield* montaBosque(cena)
  yield* montaJardim(cena)
  yield* montaLampioes(cena)
  yield* montaIlhas(cena)
  yield* montaSinetas(cena)
  yield* montaLagoNoturno(cena)
  Object.assign(cena, yield* montaMoldes(cena))
  Object.assign(cena, montaOvelhas(cena))
  Object.assign(cena, yield* montaQuatroPatas(cena))
  Object.assign(cena, montaLetreiros(cena))
  Object.assign(cena, montaGente(cena))
  if (mundo === "nietzsche") {
    yield* montaLapides(cena)
    yield* montaIdolos(cena)
    yield* montaDeserto(cena)
    yield* montaPomar(cena)
    yield* montaCrianca(cena)
    yield* montaCorda(cena)
    yield* montaEternoRetorno(cena)
    montaEstrela(cena)
  }

  if (mundo === "creditos") {
    Object.assign(cena, yield* montaLuzDosCreditos(cena))
    yield* montaEnvelope(cena)
    yield* montaTreino(cena)
    yield* montaRedeDeLuzes(cena)
    yield* montaFio(cena)
    yield* montaPinceis(cena)
    yield* montaPilhasDeLivros(cena)
    montaOitoCaminhos(cena)
    yield* montaRostos(cena)
    Object.assign(cena, montaVolta(cena))
    Object.assign(cena, montaPadroes(cena))
    Object.assign(cena, montaAtelie(cena))
    yield* montaNumeros(cena)
    montaPintura(cena)
    montaArcoDosDois(cena)
    montaCeramicas(cena)
    yield* montaMesaDeCafe(cena)
    montaCompanhia(cena)
    montaRespeito(cena)
    montaFaixaQueAvanca(cena)
    yield* montaMiolo(cena)
    yield* montaBalu(cena)
    yield* montaPiano(cena)
    yield* montaCais(cena)
    montaBarquinhos(cena)
  }

  Object.assign(cena, preparaObjetosNietzsche(cena))
  if (mundo === "sartre") {
    yield* montaCidade(cena)
    yield* montaOficina(cena)
    yield* montaSotao(cena)
    yield* montaCafe(cena)
    yield* montaPortas(cena)
    yield* montaEscolhas(cena)
    yield* montaMultidao(cena)
    montaPapelEmBranco(cena)
  }
  Object.assign(cena, preparaObjetosSartre(cena))
  Object.assign(cena, montaGatos(cena))
  Object.assign(cena, montaTempo(cena))
  if (mundo === "montaigne") {
    Object.assign(cena, yield* montaFerramentasMontaigne(cena))
    yield* montaTorreDosLivros(cena)
    yield* montaPernasDePau(cena)
    yield* montaCasasDeBoneca(cena)
    yield* montaTunelDePaginas(cena)
    yield* montaAbelhas(cena)
    yield* montaPonteDeLivros(cena)
    yield* montaVinhedo(cena)
    montaTorreNoLago(cena)
  }
  Object.assign(cena, preparaObjetosMontaigne(cena))
  Object.assign(cena, montaMaos(cena))
  if (mundo === "schopenhauer") {
    Object.assign(cena, yield* montaFerramentasSchopenhauer(cena))
    yield* montaGigante(cena)
    yield* montaOuricos(cena)
    yield* montaChuva(cena)
    yield* montaVeus(cena)
    yield* montaPonteDeMaos(cena)
    yield* montaTrevos(cena)
    yield* montaVelas(cena)
  }
  if (mundo === "confucio") {
    Object.assign(cena, yield* montaFerramentasConfucio(cena))
    yield* montaVila(cena)
    yield* montaGraos(cena)
    yield* montaLuto(cena)
    yield* montaPerguntas(cena)
    yield* montaBalsa(cena)
    yield* montaSinos(cena)
    yield* montaLagoDaVila(cena)
  }
  Object.assign(cena, preparaObjetosConfucio(cena))
  if (mundo === "maquiavel") {
    Object.assign(cena, yield* montaFerramentasMaquiavel(cena))
    yield* montaLoggia(cena)
    yield* montaTapecarias(cena)
    yield* montaOlival(cena)
    yield* montaMontanha(cena)
    yield* montaCheia(cena)
    yield* montaArqueiros(cena)
    yield* montaFlorenca(cena)
  }
  Object.assign(cena, preparaObjetosMaquiavel(cena))
  Object.assign(cena, preparaObjetosSchopenhauer(cena))
  if (mundo === "platao") {
    yield* montaCaverna(cena)
    yield* montaSaida(cena)
    yield* montaVale(cena)
    yield* montaTeatro(cena)
    yield* montaMar(cena)
    montaLira(cena)
    yield* montaAlma(cena)
    yield* montaEscrita(cena)
    yield* montaOlivalPlatao(cena)
    yield* montaPoente(cena)
  }
  Object.assign(cena, yield* montaGentilezas(cena))
  if (mundo === "kant") {
    yield* montaGentilezasKant(cena)
  }
  if (mundo === "platao") {
    yield* montaGentilezasPlatao(cena)
  }
  if (mundo === "nietzsche") {
    yield* montaGentilezasNietzsche(cena)
  }
  if (mundo === "sartre") {
    yield* montaGentilezasSartre(cena)
  }
  if (mundo === "montaigne") {
    yield* montaGentilezasMontaigne(cena)
  }
  if (mundo === "schopenhauer") {
    yield* montaGentilezasSchopenhauer(cena)
  }
  if (mundo === "confucio") {
    yield* montaGentilezasConfucio(cena)
  }
  if (mundo === "maquiavel") {
    yield* montaGentilezasMaquiavel(cena)
  }
  if (mundo === "creditos") {
    montaGentilezasCreditos(cena)
  }
  yield* montaBifurcacao(cena)
  yield* montaEncontro(cena)
  yield* montaCapim(cena)
  montaRevoada(cena)
  Object.assign(cena, preparaObjetosPlatao(cena))
  Object.assign(cena, preparaObjetosDaCarta(cena))
  Object.assign(cena, yield* montaAchados(cena))
  yield* montaPrimeiroPlano(cena)
  Object.assign(cena, yield* montaPalavras(cena))
  Object.assign(cena, yield* montaAr(cena))
  Object.assign(cena, yield* montaAbertura(cena))
  Object.assign(cena, yield* montaOlhar(cena))
  Object.assign(cena, yield* montaQuemAnda(cena))
  Object.assign(cena, montaAguada(cena))
  Object.assign(cena, montaPortal(cena))
  Object.assign(cena, montaAcabamento(cena))
  Object.assign(cena, montaMedidas(cena))
  Object.assign(cena, montaFolhasDoResumo(cena))
  Object.assign(cena, montaCaminhada(cena))
  Object.assign(cena, montaFios(cena))
  Object.assign(cena, montaCamera(cena))
  Object.assign(cena, preparaPintaLugar(cena))
  Object.assign(cena, preparaPosicionaCamera(cena))
  Object.assign(cena, preparaPoeSol(cena))
  Object.assign(cena, preparaTransformaCaminho(cena))
  Object.assign(cena, preparaLevaMenina(cena))
  Object.assign(cena, preparaMoveMenina(cena))
  Object.assign(cena, preparaPoeTextos(cena))
  Object.assign(cena, preparaCuidaEntrada(cena))
  Object.assign(cena, montaQuadro(cena))
  Object.assign(cena, montaPassagem(cena))
  Object.assign(cena, montaTravessia(cena))
  Object.assign(cena, montaLaco(cena))
  montaSons(cena)
  Object.assign(cena, montaViagens(cena))
  Object.assign(cena, montaLeitura(cena))
  Object.assign(cena, montaTeclas(cena))
  Object.assign(cena, montaPonteiro(cena))
  return yield* montaVida(cena)
}
