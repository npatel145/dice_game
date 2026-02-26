function rollDie() {

    var bet = parseFloat(document.getElementById("betAmount").value);
    var roll = (Math.random() * 6) + 1;
    roll = parseInt(roll);

    var message = "";

    if (roll == 1 || roll == 6) {
        var winnings = bet * 1.25;
        message = "You rolled a " + roll + ". You won! You have won $" 
                + winnings.toFixed(2) + ". Congratulations!";
    } 
    else {
        message = "You rolled a " + roll + ". Unfortunately, you have lost. Sorry!";
    }

    document.getElementById("output").innerHTML = message;
}
