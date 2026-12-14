# Contribuindo / Contributing

Obrigado por ajudar! / Thanks for helping!

## Setup
Não há dependências nem build. / No dependencies, no build step.

```bash
git clone https://github.com/spacehubglobal/phone-list-cleaner-br.git
cd phone-list-cleaner-br
npm test          # Node >= 18
npm start         # servidor estático local (ou abra index.html direto)
```

## Regras
- Toda a lógica de numeração fica em `src/cleaner.js` e **deve ter teste** em `test/`.
- `src/app.js` só cuida de DOM. Nada de rede, analytics ou bibliotecas externas:
  a promessa do projeto é *nenhum dado sai do navegador*.
- Nunca use números reais de pessoas em testes ou issues.
- Commits curtos e descritivos; um PR por assunto.

## Ideias bem-vindas
- Opção de manter números de 8 dígitos legados (celular antigo)
- Exportar só celulares / só fixos
- Filtro por DDD / estado
- Tradução da interface (en, es)

---
Apoio: [Número Virtual](https://www.numerovirtual.net/)
