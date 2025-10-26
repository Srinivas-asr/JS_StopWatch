
function startall(){
    start1();
    start2();
    start3();
}

function stopall(){
    stop1();
    stop2();
    stop3();
}

function restartall(){
    stopall();
    interval1=0;
    interval2=0;
    interval3=0;
    count1=0;
    count2=0;
    count3=0;
    document.getElementById("min").innerText=count1.toString().padStart(2, '0');
    document.getElementById("sec").innerText=count2.toString().padStart(2, '0');
    document.getElementById("msec").innerText=count2.toString().padStart(2, '0');
}




let interval1;
let count1=0;
function start1(){
    interval1=setInterval(function (){
        count1++;
        
        
        if (count1==60){
            count1=0;

        }
        
        document.getElementById("min").innerText=count1.toString().padStart(2, '0');
    },60000);
    
}
function stop1(){
    clearInterval(interval1);
}


let interval2;
let count2=0;
function start2(){
    interval2=setInterval(function (){
        count2++;
        if (count2==60){
            count2=0;

        }
        document.getElementById("sec").innerText=count2.toString().padStart(2, '0');
    },1000);
}
function stop2(){
    clearInterval(interval2);
}

let interval3;
let count3=0;

function start3(){
    interval3=setInterval(function (){
        count3++;
        if(count3==100){
            count3=0;
        }
        document.getElementById("msec").innerText=count3.toString().padStart(2, '0');
    },10);
}
function stop3(){
    clearInterval(interval3);
}