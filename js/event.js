
let btn = document.getElementById("sign")
btn.ondblclick = ()=>{
var pass = document.getElementById("pass").value 
    var passLen = pass.length 
    var passCap = /[A-Z]/.test(pass)
    var passSml = /[a-z]/.test(pass)
    var passNum = /[0-9]/.test(pass)
    // var passSymbol = / [^A-Za-z0-9] /.test(pass)

    if( passLen>=8 && passCap && passSml && passNum ){
        document.getElementById("msgPass").textContent = "Strong Password"
    }
    else{
        document.getElementById("msgPass").textContent = "كلمة المرور يجب أن تحتوى على حروف كبيرة وحروف صغيرة وأرقام وتكون 8 حروف أو أكثر"
        // document.getElementById("msgPass").textContent = "Weak Password"
    }
}


function signUp(){
    
}

function CheckLetter(event){
          if(event.key== " " || event.key=="a"){
        event.preventDefault()
        // alert("space is not allowed")
    }
}


function txtFocus(){
    document.getElementById("pass").style.backgroundColor = "green"
}

function txtbl(){
    document.getElementById("pass").style.backgroundColor = "white"
}

function view(){
    var n1 = document.getElementById("txt").value
    document.getElementById("show").textContent = n1

    // if(n1.length >= 8){
    //     document.getElementById("show").textContent = "Strong Password"
    //     document.getElementById("show").style.color = "green"
    // }
    // else{
    //     document.getElementById("txt").style.border = "solid red "
    //     document.getElementById("show").textContent = "Weak Password"
    //     document.getElementById("show").style.color = "red"
    // }

    // if(document.getElementById("txt1").value != document.getElementById("txt").value){
    //     document.getElementById("txt1").style.border = "solid red "
    // }

}

function chngPar(){
    // alert("Welcome")
    document.getElementById("par").style.color = "red"
}

function chngOriginal(){
    document.getElementById("par").style.color = "black"
}


window.onscroll = function(){
    if(document.documentElement.scrollTop >= 300){
        // document.querySelector(".btnUp").style.display = "block"
        document.querySelector(".btnUp").classList.remove("hideBtn")
    }
    else{
        // document.querySelector(".btnUp").style.display = "none"
        document.querySelector(".btnUp").classList.add("hideBtn")
    }
}


function up(){
    // document.getElementById("txtuser").scrollIntoView({ 
    //     behavior:"smooth" , 
    //     block: "center"
    // })

    window.location.href = "crud.html"
}


document.getElementById("btnAdd").onclick = function(){
    let newItm = document.createElement("h2")
    newItm.textContent = "New Item"
    newItm.classList.add("NEW")
    // document.getElementById("sec").appendChild(newItm)
    document.getElementById("sec").prepend(newItm)
}