
let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("btn")
const deleBtn = document.getElementById("dele-btn")
const tabBtn = document.getElementById("tab-btn")
const ulEl = document.getElementById("ul-el")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

tabBtn.addEventListener("click", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })

})

inputBtn.addEventListener("click", function () {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
})

deleBtn.addEventListener("click", function () {
    localStorage.clear()
    myLeads = []
    render(myLeads)
})

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `<li>
                        <a target='_blank' href ='${leads[i]}'>${leads[i]}
                        </a>
                    </li>`
    }
    ulEl.innerHTML = listItems
}

const imgs = ["icon.png"]

function renderImg () {
    let img = ""
    for (let i = 0; i < imgs.length; i++)
    {
        img += `<img src=${imgs[i]}>`
    }
    tempI.innerHTML = img
}