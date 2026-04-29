# Desafio de projeto do Felipão: League of Legends Simulator.JS

<p align="center">
  <img src="./docs/header.gif" style="max-width: 400px; width: 100%;">
</p>

**Objetivo:**  
League of Legends é um jogo de estratégia e batalha desenvolvido pela Riot Games. Nosso desafio será criar uma lógica de um jogo para simular batalhas entre campeões, levando em consideração atributos, rodadas e eventos aleatórios.

## Campeões

| Campeão | Campeão | Campeão |
|---------|---------|---------|
| <img src="./docs/ahri.png" width="80"><br>**Ahri**<br>Vel: 4<br>Manob: 5<br>Poder: 3 | <img src="./docs/garen.png" width="80"><br>**Garen**<br>Vel: 2<br>Manob: 3<br>Poder: 5 | <img src="./docs/ezreal.png" width="80"><br>**Ezreal**<br>Vel: 5<br>Manob: 4<br>Poder: 3 |
| ![Lux](./docs/lux.png)<br>**Lux**<br>Vel: 3<br>Manob: 4<br>Poder: 5 | ![Jinx](./docs/jinx.png)<br>**Jinx**<br>Vel: 4<br>Manob: 3<br>Poder: 4 | ![Lee Sin](./docs/leesin.png)<br>**Lee Sin**<br>Vel: 5<br>Manob: 5<br>Poder: 3 |

---

## 🕹️ Regras & mecânicas

**Jogadores:**

- [ ] O computador deve receber dois campeões para disputar a batalha em um objeto cada.

**Mapa de batalha:**

- [ ] Os campeões irão batalhar em um mapa de 5 rodadas.
- [ ] A cada rodada, será sorteado um evento aleatório:
  - [ ] **ATAQUE:** rola dado de 6 lados + PODER. Quem vencer ganha 1 ponto.
  - [ ] **SKILL:** rola dado de 6 lados + MANOBRABILIDADE. Quem vencer ganha 1 ponto.
  - [ ] **ULTIMATE:** rola dado de 6 lados + VELOCIDADE. Quem vencer ganha 1 ponto.
  - [ ] **TROCA:** dois campeões trocam MANOBRABILIDADE.
  - [ ] Nenhum campeão pode ter pontuação negativa (valores abaixo de 0).

**Condição de vitória:**

- [ ] Ao final das 5 rodadas, vence o campeão que acumulou mais pontos.

---

## 💡 Possíveis melhorias

- Sistema de vida (HP) para cada campeão.
- Habilidades únicas com bônus específicos por campeão.
- Escolha do campeão pelo jogador.
- Interface visual com HTML + CSS + JS usando imagens dos campeões.
- Sons e efeitos visuais para batalhas.

---

## ⚠️ Avisos

- Este projeto é apenas para fins educacionais.
- Os campeões são propriedade da Riot Games.