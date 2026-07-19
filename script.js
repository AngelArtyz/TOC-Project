let state = "q0";
let path = ["q0"];
let history = ["Start State: q0"];

const transitions = {

q0:{
    a:"q1",
    b:"q2",
    c:"q3",
},

q1:{
    a:"q1",
    b:"q2",
    c:"q3",
    d:"q7",
    e:"q4",
    f:"q5",
    g:"q5",
    h:"q5",
    i:"q6",
    j:"q1"
},

q2:{
    a:"q1",
    b:"q2",
    c:"q3",
    d:"q7",
    e:"q7",
    f:"q4",
    g:"q5",
    h:"q5",
    i:"q6",
    j:"q2"
},

q3:{
    a:"q1",
    b:"q2",
    c:"q3",
    d:"q7",
    e:"q7",
    f:"q7",
    g:"q4",
    h:"q5",
    i:"q6",
    j:"q3"
},

q4:{
    a:"q4",
    b:"q4",
    c:"q4",
    d:"q4",
    e:"q4",
    f:"q4",
    g:"q4",
    h:"q4",
    i:"q4",
    j:"q0"
},

q5:{
    a:"q5",
    b:"q5",
    c:"q5",
    d:"q5",
    e:"q5",
    f:"q5",
    g:"q5",
    h:"q5",
    i:"q5",
    j:"q0"
},

q6:{
    a:"q6",
    b:"q6",
    c:"q6",
    d:"q6",
    e:"q6",
    f:"q6",
    g:"q6",
    h:"q6",
    i:"q6",
    j:"q0"
},

q7:{
    a:"q7",
    b:"q7",
    c:"q7",
    d:"q7",
    e:"q7",
    f:"q7",
    g:"q7",
    h:"q7",
    i:"q6",
    j:"q0"
}

};

function input(symbol){

    let oldState = state;

    if(transitions[state] && transitions[state][symbol]){
        state = transitions[state][symbol];
    }else{
        show("Invalid Transition");
        return;
    }
    
    display(oldState,symbol,state);

}

function display(from,input,to){

document.getElementById("state").innerHTML =
"Current State : " + to;

let msg = "δ(" + from + "," + input + ") = " + to;

switch(to){

case "q1":
msg += "\n\nBigfoot Selected";
break;

case "q2":
msg += "\n\nBanana Chips Selected";
break;

case "q3":
msg += "\n\nPepper Shrimp Selected";
break;

case "q4":
msg += "\n\nExact Payment\nDispensing Product";
document.getElementById("output").innerHTML="Product Dispensed";
break;

case "q5":
msg += "\n\nProduct Dispensed\nReturning Change";
document.getElementById("output").innerHTML="Product + Change";
break;

case "q6":
msg += "\n\nRefund Successful";
document.getElementById("output").innerHTML="Refund Issued";
break;

case "q7":
msg += "\n\nInsufficient Credit";
document.getElementById("output").innerHTML="❌ Payment Rejected";
break;

case "q0":
msg += "\n\nMachine Reset";
document.getElementById("output").innerHTML="Empty";
break;

}

document.getElementById("trace").innerHTML = msg;


/* ---------- DFA TRACE ---------- */

history.push("δ(" + from + "," + input + ") = " + to);

document.getElementById("history").innerHTML =
history.join("\n");


/* ---------- STATE PATH ---------- */

path.push(to);

document.getElementById("path").innerHTML =
path.join(" → ");


/* ---------- NEW TRANSACTION ---------- */

if(to=="q0"){

history.push("--------------------------");
history.push("Start State: q0");

path=["q0"];

document.getElementById("history").innerHTML =
history.join("\n");

document.getElementById("path").innerHTML="q0";

}

}

function show(text){

document.getElementById("trace").innerHTML=text;

}