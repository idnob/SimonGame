var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;

$(document).on("keypress",function(event){

  if (!started && event.key==="a") {
    console.log(this.text);
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
  });

$(".btn").on("click",function(event){
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playsound(userChosenColour);
  animatePress(userChosenColour);

  checkAnswer(userClickedPattern.length-1);
});

function checkAnswer(currentLevel){

  if (gamePattern[currentLevel]===userClickedPattern[currentLevel]){
    console.log("success");
    if (userClickedPattern.length===gamePattern.length){
      setTimeout(function () {
        nextSequence();
      },1000);
    }
  }else {
    console.log("wrong");
    playsound("wrong");
    $("body").addClass("game-over");
    setTimeout(function(){
    $("body").removeClass("game-over");
  }, 200);
  $("h1").first().text("Game Over, Press Any Key to Restart");
  startOver();
}
}

function startOver(){
  level = 0;
  gamePattern = [];
  started = false;
}


function nextSequence(){
  userClickedPattern = [];
  level++;
  $("h1").first().text("Level " + level);
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);
  $("#"+randomChosenColour).fadeOut(100).fadeIn(100);

playsound(randomChosenColour);
}


function playsound(name){
  switch(name) {
  case "blue":
  var audio = new Audio("sounds/blue.mp3")
  break;
  case "green":
  var audio = new Audio("sounds/green.mp3")
  break;
  case "red":
  var audio = new Audio("sounds/red.mp3")
    break;
  case "wrong":
  var audio = new Audio("sounds/wrong.mp3")
      break;
  case "yellow":
  var audio = new Audio("sounds/yellow.mp3")
        break;

  default: console.log(name);
  }
  audio.play();
}

function animatePress(currentColour){
  $("."+currentColour).addClass("pressed");
  setTimeout(function(){
  $("."+currentColour).removeClass("pressed");
}, 100);
}
