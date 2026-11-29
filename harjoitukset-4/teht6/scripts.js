const ball = document.getElementById("ball")

let offsetX = 0
let offsetY = 0
let mouseX = 0
let mouseY = 0
isMouseDown = false

ball.addEventListener("mousedown", (e) => {
    isMouseDown = true
    offsetX = ball.offsetLeft - e.clientX
    offsetY = ball.offsetTop - e.clientY
})

document.addEventListener("mousemove", (e) => {
    if (!isMouseDown) {
        return
    }
    e.preventDefault()
    mouseX = e.clientX + offsetX
    mouseY = e.clientY + offsetY
    ball.style.left = mouseX + "px"
    ball.style.top = mouseY + "px"
})

document.addEventListener("mouseup", (e) => {
    isMouseDown = false
})