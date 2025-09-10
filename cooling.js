
let mode=document.getElementById("mode")
mode.innerHTML=`
    <h1 style="color: white; background-color:black ;font-family: 'digital-7' , monospace; font-size: 50px;">COOL</h1><i class="fa-regular fa-snowflake" style="color:white; background-color: black; font-size: 40px;"></i>
    `
    function cool(){
    let mode=document.getElementById("mode")
    mode.innerHTML=`
    <h1 style="color: white; background-color:black ;font-family: 'digital-7' , monospace; font-size: 50px;">COOL</h1><i class="fa-regular fa-snowflake" style="color:white; background-color: black; font-size: 40px;"></i>
    `
    }
    function hot(){
        let mode=document.getElementById("mode")
        mode.innerHTML=`
    <h1 style="color: white; background-color:black ;font-family: 'digital-7' , monospace; font-size: 50px;">HOT</h1><i class='bx  bx-hot' style="color:white; background-color: black; font-size: 40px;"></i>
    `
    }
    function swing(){
        let mode=document.getElementById("mode")
        mode.innerHTML=`
    <h1 style="color: white; background-color:black ;font-family: 'digital-7' , monospace; font-size: 40px;">SWING</h1><i class='bx  bx-air-conditioner' style="color:white; background-color: black; font-size: 30px;"></i>
        `
    }

let num=24;
let number=document.getElementById("number").innerHTML=num
function add(){

if(num < 30){
    num++;
}
let number=document.getElementById("number");
number.innerHTML =num
}

function minus(){
    if(num > 20){
        num--;
    }
    let number=document.getElementById("number");
    number.innerHTML =num
    }

    function show(){
        let shasha=document.getElementById("shasha")
        shasha.innerHTML=`
        `
    }
    let fanh = 0; // القيمة الافتراضية
    document.getElementById("fan").innerHTML = fanh;

    function fano() {
      if (fanh < 5) {   // أقصى قيمة 5
        fanh++;
      }
      document.getElementById("fan").innerHTML = fanh;
    }
    function fanz() {
        if (fanh > 0) {   // أقصى قيمة 5
          fanh--;
        }
        document.getElementById("fan").innerHTML = fanh;
      }
function show(){
    shasha.innerHTML=``
}