 let body = document.querySelector("body");
 let btn = document.querySelector(".btn");
 let dark = document.querySelector(".dark");
 dark.addEventListener("click",()=>{
    if(dark) {
   body.style.backgroundColor="black";
   body.style.color="white";
    }
    else{
        body.style.backgroundColor="white";
   body.style.color="black";
    }
     dark = !dark; // toggle state
 });
 let display = document.getElementById("display");

  function appendValue(val) {
    display.value += val;
  }

  function clearDisplay() {
    display.value = "";
  }

  function deleteLast() {
    display.value = display.value.slice(0, -1);
  }

  function calculate() {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  }