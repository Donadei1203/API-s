//Consumir API Dólar

fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL').then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById('valorDolar').innerHTML = "R$:" + economia.USDBRL.bid
    document.getElementById('menDolar').innerHTML = "R$:" + economia.USDBRL.low
    document.getElementById('maiDolar').innerHTML = "R$:" + parseFloat(economia.USDBRL.high)
})