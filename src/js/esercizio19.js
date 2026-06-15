const prezzi = [99, 123, 101, 89, 70];

const prezziScontati = prezzi.map(p => p - (p * 20 / 100));

console.log(prezziScontati);
