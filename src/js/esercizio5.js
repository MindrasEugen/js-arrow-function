const parole = ["casa", "giardino", "soldi", "ciao", "cane"];

const nessunaMaiuscola = parole.every(p => p === p.toLowerCase());

console.log(nessunaMaiuscola);
