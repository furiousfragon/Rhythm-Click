//https://stackoverflow.com/questions/2444019/how-do-i-generate-a-random-integer-between-min-and-max-in-java
	  	//https://stackoverflow.com/questions/19764018/controlling-fps-with-requestanimationframe
	  	//https://mixkit.co/free-sound-effects/click/
	  	//https://osuskinner.com/element/76953/1780
		  function randomInteger(min, max) {//returns a integer random number
	  		return Math.floor(Math.random() * (max - min + 1)) + min;
			}
			function DisposeHiddenNotes(alist){//deleted notes have have been missed or have been hit
				for(var i=alist.length-1;i>=0;i--){
					var listEl=document.getElementById(alist[i].noteId);
					if(listEl.style.display==="none"){
						listEl.remove();//removes element
						alist.splice(i,1);//removes element from the list shown in the parameter
					}
				}
			}

		  var height = window.innerHeight;//gets the screen height
			var width = window.innerWidth;//gets the screen width

	    var rhythmBox = document.createElement("div");//makes the parallel lines the notes are in
	    rhythmBox.style.position="absolute";//makes it so the poisiton is constantly in 1 place not in the screen but on the page
	    rhythmBox.style.border="thick solid";//makes a border(rectangle) that is around 5px
	    rhythmBox.style.borderColor="RGB(0, 200, 255)";//the color of border
	    rhythmBox.style.borderTop="none";//makes it so that the border top doesn't apear
	    rhythmBox.style.borderBottom="none";//same but for bottom
	    rhythmBox.style.width=width/3+"px";
	    rhythmBox.style.height=height+"px";
	    rhythmBox.style.left=width/3+"px";//how far from the left side the thing is
	    rhythmBox.style.display="none";//makes it so you can't see the object
	    document.body.appendChild(rhythmBox);//adds the element onto the screen(it is hidden now but still)

	    var judgeLineGreat = document.createElement("div");//shown judgement line also for the greats
	    judgeLineGreat.setAttribute("id","Great");//gives it an id/"name tag"
	    judgeLineGreat.style.position="absolute";
	    judgeLineGreat.style.border="2px solid blue";
	    judgeLineGreat.style.width=width/2.5+"px";
	    judgeLineGreat.style.left=width/3.35+"px";
	    judgeLineGreat.style.top=height/1.2+"px";//how far away from the top
			judgeLineGreat.style.display="none";
	    document.body.appendChild(judgeLineGreat);

	    //begin:hidden judgment lines incase you don't hit it fully accuratly

	    var judgeLineGoodE = document.createElement("div");
	    judgeLineGoodE.setAttribute("id","Good E");
	    judgeLineGoodE.style.position="absolute";
	    //judgeLineGoodE.style.border="2px solid blue";
	    judgeLineGoodE.style.width=width/2.5+"px";
	    judgeLineGoodE.style.left=width/3.35+"px";
	    judgeLineGoodE.style.top=height/1.23+"px";
	    document.body.appendChild(judgeLineGoodE);

	    var judgeLineGoodL = document.createElement("div");
	    judgeLineGoodL.setAttribute("id","Good L");
	    judgeLineGoodL.style.position="absolute";
	    //judgeLineGoodL.style.border="2px solid blue";
	    judgeLineGoodL.style.width=width/2.5+"px";
	    judgeLineGoodL.style.left=width/3.35+"px";
	    judgeLineGoodL.style.top=height/1.17+"px";
	    document.body.appendChild(judgeLineGoodL);

	    var judgeLineMehE = document.createElement("div");
	    judgeLineMehE.setAttribute("id","Meh E");
	    judgeLineMehE.style.position="absolute";
	    //judgeLineMehE.style.border="2px solid blue";
	    judgeLineMehE.style.width=width/2.5+"px";
	    judgeLineMehE.style.left=width/3.35+"px";
	    judgeLineMehE.style.top=height/1.26+"px";
	    document.body.appendChild(judgeLineMehE);

	    var judgeLineMehL = document.createElement("div");
	    judgeLineMehL.setAttribute("id","MehL");
	    judgeLineMehL.style.position="absolute";
	    //judgeLineMehL.style.border="2px solid blue";
	    judgeLineMehL.style.width=width/2.5+"px";
	    judgeLineMehL.style.left=width/3.35+"px";
	    judgeLineMehL.style.top=height/1.14+"px";
	    document.body.appendChild(judgeLineMehL);

	    //end:hidden judgment lines


	    var idCount = 0;//give notes id
	    var notes=[];//makes note list

	    var findEmptySpots = function(used){//this function is for finding empty spots in the case of more then 1 note at a time
	    	var stopLoop=false;//variable so you can stop the while loop
	    	while(stopLoop!=true){//while loop for while stop loop is false
		    	var randomSpot=randomInteger(1,4);//random from 1-4
		    	var foundEmpty=true;//variable to see if you have found an empty spot on the columns
		    	for(var i=0;i<used.length;i++){//for loop for the length oh list "used"
		    		if(randomSpot===used[i]){//if the number is the same as one of the numbers in the list then its then false
		    			foundEmpty=false;//no have found
		    		}
		    	}
		    	if(foundEmpty===true){//if at the end found a spot
		    		stopLoop=true;//stop the looping
		    		return randomSpot;//give whatever variable that is used to store this, the spot
		    	}
		    }
	    };

	    var createNote = function(){//this gets a random chance for amounts of notes and then gets a function to make the notes
	    	var usedSpots=[];//list of the used sports
	    	var chance=randomInteger(1,40);//random from 1-40
	    	var noteAmount=null;//makes a variable
	    	//this if stament part is for determining how many notes you want at that part(start)
	    	if(chance<=24){
	    		noteAmount=1;
	    	}
	    	else if(chance<=34&&chance>=25){
	    		noteAmount=2;
	    	}
	    	else if(chance<=39&&chance>=35){
	    		noteAmount=3;
	    	}
	    	else{
	    		noteAmount=4;
	    	}
	    	//(end)
	    	for(var i=0;i<noteAmount;i++){
		    	var spot=findEmptySpots(usedSpots);//calls the function
		    	usedSpots.push(spot);//puts the spot into the used spots list
				var aNote = new rhythmNote(spot);//makes a new note that is at the spot
				notes.push(aNote);//puts it in a list
			}
		};

		var noteSpeed=0;//the speed of the notes(its kinda reversed but it doesn't matter)
		var noteFreq=0;//the frequency of the note spawning

	    class rhythmNote {//makes the notes
	    	constructor(randomInt){
	    		this.noteId="note"+idCount;//stores the note id
	    		var note = document.createElement("div");//make
	    		note.setAttribute("id",this.noteId);//give id
	    		//depending on which key needs to be pressed to hit it/ which column, it is put in a class of those notes
	    		if(randomInt===1){
	    			note.setAttribute("class","d");
	    		}
	    		else if(randomInt===2){
	    			note.setAttribute("class","f");
	    		}
	    		else if(randomInt==3){
	    			note.setAttribute("class","j");
	    		}
	    		else{
	    			note.setAttribute("class","k");
	    		}
	    		note.style.position="absolute";
	    		note.style.width=width/12.3+"px";
	    		note.style.height=height/24+"px";
	    		note.style.background="red";//the color of the element
	    		note.style.border="solid grey";
	    		note.style.left=(randomInt*width/12.5)+width/3.77+"px";
	    		note.style.top="-35px";
	    		note.style.display="inline";//makes the note visible
	    		document.body.appendChild(note);
	    		idCount++;//adds 1 to the variable idCount
	    	}
	    	move(){//moves the notes
	    		var aNote = document.getElementById(this.noteId);//gets the note
	    		aNote.style.top=(parseFloat(aNote.style.top)+height/noteSpeed)+"px";//moves the note down depending on the note speed
	    		if(parseFloat(aNote.style.top)>=height){//if the note is off the screen
	    			aNote.style.display="none";//make disapear
	    			missCount++;//add 1 to miss count variable
		    		if(comboCount>highestCombo){//checks the combo to see if it is the new combo
		    			highestCombo=comboCount;
		    		}
	    			comboCount=0;//makes comboCount 0
	    			var missSound=new Audio("./noises/missnote.mp3");//plays miss sound(broken glass)
	    			missSound.play();
	    		}
	    	}
	    }


	    var popups = [];//a list of popups that are on the screen, popups are for showing you how accuratly you hit a not rather then all the notes

	    var accuracyPopup = function(type,xPos){//the function to make the popups
	    	var createPopup = document.createElement("div");//creates
	   		createPopup.style.position="absolute";
	   		createPopup.style.color="green";
	   		createPopup.style.height=height/50+"px";
	   		createPopup.style.fontSize=height/25+"px";
	   		createPopup.style.left=xPos;//the x placment
	   		createPopup.style.top=height/1.5+"px";//the y placement
	   		createPopup.innerHTML=type;//what the popup says(words)
	   		popups.push(createPopup);//puts the popup into the popup list
	   		document.body.appendChild(createPopup);//puts the popup on the screen
	   		setTimeout(function(){//a wait so that once it reaches 430 miliseconds, it removes the popup
	   			removePopup(createPopup);
        }
	   		,430);
	    };

	    var removePopup = function(whichPopup){//function for removing he popup with parameter of the popup
	    	whichPopup.remove();//removes it
	    	popups.splice(0,1);//removes it from the list
	    };

	    var breaker=false;//variable for breaking out of a for loop
	    var hitWhichLine = function(side){//a collison function to tell which line is hit when you press a key
	    	var notes=document.getElementsByClassName(side);
	    	for(var i=0;i<notes.length && !breaker;i++){
	    		var aNote=notes[i];//gets the first element in the notes list
	    		if(aNote.style.display==="none"){
	    			return;
	    		}//stops if the note is hidden
	    		var noteY=parseFloat(aNote.style.top);//the highest part of the element Y
	    		var noteY2=noteY+parseFloat(aNote.style.height);//the lowest part of the element Y
	    		for(var x=0;x<5 && !breaker;x++){//loops through all of the judgment lines depending on what the variable contains
	    			if(x===0){
	    				var whichLine = judgeLineGreat;
	    			}
	    			else if(x===1){
	    				var whichLine = judgeLineGoodE;
	    			}
	    			else if(x===2){
	    				var whichLine = judgeLineGoodL;
	    			}
	    			else if(x===3){
	    				var whichLine = judgeLineMehE;
	    			}
	    			else{
	    				var whichLine = judgeLineMehL;
	    			}
	    			if(noteY<=parseFloat(whichLine.style.top)&&noteY2>=(parseFloat(whichLine.style.top)-8)){//sees if it is hitting the line and if so, continue
	    				accuracyAmount[x]+=1;//depending on which line is hit, 1 is added to that accuracy
	    				accuracyPopup(whichLine.id,aNote.style.left);//popups how accurate you were
	    				comboCount++;//adds to combo
	    				breaker=true;//breaks out of while loop
	    				aNote.style.display="none";//hides note
	    			}
	    		}
	    	}
	    	if(breaker===true){//if the breaker is true
	    		breaker=false;//make it false
	    		return true;//return that you did hit something
	    	}
	    	else{
	    		breaker=false;//keep breaker false
	    		return false;//return you didn't hit anything
	    	}
	    };

	    function onKeyDown(event){//event function for when a key is pressed
	    	if(event.keyCode == 13){//if enter/return button
	    		if(play===true){//if you are playing then exit function
	    			return;
	    		}
	    		changeGameState("play");//otherwise start playing
	    		return;//exit function
	    	}
	    	if(play===false){//if you are not playing then return
	    		return;
	    	}
	    	//checks when you click a key if you do hit it by calling hit which line
	    	if(event.keyCode == 68){
	    		var succesful = hitWhichLine("d");
	    	}
	    	if(event.keyCode == 70){
	    		var succesful = hitWhichLine("f");
	    	}
	    	if(event.keyCode == 74){
	    		var succesful = hitWhichLine("j");
	    	}
	    	if(event.keyCode == 75){
	    		var succesful = hitWhichLine("k");
	    	}
	    	//
	    	if(succesful===false){//if you did not hit anything
	    		missCount++;//add to miss count
	    		if(comboCount>highestCombo){//if it is the new highest combo
	    			highestCombo=comboCount;//make it so/ keep it in highest combo
	    		}
	    		comboCount=0;//make the combo count 0
	    	}
	    	var clickKeySound=new Audio("./noises/clickKey.wav");//play the click sound
	    	clickKeySound.play();
	    }

	    var missCount=0;//counts misses

	    var missDisplay=document.createElement("div");//displays how many misses you have
	    missDisplay.style.position="absolute";
	    missDisplay.style.color="white";
	    missDisplay.style.height=height/8+"px";
	    missDisplay.style.fontSize=width/48+"px";
	    missDisplay.style.left=width/1.35+"px";
	    missDisplay.style.top=height/3+"px";
	    missDisplay.style.display="none";
	    document.body.appendChild(missDisplay);

	    var percentDisplay=document.createElement("div");//displays your accuracy in percent
	    percentDisplay.style.position="absolute";
	    percentDisplay.style.color="white";
	    percentDisplay.style.height=height/8+"px";
	    percentDisplay.style.fontSize=width/48+"px";
	    percentDisplay.style.left=width/1.35+"px";
	    percentDisplay.style.top=height/2.4+"px";
	    percentDisplay.style.display="none";
	    document.body.appendChild(percentDisplay);

	    var comboCount=0;//variables
	    var highestCombo=0;

	    var comboDisplay=document.createElement("div");//displays your combo
	    comboDisplay.style.position="absolute";
	    comboDisplay.style.color="gray";
	    comboDisplay.style.height=height/8+"px";
	    comboDisplay.style.fontSize=width/20+"px";
	    comboDisplay.style.left=width/2.5+"px";
	    comboDisplay.style.top=height/2.6+"px";
	    comboDisplay.style.display="none";
	    document.body.appendChild(comboDisplay);

	    var accuracyTypes=["Great","GoodE","GoodL","MehE","MehL"];//list of all accuracies
	    var accuracyAmount=[0,0,0,0,0];//amount for each accuracy

	    var makeGrid = function(){//this makes the grid of how accurate you are
			var scoreTable=document.getElementById("accuracyTable");
	      		if(scoreTable!==null){//if there is a table already then remove it
	      			document.body.removeChild(scoreTable);
	      		}

			var gridContainer = document.createElement("div");//make
			gridContainer.style.width=width/5+"px";
			gridContainer.style.border=width/24+"px";
			gridContainer.style.left=width/1.35+"px";
			gridContainer.style.top=height/2+"px";
			gridContainer.style.border="solid #990000";
			gridContainer.setAttribute("id","accuracyTable");//there is css for this id
			document.body.appendChild(gridContainer);
			for(var i=0;i<5;i++){
				var typeCell = document.createElement("div");//creates cells for the grid
				typeCell.setAttribute("class","gridElType");
				typeCell.innerHTML=accuracyTypes[i];//innerHTML is like the inner writing
				gridContainer.appendChild(typeCell);
				var amountCell = document.createElement("div");
				amountCell.setAttribute("class","gridElAmount");
				amountCell.innerHTML=accuracyAmount[i];
				gridContainer.appendChild(amountCell);

			}
				
		};

		var title = document.createElement("div");
		title.style.fontFamily="Lucida Handwriting";//font type
		title.style.position="absolute";
		title.style.color="orange";
		title.style.fontSize=width/12+"px";
		title.style.width=width/2+"px";
		title.style.top=height/20+"px";
		title.style.left=width/3.8+"px";
		title.innerHTML="Rhythm Click";
		title.style.display="none";
		document.body.appendChild(title);

		var meter = document.createElement("meter");//makes a meter
		meter.min=0;
		meter.max=6;
		meter.value=0;//current value
		meter.style.position="absolute";
		meter.style.width=width/2+"px";
		meter.style.height=height/30+"px";
		meter.style.top=height/1.3+"px";
		meter.style.left=width/4+"px";
		meter.style.display="none";
		document.body.appendChild(meter);

		var gameMode = "New Player";//makes variable game mode

		var difficultyDisplay = document.createElement("div");
		difficultyDisplay.style.position="absolute";
		difficultyDisplay.style.background="orange";
		difficultyDisplay.style.margin="auto";
		difficultyDisplay.style.border="5px solid";
		difficultyDisplay.style.padding="10px";
		difficultyDisplay.style.transform = "translate(-50%, -50%)";//centers the text
		difficultyDisplay.style.fontSize=height/15+"px";
		difficultyDisplay.style.top="50%";
		difficultyDisplay.style.left="50%";
		difficultyDisplay.style.color="purple";
		difficultyDisplay.style.borderRadius="30px";
		difficultyDisplay.style.display="none";
		difficultyDisplay.innerHTML="Game Mode: "+ gameMode;//adds whatever game mode comtains to the text
		document.body.appendChild(difficultyDisplay);

		var helpDisplay = document.createElement("div");
		helpDisplay.innerHTML = "to play this game, you use 4 keys(D,F,J,K), each corresponding to a certain column of notes. Once a note reaches the line, you have to press the key corrosponding to that notes column where the note is on the line. Move your mouse back and fourth to change the difficulty in the Home Screen then press enter/return to play";
		helpDisplay.style.position="absolute";
		helpDisplay.style.top="30%";
		helpDisplay.style.left="2%";
		helpDisplay.style.color="orange";
		helpDisplay.style.width=width/4+"px";
		helpDisplay.style.textAlign="center";
		helpDisplay.style.fontFamily="monospace";
		helpDisplay.style.fontSize=width/60+"px";
		document.body.appendChild(helpDisplay);

		var endScore = document.createElement("div");
		endScore.style.display="none";
		endScore.style.position="absolute";
		endScore.style.color="red";
		endScore.style.fontSize=width/12+"px";
		endScore.style.height=height/2+"px";
		endScore.style.top=height/20+"px";
		endScore.style.left=width/4+"px";
		endScore.style.fontFamily="cursive";
		endScore.innerHTML="You Scored:"+Math.floor(highestCombo*accuracyAmount[0]/3000);//score calculation into a element
		document.body.appendChild(endScore);

		var endButtonHome = document.createElement("button");
		endButtonHome.style.position="absolute";
		endButtonHome.style.left=width/1.4+"px";
		endButtonHome.style.top=height/1.2+"px";
		endButtonHome.style.height=height/8+"px";
		endButtonHome.style.width=width/4+"px";
		endButtonHome.style.borderRadius=width/24+"px";
		endButtonHome.style.background="linear-gradient(92.83deg, #ff7426 0, #f93a13 100%)";//makes a gradient background
		endButtonHome.innerHTML="To home";
		endButtonHome.style.display="none";
		endButtonHome.style.fontSize=width/48+"px";
		document.body.appendChild(endButtonHome);
		endButtonHome.onclick = function(evt){//function to detect if you clicked
			changeGameState("home");//brings you to home screen
		};
		function changeDifficultyHome (event){
			meter.value= Math.floor(event.pageX/210);//change the value of the meter/how much is full
			if(play===true){
				return;
			}
			//depending on the value, change the difficulty(start)
			if(meter.value===0){
				gameMode="New Player";
				noteSpeed=120;
				noteFreq=825;
			}
			else if(meter.value===1){
				gameMode="New Player";
				noteSpeed=120;
				noteFreq=825;
			}
			else if(meter.value===2){
				gameMode = "Easy";
				noteSpeed=96;
				noteFreq=600;
			}
			else if(meter.value===3){
				gameMode = "Medium";
				noteSpeed=72;
				noteFreq=450;
			}
			else if(meter.value===4){
				gameMode = "Hard" ;
				noteSpeed=48;
				noteFreq=300;
			}
			else if(meter.value==5){
				gameMode = "Expert";
				noteSpeed=36;
				noteFreq=225;
			}
			else{
				gameMode = "Insane";
				noteSpeed=24;
				noteFreq=150;
			}
			//(end)
			difficultyDisplay.innerHTML="Game Mode: "+gameMode;//puts the difficulty in and element
		}

		var play=false;

		function removeHomeElements(){//remove elements from home
			difficultyDisplay.style.display="none";
			title.style.display="none";
			meter.style.display="none";
			helpDisplay.style.display="none";
		}
		function removeGameElements(){//remove elements from game screen
			missDisplay.style.display="none";
			percentDisplay.style.display="none";
			comboDisplay.style.display="none";
			rhythmBox.style.display="none";
			judgeLineGreat.style.display="none";
			clearInterval(spawnNoteInterval);//clears the interval/a thing for 
			for(var i=0;i<notes.length;i++){
				var aNote = document.getElementById(notes[i].noteId);
				aNote.style.display="none";
			}
			var grid = document.getElementById("accuracyTable");
			grid.style.display="none";
		}
		var spawnNoteInterval=null;//makes variable

		var changeGameState = function(state){
			if(state==="home"){
				for(var i=0;i<accuracyAmount.length;i++){
					accuracyAmount[i]=0;
				}
				document.body.style.backgroundColor = "indigo";//background color to indigo
				//makes a bunch of home elements visible or making it hidden
				endScore.style.display="none";
				endButtonHome.style.display="none";
				difficultyDisplay.style.display="inline";
				title.style.display="inline";
				meter.style.display="inline";
				helpDisplay.style.display="inline";
			}
			if(state==="play"){	
				play=true;
				removeHomeElements();
	    		document.body.style.backgroundColor = "black";//background color to black
				makeGrid();
				spawnNoteInterval = setInterval( //creates an interval with frequency depending on the difficulty and calls a create note function
		          function() {
		          	createNote();
		          }
		          , noteFreq);
				missDisplay.style.display="inline";
				percentDisplay.style.display="inline";
				comboDisplay.style.display="inline";
				rhythmBox.style.display="inline";
				judgeLineGreat.style.display="inline";
				setTimeout(function(){//after 1.5 minutes go to the results page
					changeGameState("results");
				},
				90000);
			}
			if(state==="results"){
				removeGameElements();
				play=false;//stop playing
				if(comboCount>highestCombo){//checks combo if it is the highest combo
	    			highestCombo=comboCount;
	    		}
	    	var tickets = Math.floor(highestCombo*accuracyAmount[0]/3000);
	    	if(tickets<3){
	    		tickets=3;
	    	}
	    	if(tickets>8){
	    		tickets=8;
	    	}
	    	endScore.innerHTML="You Scored: "+tickets;//shows your score
				endScore.style.display="inline";
				endButtonHome.style.display="inline";
    		comboCount=0;
    		highestCombo=0;
    		missCount=0;
			}
		};
		changeGameState("home");//starts off with home screen

	    var requestId = null;
		var globalMove = function(){//a function that is called every 1/3 or so seconds so that it can update
			requestId = window.requestAnimationFrame(globalMove);//escentially makes this function repetitivly called around every 1/3 seconds
			now = Date.now();//durrent date
    		elapsed = now - then;//makes the time waited
    		if (elapsed > fpsInterval) {//checks if you waited long enough that it is 30 fps
    			then = now - (elapsed % fpsInterval);//then becomes the new now
    			for(var i=0;i<notes.length;i++){//for loop to loop through al the notes and calls a move function on them
    				notes[i].move();
    			}
    			var grids = document.getElementsByClassName("gridElAmount");//gets the grid
    			for(i=0;i<grids.length;i++){
    				grids[i].innerHTML=accuracyAmount[i];//if the grids number cell is out of date, this updates it
    			}
    			missDisplay.innerHTML="Misses: "+missCount;
    			comboDisplay.innerHTML="Combo "+comboCount;
    			percentDisplay.innerHTML="Accuracy: "+Math.floor(((accuracyAmount[0]*4)+((accuracyAmount[1]+accuracyAmount[2])*2.5)+((accuracyAmount[3]+accuracyAmount[4])*2))/(idCount*4)*1000)/10+"%";//weird math to calculate the accuracy you are playing at
    			DisposeHiddenNotes(notes);//checks if any notes are hidden, if so it disposes of them with parameter of the notes list
			}
		};
		var fpsInterval, startTime, now, then, elapsed;
		function startAnimating(fps) {//makes a set fps for the game
		    fpsInterval = 1000 / fps; //makes it so you get the correct interval for the fps
		    then = Date.now();//date.now gets the current date
		    startTime = then;
		    globalMove();
		}
		startAnimating(30);
		document.addEventListener('keydown', onKeyDown);//when a key is pressed it calls on key down function
		document.addEventListener("mousemove", changeDifficultyHome);//when your mouse moves it checks if it needs to change the difficulty