/*const display=document.querySelector('.display');
const numberButtons= document.querySelectorAll('.number');
const operatorButtons=document.querySelectorAll('.operator')
const equalButton=document.querySelector('.equal')
const clearButton=document.querySelector('.clear')

let currentInput = "";
let firstOperand = null;
let operator = null;



numberButtons.forEach(button =>{
    button.addEventListener('click', ()=>{
     currentInput += button.textContent;
     display.value=currentInput;

    })
})
//Operators
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentInput === "") return;

        firstOperand = parseFloat(currentInput);
        operator = button.textContent;  
        currentInput = "";
    });
});

// Equals button
equalButton.addEventListener('click', () =>{
if(firstOperand===null || currentInput==="")return;

const secondOperand=parseFloat(currentInput);
let result;
if (operator==='+') result=firstOperand + secondOperand;
if (operator==='-') result=firstOperand - secondOperand;
if (operator==='*') result=firstOperand * secondOperand;
if (operator==='/') result=firstOperand / secondOperand;

display.value=result;
currentInput=result.toString();
firstOperand=null;
secondOperand=null;
});
// clear button
clearButton.addEventListener('click', () =>{
    currentInput="";
    firstOperand=null;
    secondOperand=null;
    display.value=""
})*/
const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalButton = document.querySelector('.equal'); // <- fixed selector
const clearButton = document.querySelector('.clear');

let currentInput = "";
let firstOperand = null;
let operator = null;
let justCalculated=false;

// Number buttons
numberButtons.forEach(button =>{
  button.addEventListener('click', () =>{
  if(justCalculated){
     currentInput="";
    justCalculated=false;
  } 
  currentInput += button.textContent;
    display.value = currentInput;   
  })
})


// Operators
operatorButtons.forEach(button =>{
button.addEventListener('click', ()=>{
  if(currentInput==="") return;

  if(firstOperand===null){
    firstOperand=parseFloat(currentInput);

  }else{
    const secondOperand =parseFloat(currentInput);
    firstOperand=calculate(firstOperand, secondOperand, operator);
    display.value=formatDisplay(firstOperand);
  }
  operator=button.textContent;
  currentInput="";
  
})
})
// Equals button

equalButton.addEventListener('click', ()=>{
  if(firstOperand===null || currentInput==="")return;
 const secondOperand=parseFloat(currentInput);
 const result=calculate(firstOperand,secondOperand, operator);
 display.value=formatDisplay(result);

 currentInput=result.toString();
 firstOperand=null;
 secondOperand=null;
 justCalculated=true;
})

// Clear button
clearButton.addEventListener('click', () => {
  currentInput = "";
  firstOperand = null;
  operator = null;
  display.value = "";
 justCalculated=false;
});

//the calculation helper
function calculate(a,b,op){
  if(op==='+')return a+b;
  if(op==='-') return a-b;
  if(op==='/')return a/b;
  if(op==='*') return a*b;
  return b

}
function formatDisplay(n){
  if(Number.isInteger(n)) return n;
  return parseFloat(n.toFixed(10)).toString();
}


