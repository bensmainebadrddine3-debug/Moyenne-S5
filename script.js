function toggleTheme(){
document.body.classList.toggle("dark");
}

function val(id){
return parseFloat(document.getElementById(id).value) || 0;
}

function moduleCoef4(exam, td, tp){
return 0.5*exam + 0.5*((td+tp)/2);
}

function calculer(){

let m1 = moduleCoef4(val("m1_exam"), val("m1_td"), val("m1_tp"));
let m2 = moduleCoef4(val("m2_exam"), val("m2_td"), val("m2_tp"));
let m3 = moduleCoef4(val("m3_exam"), val("m3_td"), val("m3_tp"));

let m4 = 0.6*val("m4_exam") + 0.4*val("m4_tp");
let m5 = 0.6*val("m5_exam") + 0.4*val("m5_tp");
let m6 = 0.6*val("m6_exam") + 0.4*val("m6_td");

let m7 = val("m7_exam");
let m8 = val("m8_exam");

document.getElementById("m1_res").innerText = m1.toFixed(2);
document.getElementById("m2_res").innerText = m2.toFixed(2);
document.getElementById("m3_res").innerText = m3.toFixed(2);
document.getElementById("m4_res").innerText = m4.toFixed(2);
document.getElementById("m5_res").innerText = m5.toFixed(2);
document.getElementById("m6_res").innerText = m6.toFixed(2);
document.getElementById("m7_res").innerText = m7.toFixed(2);
document.getElementById("m8_res").innerText = m8.toFixed(2);

let moyenne = (
m1*4 + m2*4 + m3*4 +
m4*2 + m5*2 + m6*2 +
m7 + m8
) / 20;

let moyenneElement = document.getElementById("moyenne_generale");
let decision = document.getElementById("decision");
let progressBar = document.getElementById("progress-bar");

moyenneElement.innerText = moyenne.toFixed(2);

let percentage = (moyenne/20)*100;
progressBar.style.width = percentage + "%";

if(moyenne >= 10){
moyenneElement.className="success";
decision.innerText="Admis";
decision.style.color="#1cc88a";
progressBar.style.background="#1cc88a";
}else{
moyenneElement.className="fail";
decision.innerText="Ajourné";
decision.style.color="#e74a3b";
progressBar.style.background="#e74a3b";
}
}

function generatePDF(){

const { jsPDF } = window.jspdf;
const doc = new jsPDF();

let moyenne = document.getElementById("moyenne_generale").innerText;
let decision = document.getElementById("decision").innerText;

doc.setFontSize(18);
doc.text("Releve de Notes - S5", 20, 20);

doc.setFontSize(14);
doc.text("Moyenne Générale: " + moyenne + " /20", 20, 50);
doc.text("Résultat: " + decision, 20, 65);

doc.save("Releve_Notes_S5.pdf");
}