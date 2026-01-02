function stampa(numero) {
    for(let i = 0; i <= numero; i++) {

         if(i % 3 == 0) {
             console.log('Frizz');  
         } else if( i % 5 == 0) {
             console.log('Buzz');
         } else if(i % 15 == 0) {
            console.log('frizzBuzz');   
         } else {
            console.log(i);
            
         }
    }
}

stampa(30);