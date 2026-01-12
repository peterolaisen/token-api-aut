Et lite Node.js/Express-prosjekt for å forstå hvordan innlogging og tilgangskontroll med JWT fungerer.
Programmet:
- Leser brukere fra en lokal JSON-fil (brukere.json)
- Logger inn brukere og genererer et JWT-token med brukerens ID og rolle
   Bruker middleware for å:
    Sjekke at brukeren er innlogget (har gyldig token)
    Sjekke at brukeren har riktig rolle for å få tilgang til bestemte ruter
- Har egne endepunkter for innlogging, profil og admin-rute
- Enkelt testskript for å sjekke funksjoner i koden (test.js)

Bruk
Klon repoet og installer pakker:
```bash
git clone https://github.com/peterolaisen/token-api-aut.git
cd token-api-aut
npm install

Lag så .env fil
Eksempelfil viser fil jeg har brukt
Ønsker du egne hashede passord for brukere.json kan du bruke hash.js
Start server med: 
    node index.js

Testing av API-et
Bruk f.eks. Thunder Client eller Postman
POST /login
{
  "username": "bruker",
  "password": "1234"
  
  eller

  "username": "admin".
  "password": "12345"
}
GET /profile
        krever authorization: Bearer <token du fikk fra login>
GET /admin
        samme, men kun for admin bruker


Teknologi brukt:
- Node.js / Express
- JWT
- bcryptjs
- Thunder Client for testing
