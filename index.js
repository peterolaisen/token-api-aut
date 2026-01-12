/*
Har her laget en enkel autentisering og autorisasjons-API
Inkluderer innlogging, JWT-baserte tokens, RBAC og sikker
passordhåndering - alt satt opp i et Express.js-miljø.
*/



require('dotenv').config();
// laster inn miljøvariabler fra .env fil (f.eks hemmelig jwt nøkkel)

// moduler

const express = require('express');
//webserver-framework
const jwt = require('jsonwebtoken');
//for å lage og verifisere jwt
const bcrypt = require('bcryptjs');
// hashing og sammenligning av passord
const fs = require('fs');
// leser filer fra filsystemet

const app = express();
// ny app i express
app.use(express.json());
// støtte for json body parsing i requests

const users = JSON.parse(fs.readFileSync('./brukere.json', 'utf-8'));
// parser brukerdata fra JSON-fil og lagrer i minnet

// nå lage JWT token for en bruker og sette gyldighet til en time
function generateToken(user){
    return jwt.sign({ id: user.id, role: user.role}, process.env.JWT_SECRET, { expiresIn: '1h'});
}

// Middleware for sjekker at en gyldig JWT er sendt med i Auth-header
function authenticateToken(req, res, next){
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1]; // forventer format: "Bearer TOKEN"
    if (!token) return res.sendStatus(401); //ingen koten = ikke autorisert

    //nå for å verifisere JWT
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if(err) return res.sendStatus(403); //ugyldig token 
        req.user = user; //legger brukerinfo inn i request-objektet
        next(); //gå videre til neste middleware/route
    });

}
// det var autentisering, nå for å autorisering

// middleware for å sjekke at bruker har riktig rolle
function authorizeRole(role) {
    return (req, res, next) => {
        if(req.user.role != role) return res.sendStatus(403); //ikke autorisert
        next();
    }
}

// innlogging endpoint -> sjekke brukernavn og passord, returnerer tokem

app.post('/login', (req, res) => {
    const {username, password} = req.body;
    const user = users.find(u => u.username === username);

    //dersom bruker ikke finnes, eller passord ikke stemmer
    if(!user || !bcrypt.compareSync(password, user.password)){
        return res.status(403).json({ message: 'UGYLDIG LEGITIMASJON!!!'})
    }
    //hvis alt stemmer, generer og sent jwt
    const token = generateToken(user);
    res.json({ token });
});

//endepunkt for admin brukere. Krever gyldig token og admin rolle
app.get('/admin', authenticateToken, authorizeRole('admin'), (req, res) => {
    res.json({ message: 'Velkommen admin, bigshot!' });
});

//endepunkt for å hente egen profil for alle innloggede brukere
app.get('/profile', authenticateToken, (req, res) => {
res.json({ message: `Du er logget inn som bruker ID ${req.user.id}` });
})

//starter lokal server
app.listen(3000, () => console.log('Server i gang på http://localhost:3000'));
