require('dotenv').config();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// dummy brukerdata til test
const testUser = {
  id: 99,
  username: 'testbruker',
  password: bcrypt.hashSync('hemmeligpass', 10),
  role: 'admin'
};

// test at hashing og sjekk fungerer
const inputPassword = 'hemmeligpass';
const isMatch = bcrypt.compareSync(inputPassword, testUser.password);
console.log('Passord matcher:', isMatch);

// test at token genereres og kan verifiseres
const token = jwt.sign({ id: testUser.id, role: testUser.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
console.log('Token generert:', token);

// test at token kan verifiseres og inneholder riktige data
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log('Token verifisert, bruker-ID:', decoded.id, 'rolle:', decoded.role);
} catch (err) {
  console.error('Token verifisering feilet:', err.message);
}

// test at token feiler med feil hemmelig nøkkel
try {
  jwt.verify(token, 'feil_nokkel');
  console.error('Denne skulle ha feilet, men gjorde ikke det');
} catch (err) {
  console.log('Feil nøkkel gir feil som forventet:', err.message);
}
