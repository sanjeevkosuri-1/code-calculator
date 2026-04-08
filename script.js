var screen = document.querySelector(".container .screen")
var btn = document.querySelectorAll(".container .box button")

console.log("hello world")
btn.forEach((value) => {
    value.addEventListener('click', () => {
        if (value.innerHTML === "=") {
            let result = eval(screen.innerHTML)
            screen.innerHTML = result
        }
        else if (value.innerHTML === "C") {
            screen.innerHTML = "0"
        }
        else if (value.innerHTML === 'del') {
            screen.innerHTML = screen.innerHTML.slice(0, -1)
        }
        else if(screen.innerHTML===' '){
            screen.innerHTML="0"
        }
        else if(screen.textContent==='0'){
            if(value.innerHTML==="del"){
                screen.innerHTML="0"
            }
            else if(value.innerHTML==="c"){
                screen.innerHTML="0"
            }
            else if(value.innerHTML==="="){
                screen.innerHTML="0"
            }
            else{

            screen.innerHTML=value.innerHTML
            }
        }
      
        else {
            screen.innerHTML += value.innerHTML
        }




    })

})
