let players = [];
let currentPlayer = 0;

function startPvP(){
    document.getElementById("menu").style.display="none";
    document.getElementById("setup").style.display="block";
}

function savePlayer(){

    let player = {
        name: document.getElementById("name").value,
        attack: parseInt(document.getElementById("attack").value),
        magic: parseInt(document.getElementById("magic").value),
        role: document.getElementById("role").value,
        hp: 100,
        defend: false
    };

    players.push(player);

    if(players.length < 2){
        document.getElementById("playerTitle").innerText="Player 2";

        document.getElementById("name").value="";
        document.getElementById("attack").value="";
        document.getElementById("magic").value="";

    } else {
        startBattle();
    }
}

function startBattle(){
    document.getElementById("setup").style.display="none";
    document.getElementById("battle").style.display="block";

    updateUI();
}

function updateUI(){

    document.getElementById("p1Name").innerText=players[0].name;
    document.getElementById("p2Name").innerText=players[1].name;

    document.getElementById("p1Stats").innerText=
    `ATK:${players[0].attack} MAG:${players[0].magic}`;

    document.getElementById("p2Stats").innerText=
    `ATK:${players[1].attack} MAG:${players[1].magic}`;

    updateHP();
    document.getElementById("turnText").innerText=
    players[currentPlayer].name + "'s Turn";
}

function updateHP(){

    document.getElementById("p1HP").style.width=
    players[0].hp + "%";

    document.getElementById("p2HP").style.width=
    players[1].hp + "%";
}

function action(type){

    let attacker = players[currentPlayer];
    let defender = players[1-currentPlayer];

    let damage = 0;

    if(type === "attack"){
        damage = (attacker.attack/2) + Math.random()*10;
    }

    if(type === "magic"){
        damage = attacker.magic + Math.random()*15;
    }

    if(type === "kick"){
        damage = 10 + Math.random()*8;
    }

    if(type === "defend"){
        attacker.defend = true;
        log(attacker.name + " is defending!");
        switchTurn();
        return;
    }

    if(defender.defend){
        damage = damage / 2;
        defender.defend = false;
    }

    defender.hp -= damage;

    if(defender.hp < 0) defender.hp = 0;

    log(attacker.name + " used " + type + " → " + Math.floor(damage) + " damage");

    if(defender.hp <= 0){
    defender.hp = 0;
    updateHP();
    showWinner(attacker);
    return;
}

    switchTurn();
    updateUI();
}

function switchTurn(){
    currentPlayer = 1 - currentPlayer;
    updateUI();
}

function log(msg){
    let div = document.getElementById("log");
    div.innerHTML = msg + "<br>" + div.innerHTML;
}

function showWinner(winner){
    document.getElementById("battle").style.display = "none";
    document.getElementById("winScreen").style.display = "flex";
    document.getElementById("winnerText").innerText =
        "🏆 " + winner.name + " Wins!";
}

function restartGame(){

    players = [];
    currentPlayer = 0;

    document.getElementById("name").value = "";
    document.getElementById("attack").value = "";
    document.getElementById("magic").value = "";

    document.getElementById("log").innerHTML = "";

    document.getElementById("winScreen").style.display = "none";
    document.getElementById("battle").style.display = "none";
    document.getElementById("setup").style.display = "none";
    document.getElementById("menu").style.display = "block";

}