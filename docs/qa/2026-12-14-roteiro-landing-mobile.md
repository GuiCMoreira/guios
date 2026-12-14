# Roteiro: landing mais leve e ajustada ao celular (14/12/2026)

Pedido: menos cara de currículo, topo sem "Disponível para novas oportunidades", topo e "Sobre"
arrumados no celular, carrossel de ferramentas mais lento e pilha da experiência uniforme.

Tamanhos: celular 393×852 (iPhone 16, o do print) e desktop 1440×900. Servidor local.
Cada cenário tem captura e medida no DOM. FAIL é FAIL.

| # | Cenário | Como verificar | Esperado |
|---|---|---|---|
| C1 | Topo sem o selo | texto da página, 393 e 1440 | "Disponível para novas oportunidades" não aparece na landing |
| C2 | Botões do topo no celular | posição de "Ver projetos", "fale comigo" e dos 3 ícones, 393 | "Ver projetos" e "fale comigo" na mesma linha; os 3 ícones juntos na linha de baixo |
| C3 | Foto do topo centralizada no celular | centro da foto x centro da tela, 393 | diferença menor que 4px |
| C4 | Foto do topo não some cedo no celular | rolar até a foto ficar inteira na tela, 393 | opacidade 1 e sem desfoque |
| C5 | Afastamento do topo continua no desktop | rolar 500px, 1440 | opacidade do topo menor que 1 |
| C6 | Ferramentas mais lentas | deslocamento da 1ª faixa a cada 100px rolados, 393 e 1440 | menos de 100px (a faixa anda mais devagar que o scroll) |
| C7 | Cartões da experiência com a mesma altura | altura dos 3 cartões, 393 e 1440 | iguais |
| C8 | Pilha uniforme | com o último cartão grudado, procurar texto dos cartões de trás que não esteja coberto, 393 e 1440 | nenhum texto aparecendo; só a borda de cada cartão |
| C9 | Foto do "Sobre" centralizada no celular | centro da foto x centro da tela, 393 | diferença menor que 4px |
| C10 | Parágrafos do "Sobre" acendem em sequência | com o 1º parágrafo ainda acendendo, opacidade da 1ª palavra do 2º, 393 | no mínimo de opacidade (apagada) enquanto a última do 1º não chegou a 1 |
| C11 | Fonte do "Sobre" mais leve no celular | tamanho e peso calculados, 393 | 20px e peso 500 |
| C12 | Sem rolagem lateral | largura do documento, 393 | igual à da tela |
| C13 | Sem erro no console | carregar com e sem "reduzir movimento", 393 e 1440 | zero erros |
| C14 | Inglês | textos novos do "Sobre" em inglês | aparecem traduzidos |
