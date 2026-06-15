const prezzi = [12.5, 10, 8.75, 3.20, 7];

const prezziIva = prezzi.map(p => p + (p * 22 / 100));

console.log(prezziIva);
