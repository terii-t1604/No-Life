// =====================
// COACH NO-LIFE
// =====================

const coachMessages = {

perfect: [
"🔥 Journée parfaite. Continue comme ça.",
"🏆 Tu construis ton succès aujourd'hui.",
"💪 Tu avances plus vite que tu ne le crois."
],

good: [
"👍 Bonne journée. Demain peut être encore meilleur.",
"🚀 Tu es sur la bonne voie.",
"💯 Continue d'enchaîner les petites victoires."
],

bad: [
"⚠️ Une mauvaise journée ne définit pas ton parcours.",
"🔥 Recommence demain. Ne lâche rien.",
"💪 Le plus important est de revenir."
]

};

function updateCoach() {

let checks = 0;

const soda = document.getElementById("soda").checked;
const marche = document.getElementById("marche").checked;
const eau = document.getElementById("eau").checked;
const assiette = document.getElementById("assiette").checked;

if(soda) checks++;
if(marche) checks++;
if(eau) checks++;
if(assiette) checks++;

let message = "";

if(checks === 4){

message =
coachMessages.perfect[
Math.floor(Math.random()*coachMessages.perfect.length)
];

}
else if(checks >= 2){

message =
coachMessages.good[
Math.floor(Math.random()*coachMessages.good.length)
];

}
else{

message =
coachMessages.bad[
Math.floor(Math.random()*coachMessages.bad.length)
];

}

document.getElementById("coachText").innerHTML = message;
}

["soda","marche","eau","assiette"].forEach(id=>{

document.getElementById(id).addEventListener(
"change",
updateCoach
);

});

updateCoach();
