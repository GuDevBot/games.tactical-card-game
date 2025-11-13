# PROJETO NEXUS

Um jogo de cartas tático 1v1 construído em C# e Blazor WebAssembly, rodando diretamente no seu navegador, sem a necessidade de uma engine de jogo tradicional.

## Sobre o Projeto

O Projeto Nexus foi criado como um desafio técnico para explorar o poder do C# moderno e do Blazor WebAssembly no desenvolvimento de jogos. O objetivo principal era provar a viabilidade de se construir um jogo interativo, com um game loop em tempo real, renderização e lógica de estado complexa, controlando diretamente o HTML Canvas, tudo isso a partir do C#.

O resultado é um protótipo de *Tactical Card Game* (TCG) totalmente funcional, com uma IA básica e um loop de jogabilidade completo, do início ao fim.

## 🚀 Tecnologias Utilizadas

* **Linguagem:** C# 12
* **Framework:** .NET 8 / Blazor WebAssembly (WASM)
* **Renderização:** HTML5 Canvas
* **Comunicação C# <-> JS:** JavaScript Interop (para enviar comandos de desenho ao canvas)

## ✨ Funcionalidades

* **Motor de Jogo em C#:** Toda a lógica do jogo, estado, turnos e regras rodam em C#.
* **Game Loop:** Um loop de renderização otimizado usando `requestAnimationFrame` para desenhar no canvas.
* **Sistema de Turnos:** Controle de turno do jogador e do oponente.
* **Sistema de Mana:** Ganho progressivo de mana (1-10) e custo para jogar cartas.
* **Combate Tático:** Tabuleiro baseado em 5 slots onde as cartas se enfrentam diretamente antes de atacar a base.
* **IA Simples:** O oponente compra cartas e joga o máximo de unidades que sua mana permite.
* **Biblioteca de Cartas:** Sistema de "construtor" de cartas com diferentes atributos (Nome, Custo, Ataque, Vida, Arte).
* **Condições de Vitória/Derrota:** O jogo termina quando a vida de um jogador chega a 0.

## 🎮 Como Executar

Você precisará ter o **.NET 8 SDK** instalado.

1.  Clone o repositório:
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd caminho/para/o/BlazorGame/src/BlazorGame
    ```
3.  Execute o projeto usando o `dotnet watch` (recomendado para desenvolvimento):
    ```bash
    dotnet watch run
    ```
4.  Abra seu navegador e acesse o endereço local informado (ex: `http://localhost:5290`).