const screen = document.getElementById("screen");

function appendValue(value){
    screen.value += value;
}

function appendFunction(func){
    screen.value += func;
}

function clearScreen(){
    screen.value = "";
}

function backspace(){
    screen.value = screen.value.slice(0,-1);
}

function factorial(){

    let num = parseInt(screen.value);

    if(num < 0){
        screen.value = "Error";
        return;
    }

    let fact = 1;

    for(let i=1;i<=num;i++){
        fact *= i;
    }

    screen.value = fact;
}

function calculate(){

    try{

        let expression = screen.value;

        expression = expression.replace(/\^/g,"**");

        expression = expression.replace(/sin\((.*?)\)/g,
        (_,x)=>Math.sin(x*Math.PI/180));

        expression = expression.replace(/cos\((.*?)\)/g,
        (_,x)=>Math.cos(x*Math.PI/180));

        expression = expression.replace(/tan\((.*?)\)/g,
        (_,x)=>Math.tan(x*Math.PI/180));

        expression = expression.replace(/sqrt\((.*?)\)/g,
        (_,x)=>Math.sqrt(x));

        expression = expression.replace(/log\((.*?)\)/g,
        (_,x)=>Math.log10(x));

        expression = expression.replace(/ln\((.*?)\)/g,
        (_,x)=>Math.log(x));

        screen.value = eval(expression);

    }catch{
        screen.value = "Error";
    }
}

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    if(
        "0123456789+-*/().".includes(key)
    ){
        screen.value += key;
    }

    if(key==="Enter"){
        calculate();
    }

    if(key==="Backspace"){
        backspace();
    }

    if(key==="Escape"){
        clearScreen();
    }

});