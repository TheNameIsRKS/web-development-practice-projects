import { getStockData } from "./fakeStockAPI.js";

setInterval(function() {
    const stockData = getStockData()
    renderStockTicker(stockData)
}, 1500)

let prevPrice = null

function renderStockTicker(stockData) {
    const stockDisplayName = document.getElementById('name')
    const stockDisplaySymbol = document.getElementById('symbol')
    const stockDisplayPrice = document.getElementById('price')
    const stockDisplayPriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById('time')    

    const { name, sym, price, time } = stockData  

    const priceDirectionIcon = price > prevPrice ? 'green.png' : price < prevPrice ? 'red.png' : 'grey.png'
    const priceIconElement = document.createElement('img')
    priceIconElement.src = `svg/${priceDirectionIcon}`
    priceIconElement.alt = 'Price direction icon'
    priceIconElement.width = 14;   // small ticker size
    priceIconElement.height = 14;
    stockDisplayPriceIcon.innerHTML = ''
    stockDisplayPriceIcon.appendChild(priceIconElement)
    stockDisplayName.innerText = name
    stockDisplaySymbol.innerText = sym
    stockDisplayPrice.innerText = price
    stockDisplayTime.innerText = time

    prevPrice = price
}
