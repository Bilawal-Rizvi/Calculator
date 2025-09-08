const string="";
const inputs=document.querySelectorAll(".input");
const display=document.querySelector(".dis");
for(let input of inputs){
    console.log(input);
    input.addEventListener("click",()=>{
        display.value +=input.value;
    })
}