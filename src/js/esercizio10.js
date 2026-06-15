const stati = ["confermata", "in attesa", "annullata", "consfermata"];

const annullata = stati.find(s => s === "annullata");

console.log(annullata);
