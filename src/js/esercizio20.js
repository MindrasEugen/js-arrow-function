const consumi = [112, 99, 156, 101, 134];

consumi.forEach(c => {
    if (c > 130) {
        console.warn("soglia superata");
    } else {
        console.log("consumo normale");
    }
})