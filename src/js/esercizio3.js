const consumi = [15, 32, 24, 12, 19, 31, 28];

consumi.forEach(consumo => {
    if (consumo > 30) {
        console.warn("consumo alto!!", consumo);
    } else {
        console.log("consumo:", consumo);
    }
})