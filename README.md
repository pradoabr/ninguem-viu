# Ninguém Viu

![A entrada do site: oito construções em aquarela, uma para cada pensador](docs/entrada.jpg)

Uma amiga perdeu o pai. Você quer escrever uma carta e as palavras não vêm. Dá para copiar uma frase pronta, pedir o texto a uma inteligência artificial ou insistir nas próprias palavras. Ninguém vai saber como a carta foi feita. Isso importa?

Oito pensadores ajudam a olhar para essa pergunta: Kant, Platão, Nietzsche, Sartre, Montaigne, Schopenhauer, Confúcio e Maquiavel. Cada um tem um caminho próprio, e nenhum entrega a resposta.

É um projeto pessoal de estudo, feito como um mundo 3D contínuo que parece pintado em aquarela.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 22.12 ou mais novo.

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:4350`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Confere os tipos e gera a versão final em `dist` |
| `npm test` | Percorre os nove mundos no computador e no celular, com o site aberto |

O teste usa o Edge instalado na máquina. Para usar outro navegador, defina `NAVEGADOR=chrome`.

## Como foi feito

- **A aquarela é calculada na hora.** Não há textura pintada: papel, manchas, bordas e traços saem dos shaders em `src/pintura`.
- **O cenário é construído por código.** As construções, os bichos e as pessoas são formas geradas em TypeScript. Só os oito bustos vêm de um arquivo pronto.
- **O som também.** O piano, os passos e a chuva são sintetizados no navegador, sem nenhum arquivo de áudio.
- **Cada mundo é montado aos poucos.** As funções de montagem são geradores: a cada `yield`, a tela ganha a vez e a animação continua lisa.
- **Funciona sem 3D.** Sem placa de vídeo, ou com leitor de tela, o caminho vira texto corrido. Com movimento reduzido, a câmera fica calma.

## Onde está cada coisa

| Pasta | Conteúdo |
|---|---|
| `src/pensadores` | Textos, fontes, objetos e cores de cada caminho |
| `src/caminho` | O trilho por onde a câmera anda e o relevo de cada lugar |
| `src/pintura` | Shaders e desenhos em aquarela |
| `src/figuras` | A menina e os perfis |
| `src/som` | Piano, passos e efeitos |
| `src/telas` | Partes da página em React |
| `src/cena/base` | Ferramentas que todos os mundos usam: materiais, árvores, bichos |
| `src/cena/mundos` | O cenário de cada pensador, um arquivo por lugar |
| `src/cena/comum` | O que se repete em todos os caminhos |
| `src/cena/passeio` | Caminhada, câmera, teclado, toque e passagem entre mundos |
| `src/cena/quadro` | O que é atualizado a cada quadro |

A montagem começa em `src/cena/ergue.ts`, que lista os lugares na ordem em que aparecem.

Para inspecionar a cena, abra o site com `?depura` no endereço. O estado de cada mundo fica em `window.nv`.

## Uso do código

O código está aberto para leitura e estudo, com todos os direitos reservados. Para usar uma parte dele, peça autorização. O uso comercial é proibido, mesmo com crédito. Toda cópia, citação ou uso precisa dar crédito a Bruna Prado, com o link deste repositório. Os detalhes estão em [LICENSE](LICENSE), e as imagens, letras e bibliotecas de terceiros, em [CREDITOS.md](CREDITOS.md).
