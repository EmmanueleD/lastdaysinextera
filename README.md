# lastdaysinextera

## Ultimi giorni di Manu

[Conto alla rovescia per il 21 dicembre 2026](https://lastdays.emmanueledurante.com/), calendario musicale e bacheca dei saluti. Esportazione della versione 22.

## Avvio locale

Con Node.js 22 e npm, esegui dalla radice del progetto

```sh
npx wrangler@4 d1 migrations apply lastdays --local
npx wrangler@4 dev
```

Apri l’indirizzo indicato da Wrangler. Il database locale parte vuoto. Per un ambiente remoto configura un tuo database D1 sostituendo l’ID segnaposto in wrangler.toml.

## Struttura

- dist/index.html contiene HTML, CSS, JavaScript, playlist e calendario in ora italiana.
- worker/api.mjs importa la pagina e gestisce GET e POST su /api/saluti. La mappa iniziale associa le impronte SHA-256 degli identificativi dei biglietti alle illustrazioni.
- drizzle contiene lo schema SQLite. Sono escluse le correzioni ai dati di produzione, i messaggi e la configurazione interna di Sites.

Questo repository è una copia indipendente. Le modifiche su GitHub non aggiornano automaticamente il sito.
