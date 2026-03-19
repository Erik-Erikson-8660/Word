window.onload = function(){
    let a = document.getElementById("num");
    a.innerHTML = localStorage.getItem("words");
    let b = localStorage.getItem("words")
    while(b > 0){
        b -= 1
        document.getElementById("paragraph").innerHTML += "word "
    }
}

function clicks(){
    let a = document.getElementById("num");
    localStorage.setItem("words", Number(a.innerHTML) + 1);
    a.innerHTML = Number(a.innerHTML) + 1

    document.getElementById("paragraph").innerHTML += "word "
}

onkeydown = function (){
    let a = document.getElementById("num");
    localStorage.setItem("words", Number(a.innerHTML) + 1);
    a.innerHTML = Number(a.innerHTML) + 1

    document.getElementById("paragraph").innerHTML += "word "
}