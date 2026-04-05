
const generatePasswordsBtn = document.getElementById("btnGeneratePasswords")
const lengthInput = document.getElementById("lengthInput");
const upperCaseInput = document.getElementById("uppercaseInput");
const lowerCaseInput = document.getElementById("lowercaseInput");
const numbersCaseInput = document.getElementById("numbercaseInput");
const specialCaseInput = document.getElementById("specialcaseInput");
const outputOne = document.getElementById("outputInputOne")
const outputTwo = document.getElementById("outputInputTwo")

let withLowerCase, withUpperCase, withNumbers, withSpecialCharacter, length, toastContainer




// Reset the page by every render
function initialState() {
  withLowerCase = true
  withUpperCase = true
  withNumbers = true
  withSpecialCharacter = true

  lowerCaseInput.checked = withLowerCase
  upperCaseInput.checked = withUpperCase
  numbersCaseInput.checked = withNumbers
  specialCaseInput.checked = withSpecialCharacter
}

function generatePasswort(uppercaseEl, lowercaseEl, numbersEl, specialEl, len) {
  const uppercase = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
  
  const lowercase = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
  
  const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
  const specials = ["~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"]
  
  const characters = []
  let password = ""

  if(uppercaseEl.checked) characters.push(...uppercase)
  if(lowercaseEl.checked) characters.push(...lowercase)
  if(specialEl.checked) characters.push(...specials)
  if(numbersEl.checked) characters.push(...numbers)
  
  for (let i = 0; i < len; i++) {
    let index = getRandomIndex(characters.length)
    password += characters[index]
  }
  
  return password
}

function getRandomIndex(len) {
  return Math.floor(Math.random() * len)
}

function initToast() {
  if (!document.querySelector(".toast-container")) {
    document.body.insertAdjacentHTML("afterbegin", `<div class="toast-container"></div>`)
  }
  toastContainer = document.querySelector(".toast-container")
}



function addToClipboard(e) {
  e.target.select()
  navigator.clipboard.writeText(e.target.value).then(() => {
    initToast();
    generteToast("Copied")
  }).catch(err => {
    console.error("Failed to copy: ", err)
  })
}

function generteToast(msg) {
  toastContainer.insertAdjacentHTML("beforeend", `
    <div class="toast">
    <i class="fa-solid fa-circle-check"></i>
    <p>${msg}</p>
    <i class="fa-solid fa-x close-x"></i>
  </div>
  `)
  const toast = toastContainer.lastElementChild

  const closeBtn = toast.querySelector(".close-x")
  closeBtn.addEventListener("click", () => removeToast(toast))
  
  setTimeout(() => removeToast(toast), 4000)
}

function removeToast(el) {
  setTimeout(() => el.remove(), 0)
}


initialState()

lengthInput.addEventListener("input", () => {
  let value = lengthInput.value
  let maxValue = 30
  const regex = /^\d+$/
  const isValid = regex.test(value)

  if (!isValid && value.length !== 0) {
    alert("Only numbers allowed")
    lengthInput.value = value.slice(0, value.length - 1)
  }

  if (value > maxValue) {
    alert("Length can not be more than 30")
    lengthInput.value = maxValue
  }
})

generatePasswordsBtn.addEventListener("click", () => {
  const len = Number(lengthInput.value)
  let passwordOne = generatePasswort(upperCaseInput, lowerCaseInput, numbersCaseInput, specialCaseInput, len)
  let passwordTwo = generatePasswort(upperCaseInput, lowerCaseInput, numbersCaseInput, specialCaseInput, len)
  
  outputOne.value = passwordOne
  outputTwo.value = passwordTwo
})



outputOne.addEventListener("click", (e) => {
  if (e.target.value !== "") {
    addToClipboard(e)
  }
})

outputTwo.addEventListener("click", (e) => {
  if (e.target.value !== "") {
    addToClipboard(e)
  }
})
