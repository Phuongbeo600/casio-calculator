const display=document.getElementById("display");
const result=document.getElementById("result");/* Chỗ hiển thị ra đáp án ở dưới góc phải */
function addNumber(a){
    display.style.textAlign="left";
    let pos= display.selectionStart;
    let text=display.value;
    display.value=text.slice(0,pos)+a+text.slice(pos);
    display.focus();
    display.setSelectionRange(pos+1,pos+1);
    result.value="";
}
function backspace(){
    let pos=display.selectionStart;
    let text=display.value;
    if (pos>0){
        display.value=text.slice(0,pos-1)+text.slice(pos);
        display.setSelectionRange(pos-1,pos-1);
        display.focus();
    }    
}
function moveLeft(){
  let pos=display.selectionStart;
  display.focus();
  if(pos>0){
    display.setSelectionRange(pos-1,pos-1);
  }else{
    display.setSelectionRange(pos,pos);
  }
}
function moveRight(){
    let pos=display.selectionStart;
    let text=display.value;
    display.focus();
    if(pos<text.length){
        display.setSelectionRange(pos+1,pos+1);
    }else{
        display.setSelectionRange(pos,pos);
    }
}
const res=document.getElementById("res");
let angleMode = "RAD";   
function toggleMode(){
  if(angleMode === "RAD"){
    angleMode = "DEG";
  }else{
    angleMode = "RAD";
  }

  document.getElementById("mode").innerText = angleMode;
}

function count(){
    try{
    let text=display.value;
    let calc = text.replace(/x/g,"*").replace(/:/g,"/");
    calc = calc.replace(/√(\d+)/g,"Math.sqrt($1)");
    calc = calc.replace(/ANS/g, ANS);
    calc = calc.replace(/\^/g,"**");
    calc = calc.replace(/log\((\d+)\)/g, "Math.log($1)");
    calc = calc.replace(/ln\((\d+)\)/g, "Math.log($1)");
    calc = calc.replace(/⁻¹/g, "**-1");
    calc = calc.replace(/sin\((\d+)\)/g, "Math.sin($1)");
    calc = calc.replace(/sin\((\d+)\)/g, function(match,x){
    if(angleMode==="DEG"){
        return `Math.sin(${x}*Math.PI/180)`
    }else{
        return `Math.sin(${x})`
    }
    });

calc = calc.replace(/cos\((\d+)\)/g, function(match,x){
    if(angleMode==="DEG"){
        return `Math.cos(${x}*Math.PI/180)`
    }else{
        return `Math.cos(${x})`
    }
    });

calc = calc.replace(/tan\((\d+)\)/g, function(match,x){
    if(angleMode==="DEG"){
        return `Math.tan(${x}*Math.PI/180)`
    }else{
        return `Math.tan(${x})`
    }
});
    calc = calc
  .replace(/×/g, "*")
  .replace(/\^/g, "**");
    let res=eval(calc);
    result.value=res;
    if(result.value.length > 14){
    result.value = result.value.slice(0,14);
    }
    result.style.textAlign="right";
    }catch(error){
        display.value="Lỗi cú pháp  [AC]  : Huỷ" ;
    }
}
function reset(){
    display.value="";
    result.value="";
}
result.addEventListener("keydown", e => e.preventDefault());
display.addEventListener("keydown", e => e.preventDefault());
function off(){
    const mode=document.getElementById("mode");
    let buttons=document.querySelectorAll("button");
    buttons.forEach((btn)=>{
        if (btn.innerText!=="On"){
            btn.disabled=true;
        }
    })
    result.value="";
    mode.innerText="";
    display.value="   CASIO OFF";

}
function on(){
    let buttons=document.querySelectorAll("button");
    const mode=document.getElementById("mode");
    buttons.forEach((btn)=>{
            btn.disabled=false;
            display.value="";
            mode.innerText="Chọn chế độ";
            display.focus();
        }
    )

}

let ANS=0;

let X = 0;

function saveX(){
    X = Number(result.value);
}

function useX(){
    display.value += X;
}
function useANS(){
    display.value="";
    display.value+="ANS";
    ANS=result.value;
}

