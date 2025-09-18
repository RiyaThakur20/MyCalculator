let input = document.getElementById("inputbtn");
let buttons = document.querySelectorAll("button");
let clickSound = document.getElementById("click-sound");

// this is for Sound
function playClick() {
  clickSound.currentTime = 0; // har click pe sound start se bajega
  clickSound.play().catch(err => console.log(err)); // error handle
}
document.querySelectorAll(".calculator button" ).forEach(btn => {
  btn.addEventListener("click", () => {
    playClick(); // sound bajega
  });
});


let string = "";
let arr = Array.from(buttons);
arr.forEach(button =>{
    button.addEventListener("click", (e)=>{
        if(e.target.innerHTML== "="){
           string = eval(string);
           input.value = string;
        }
        else if(e.target.innerHTML == "AC"){
           string = ""
           input.value = string
        }
        else if(e.target.innerHTML== "DEL"){
            string = string.substring(0, string.length-1);
            input.value = string
        }

        else{
           string += e.target.innerHTML;
           input.value = string;
        }
    });
});