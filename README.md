# FORJA — Fitness Coach

App de treino (PWA) + planos de hipertrofia do Guilherme. Programa de 3 meses (21/07/2026 → 21/10/2026) com treino 5x/semana, dieta de ~3.000 kcal e acompanhamento semanal de progresso.

**App publicado:** https://fitness-coach.web.app

## O que tem aqui

### App FORJA (`prototipo-app.html`)

PWA mobile-first em um único arquivo HTML (React 18 UMD + Babel standalone + Tailwind via CDN), com tema escuro e 4 telas:

- **Painel** — streak, treinos da semana, plano de refeições (Seg–Dom), lista de compras e top 3 PRs
- **Treino** — registro ao vivo de séries com referência da sessão anterior, cronômetro, troca de exercício por equivalente (⇄) e vídeos de técnica (▶) em mini-player
- **Histórico** — sessões concluídas, com troféu nos PRs
- **Progresso** — volume dos últimos 7 dias por grupo muscular e sparklines de carga

Os dados ficam no `localStorage` do navegador (chaves `forja.*.v1`) — o storage é por origem, então `file://` e `localhost` não compartilham dados. Funciona offline após a primeira visita (service worker `sw.js`, cache `forja-v1`).

### Planos e acompanhamento

| Arquivo | Conteúdo |
| --- | --- |
| `plano-de-treino.md` | Plano vigente: Push/Pull/Legs + Upper/Lower, 5 dias/semana |
| `plano-de-alimentacao.md` | Dieta de ~3.000 kcal, ~170–180 g de proteína/dia |
| `progresso.md` | Registro semanal de peso, medidas, cargas e adesão |
| `CLAUDE.md` | Instruções do treinador (Claude Code) e perfil completo |

Esses `.md` são pessoais e **não são deployados** — só o app vai para o Firebase Hosting.

## Rodando localmente

O embed do YouTube exige servir via HTTP (em `file://` o player falha):

```powershell
python -m http.server 8137 --directory C:\guiathayde\fitness-coach
```

Depois abra http://localhost:8137/prototipo-app.html — no iPhone, use o IP do PC na mesma rede.

## Deploy

```powershell
.\deploy.ps1
```

O script monta a pasta `public/` (cópia de `prototipo-app.html` como `index.html`, manifest, service worker e ícones) e publica no Firebase Hosting (site `fitness-coach`, projeto `guiathayde-dev`). Requer Firebase CLI logado. **Nunca edite `public/` diretamente** — ela é gerada pelo script.

## Estrutura

```
prototipo-app.html      # o app inteiro (editar aqui)
manifest.webmanifest    # manifesto PWA
sw.js                   # service worker (offline)
icons/                  # ícones do app (180/192/512)
deploy.ps1              # gera public/ e publica no Firebase
firebase.json           # config do Hosting (sw.js sem cache)
public/                 # gerada pelo deploy — não editar
plano-de-treino.md      # plano de treino vigente
plano-de-alimentacao.md # plano alimentar vigente
progresso.md            # registro semanal
```
