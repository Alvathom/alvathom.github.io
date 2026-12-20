<!-- Mapa do código gerado pelo Graphify em 20/12/2026 (leitura estrutural, sem IA). -->
# Leia antes de mexer no código

Este arquivo resume a estrutura do código deste repositório: as funções principais, quem chama quem e os grupos do sistema.
Para IAs (Muse, Claude e outras): leiam este resumo primeiro e abram só os arquivos e funções que a tarefa precisa, em vez de ler o repositório inteiro.

Nota: nomes terminados em `.html.js` são os scripts que ficam dentro da página `.html` de mesmo nome.
Este arquivo não é usado pelo site. Pode ser apagado sem quebrar nada.

---

# Graph Report - Alvathom_alvathom.github.io  (2026-12-20)

## Corpus Check
- Corpus is ~14,650 words - fits in a single context window. You may not need a graph.

## Summary
- 160 nodes · 255 edges · 18 communities (6 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- player: apply, current, toggle
- studio: get, getDuration, getLyrics
- canta-comigo: applyRate, choose, countdown
- index: apply, capaNova, carregar
- player-bar.js: base, bind, load
- treino: carregar, carregarAtestado, carregarProfessor
- studio: 

## God Nodes (most connected - your core abstractions)
1. `playSong()` - 16 edges
2. `initPlayer()` - 12 edges
3. `loadTrack()` - 9 edges
4. `showView()` - 9 edges
5. `init()` - 8 edges
6. `startAudio()` - 7 edges
7. `showToast()` - 6 edges
8. `importFiles()` - 6 edges
9. `choose()` - 5 edges
10. `capaNova()` - 5 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (18 total, 12 thin omitted)

### Community 0 - "player: apply, current, toggle"
Cohesion: 0.07
Nodes (32): currentTheme(), esc(), fmt(), groupName(), GROUPS, initPlayer(), loadTrack(), markActive() (+24 more)

### Community 1 - "studio: get, getDuration, getLyrics"
Cohesion: 0.12
Nodes (31): getDuration(), getLyrics(), importFiles(), init(), nextSong(), openDB(), pdfZoom(), playById() (+23 more)

### Community 2 - "canta-comigo: applyRate, choose, countdown"
Cohesion: 0.14
Nodes (18): applyRate(), choose(), countdown(), esc(), fillSongs(), getAu(), initSongs(), loadSyncSong() (+10 more)

### Community 3 - "index: apply, capaNova, carregar"
Cohesion: 0.16
Nodes (17): capaNova(), carregar(), desenhar(), done(), load(), loop(), marcarFalha(), mostrarCapa() (+9 more)

### Community 4 - "player-bar.js: base, bind, load"
Cohesion: 0.47
Nodes (8): base(), bind(), load(), loadSaved(), media(), norm(), openLight(), step()

### Community 5 - "treino: carregar, carregarAtestado, carregarProfessor"
Cohesion: 0.80
Nodes (4): carregar(), carregarAtestado(), carregarProfessor(), linha()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `player: apply, current, toggle` be split into smaller, more focused modules?**
  _Cohesion score 0.07254623044096728 - nodes in this community are weakly interconnected._
- **Should `studio: get, getDuration, getLyrics` be split into smaller, more focused modules?**
  _Cohesion score 0.12375533428165007 - nodes in this community are weakly interconnected._
- **Should `canta-comigo: applyRate, choose, countdown` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._