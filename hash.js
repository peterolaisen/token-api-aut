const bcrypt = require('bcryptjs');
const hashed = bcrypt.hashSync("12345", 10);
console.log(hashed);

//liten funksjon for å generere hashede passord