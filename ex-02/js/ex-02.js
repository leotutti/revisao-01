// Fazer uma contagem entre 10 e 20
for(let i = 2; i <= 10; i ++){
    console.log(i*5);
}

let numero1 = Math.ceil(Math.random()*10);
let numero2 = Math.ceil(Math.random()*10);

if(numero1 < numero2){
    console.log(numero1, numero2);
    
} else if (numero1 > numero2) {
    console.log(numero2, numero1);
    
} else {
    console.log(numero1, numero2);
    
}