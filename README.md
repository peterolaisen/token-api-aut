Et lite program i Node.js/Express API for å sette meg inn i autentisering og autorisasjon med JWT og brukerroller.
Programmet:
- logger inn brukere fra en lokal JSON-fil
- lager JWT token med bruker id og rolle
- har egne ruter for alle brukere og for admin
- bruker middleware for å sjekke token og rolle
- kan testes med test.js
- api testes direkte med thunder client el.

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