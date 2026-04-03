<<<<<<< HEAD
let button = document.querySelector("button")

function Precentage() {
    let amount = Number(document.querySelector("#amount").value)
    let discount = document.querySelector("#discount").value
    let total = document.querySelector(".total")

    let result = (amount * (100-discount))/100
    total.textContent = result
=======
let button = document.querySelector("button")

function Precentage() {
    let amount = Number(document.querySelector("#amount").value)
    let discount = document.querySelector("#discount").value
    let total = document.querySelector(".total")

    let result = (amount * (100-discount))/100
    total.textContent = result
>>>>>>> b05d4c42b8b0ea70bfa11efc103bf15a8f223381
}