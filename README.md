# Classificador de nível de Herói

Desafio de projeto da **DIO** — Formação Lógica de Programação, módulo *Dominando Estruturas de Controle*.

## Objetivo

Guardar o nome e a quantidade de experiência (XP) de um herói e, usando uma estrutura de decisão, mostrar o nível dele:

| XP                   | Nível      |
|----------------------|------------|
| até 1.000            | Ferro      |
| 1.001 a 2.000        | Bronze     |
| 2.001 a 5.000        | Prata      |
| 5.001 a 7.000        | Ouro       |
| 7.001 a 8.000        | Platina    |
| 8.001 a 9.000        | Ascendente |
| 9.001 a 10.000       | Imortal    |
| 10.001 ou mais       | Radiante   |

> O enunciado diz "menor do que 1.000" para Ferro e "entre 1.001 e 2.000" para Bronze, o que deixaria o valor 1.000 sem nível. Aqui, 1.000 foi tratado como **Ferro**.

## Saída

```
O Herói de nome {nome} está no nível de {nivel}
```

## Conceitos usados

- **Variáveis**: `nome`, `xp`, `nivel` e a lista `herois`
- **Operadores**: de comparação (`<=`, `>=`) e lógico (`&&`)
- **Laço de repetição**: `for` que percorre a lista de heróis
- **Estrutura de decisão**: `if / else if / else` na função `classificarNivel`

## Como executar

Com o [Node.js](https://nodejs.org) instalado:

```bash
node classificadorHeroi.js
```

Resultado:

```
O Herói de nome Arthas está no nível de Ferro
O Herói de nome Lyra está no nível de Bronze
O Herói de nome Thorin está no nível de Prata
O Herói de nome Selene está no nível de Ouro
O Herói de nome Kael está no nível de Platina
O Herói de nome Nyx está no nível de Ascendente
O Herói de nome Ragnar está no nível de Imortal
O Herói de nome Aurora está no nível de Radiante
```
