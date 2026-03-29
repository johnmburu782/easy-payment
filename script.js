function calculatePayroll(){
let basic=parseFloat(document.getElementById("Basic").value) || 0;
let overtime=parseFloat(document.getElementById("overtime").value) ||0;
let Bonus=parseFloat(document.getElementById("bonus").value) || 0;
let allowances=parseFloat(document.getElementById("allowances").value)||0;

let gross=basic + overtime + Bonus + allowances;


let paye=parseFloat(document.getElementById("paye").value) ||0;
let sha=parseFloat(document.getElementById("shaa").value) ||0;
let nssf=parseFloat(document.getElementById("nssf").value) ||0;
let loans=parseFloat(document.getElementById("loans").value) ||0;

let deductions= paye + sha + nssf + loans;


let net= gross - deductions;

document.getElementById("results").innerText= "Net Salary: Ksh " +net.toLocaleString();
}