# k6-metrics

Coleta métricas com **k6**, **Lighthouse** e **Puppeteer**, gera relatório no terminal e arquivos em disco.

## Saídas geradas

- **Pasta `project/`** — após o `check`, o relatório consolidado é gravado em **`project/relatorio.pdf`** (o mesmo texto do `console.log`). O k6 exporta o resumo em **`project/k6/summary.json`**.
- **Pasta `project/lighthouse/`** — após o `lighthouse`, o relatório do Lighthouse é salvo em **`project/lighthouse/report.report.html`** (e o JSON em **`project/lighthouse/report.report.json`**).

## Pré-requisitos

- **Node.js** 18+ (recomendado 20+)
- **k6** instalado no sistema ([instalação](https://grafana.com/docs/k6/latest/set-up/install-k6/)) — o binário `k6` precisa estar no `PATH` (o pacote npm `k6` aqui não substitui o CLI)
- **Google Chrome** instalado (usado pelo Lighthouse via `chrome-launcher`)

## Como rodar

Na raiz do repositório:

```bash
npm install
```

### Pipeline completo (k6 → Lighthouse → relatório + PDF)

```bash
npm run test:full
```

Equivale a rodar, nesta ordem:

1. `npm run k6` — carga de teste e export de `project/k6/summary.json`
2. `npm run lighthouse` — auditoria e arquivos em `project/lighthouse/`
3. `npm run check` — Puppeteer + leitura dos dados + `console.log` do relatório + PDF em `project/relatorio.pdf`

### Comandos avulsos

| Comando | O que faz |
|--------|-------------|
| `npm run k6` | Executa o script k6 em `project/k6/index.js` |
| `npm run lighthouse` | Roda o Lighthouse (Node) configurado em `project/lighthouse/runLighthouse.js` |
| `npm run check` | Só o relatório (Puppeteer + parsers + PDF) |

## Configuração do site alvo

Defina **qual URL será medida** (e ajuste a carga do k6, se quiser) no arquivo **`project/config.js`**:

- **`url`** — endereço do site que o Puppeteer abre, o Lighthouse audita e o k6 usa nas requisições HTTP (troque pelo site que você quer analisar).
- **`vus`** e **`duration`** — quantidade de usuários virtuais e duração do teste de carga do k6.
