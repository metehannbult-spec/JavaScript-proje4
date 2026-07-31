let sayi=Number(prompt("Sayı giriniz:"));
function isPerfectNumber(sayi){
    let binary="";
    while(true){
        binary+=(sayi%2).toString();
        sayi=Math.floor(sayi/2);
        if(sayi==1){
            binary+=1;
            break;
        }else{

        }
    }
    console.log(binary);
}
isPerfectNumber(sayi);