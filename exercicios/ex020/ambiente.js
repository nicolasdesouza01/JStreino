let num = [5, 4, 6, 8, 3]

console.log(num)
num.push(1)
num.sort()

for (let pos in num) {
    console.log(num[pos])
}

let find = num.indexOf(10)
if (find != -1) {
    console.log(`O valor 10 está na posição ${find}`)
}else{
    console.log('Seu número não foi encontrado')
}