



const red = document.getElementById("red")
const yellow = document.getElementById("yellow")

const green = document.getElementById("green")

const message = document.getElementById("message")

red.addEventListener("click", () => {
    red.style.backgroundColor = "red"

    yellow.style.backgroundColor = "#444"
    green.style.backgroundColor = "#444"


    message.innerHTML = "С<br>Т<br>О<br>Й"
    message.style.color = "red"
})

yellow.addEventListener("click", () => {
    red.style.backgroundColor = "#444"

    yellow.style.backgroundColor = "yellow"
    green.style.backgroundColor = "#444"

    message.innerHTML = "Ж<br>Д<br>И"
    message.style.color = "yellow"

})

green.addEventListener("click", () => {
    red.style.backgroundColor = "#444"
    yellow.style.backgroundColor = "#444"
    green.style.backgroundColor = "lime"

    message.innerHTML = "И<br>Д<br>И"

    message.style.color = "lime"
})




