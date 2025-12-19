let count = 0;

function clicked() {
    count +=1
    document.getElementById("count-el").innerText = count
}

function save() {

    document.getElementById("save-el").innerHTML += count + " - "
    console.log(count)
}