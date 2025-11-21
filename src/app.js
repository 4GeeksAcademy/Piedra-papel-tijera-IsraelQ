


const choices= ["rock","scissors","paper","lizard", "spock"];
const rules = {
rock: ['scissors', "lizard"], 
paper:["rock", "spock"],
spock: ["scissors", "rock"],
scissors:["paper","lizard"],
lizard:["paper", "spock"],
spock:["scissors","rock"],
}


const juego = (usersChoice) =>{
const computerIndex = Math.floor(Math.random()*choices.length)
const computerChoice = choices[computerIndex]

if (usersChoice === computerChoice){
  console.log("Empate!!!⚖️")
}
else if (rules[usersChoice].includes(computerChoice)){
  console.log("Ganaste!!🎉🎉")
}

else console.log("Perdiste!!!😞😞")




}

juego("lizard")