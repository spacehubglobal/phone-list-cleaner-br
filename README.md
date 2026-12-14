# 📞 Phone List Cleaner BR

[![CI](https://github.com/spacehubglobal/phone-list-cleaner-br/actions/workflows/ci.yml/badge.svg)](https://github.com/spacehubglobal/phone-list-cleaner-br/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Higienizador de listas telefônicas brasileiras, **100% no navegador**.
Cole ou importe sua lista bagunçada e receba um CSV limpo:

- ✅ Padroniza em **E.164** (`+5511987654321`)
- ✅ Remove **duplicados**
- ✅ Separa **Celular** (9 dígitos) de **Fixo** (8 dígitos)
- ✅ Valida o **DDD** contra a lista oficial
- ✅ Entende `(11) 98765-4321`, `11 3500-1234`, `+55 21 99999-0000`, `011 98765-4321`…
- 🔒 **Privacidade:** sem backend, sem analytics, sem requisições de rede com seus dados

**Demo:** https://spacehubglobal.github.io/phone-list-cleaner-br/

*English summary: see [README.en.md](README.en.md).*

> 💙 Projeto mantido com o apoio da [Número Virtual](https://www.numerovirtual.net/) — números virtuais para empresas, atendimento e telefonia em nuvem.

## Uso

Abra `index.html` no navegador (não precisa de servidor), ou rode:

```bash
npm start
```

Saída (`lista-telefonica-higienizada.csv`):

```csv
numero_e164,ddd,tipo,formatado
+5511987654321,11,Celular,(11) 98765-4321
+551135001234,11,Fixo,(11) 3500-1234
```

> **Excel:** ao abrir o CSV direto, o Excel pode remover o `+`. Use *Dados → De Texto/CSV* e defina a coluna como Texto.

## Usar a lib em Node / outro projeto

```js
const { clean, classify, toCsv } = require("./src/cleaner.js");

classify("(11) 98765-4321");
// { ok: true, e164: "+5511987654321", ddd: "11", type: "Celular", formatted: "(11) 98765-4321" }

const { rows, stats } = clean("11987654321\n11 3500-1234\n11987654321");
// stats => { valid: 2, mobile: 1, landline: 1, duplicates: 1, invalid: 0 }
console.log(toCsv(rows));
```

## Regras de validação

| Regra | Detalhe |
|---|---|
| Tamanho | 10 (fixo) ou 11 (celular) dígitos, após remover `+55` e prefixo `0` |
| DDD | Deve existir na lista oficial (ex.: `10`, `20`, `23` são rejeitados) |
| Celular | 9 dígitos começando com `9` |
| Fixo | 8 dígitos começando com `2`–`5` |
| Descartados | Celulares legados de 8 dígitos (começando com `6`–`9`) e números malformados |

> Esta ferramenta valida **formato**, não verifica se a linha está ativa ou se pertence a alguém.
> Respeite a LGPD ao tratar listas de contatos.

## Desenvolvimento

```bash
npm test        # node --test, sem dependências
```

```
.
├── index.html          # UI
├── src/
│   ├── cleaner.js      # lógica pura (browser + Node)
│   ├── app.js          # ligação com o DOM
│   └── styles.css
├── test/cleaner.test.js
└── .github/workflows/  # CI + deploy no GitHub Pages
```

## Publicando no GitHub Pages

1. Crie o repositório e faça push na branch `main`.
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. O workflow `pages.yml` publica automaticamente.

## Depois de limpar a lista

Com a base higienizada (E.164, sem duplicados, fixo/celular separados), você pode usá-la direto em discadores, CRMs e plataformas de telefonia. Se precisa de **linhas e [números virtuais](https://www.numerovirtual.net/)** para atendimento ou operação, conheça a [Número Virtual](https://www.numerovirtual.net/).

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md). Licença [MIT](LICENSE).

---
Mantido por [spacehubglobal](https://github.com/spacehubglobal) • Apoio: [Número Virtual](https://www.numerovirtual.net/)
