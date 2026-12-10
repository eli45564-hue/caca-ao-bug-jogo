# Caça ao Bug

Jogo web para ensinar **Python** e lógica de programação a calouros de computação. Um robô atravessa cenários, encontra bugs e o aluno corrige o código de cada um escolhendo a peça certa.

Jogue online: https://samaralima.pythonanywhere.com

## Como funciona

- Ande com as setas e pule com ESPAÇO (no celular, use os botões na tela).
- Ao encontrar um bug, abre um código Python com uma lacuna. Escolha a peça correta e clique em VERIFICAR.
- Chips são coletados pelo cenário. Responder rápido dá chips de bônus, e errar custa chips.
- Para passar de mundo é preciso atingir a meta de chips. Se faltar, o mundo recomeça.

## Mundos

1. Floresta dos Loops: `while`, `for`, `range`, `break`
2. Caverna das Decisões: `if`, `elif`, `else` e comparações
3. Laboratório de Funções: `def`, `return` e parâmetros

## Tecnologias

Flask (Python), HTML, CSS e JavaScript. Sem banco de dados: o progresso não é salvo entre sessões.

## Como rodar no seu computador

```
pip install -r requirements.txt
python app.py
```

Abra http://127.0.0.1:5000 no navegador.

## Estrutura

```
app.py           rotas do Flask
desafios.py      desafios, dicas, pistas, exemplos do dia a dia e respostas (ficam no servidor)
templates/       páginas HTML
static/          imagens, CSS e JavaScript do jogo
```
## Melhorias da versão 2 (a partir da avaliação de usabilidade)

Feitas a partir das evidências quantitativas e qualitativas da avaliação com 37 participantes:

1. **Dicas de erro mais claras:** a mensagem de erro mostra por que a peça não funciona e uma pista de onde olhar, sem entregar a resposta (`PISTA` em `desafios.py`).
2. **Explicações sem tempo limite:** a janela do desafio só fecha quando o jogador clica em CONTINUAR.
3. **Título do mundo em destaque:** faixa com o nome do mundo e o conteúdo de Python trabalhado, com o contador de bugs separado.
4. **Exemplos do dia a dia:** cada acerto mostra uma situação do cotidiano ligada ao conceito (`COTIDIANO` em `desafios.py`).
5. **Reentrar em um mundo concluído:** o jogo começa uma nova partida, em vez de mostrar de novo a tela de conclusão.
6. **Tela cheia mantida:** a escolha de tela cheia vale para todas as telas do jogo (`static/tela-cheia.js`).
7. **Animações:** o robô mexe as pernas ao andar e os insetos vibram as asas.

Desenvolvido por ELI SAMARA OLIVEIRA DE LIMA .Sistemas de Informação . UFRPE/UAST.2026
