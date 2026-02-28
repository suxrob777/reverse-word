var word = prompt("so'z kiriting:").trim()
var reverse = ""

for(var i = word.length - 1; i >= 0; i--) {
  reverse = reverse + word[i]
}

alert(reverse)