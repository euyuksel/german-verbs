// 100 common everyday German verbs (no fixed preposition)
const data2 = [

// ── Existence & States ─────────────────────────────────────────────────────
{verb:"sein",prep:"",gramCase:"NONE",meaning:"to be",tags:["core","everyday"],sentences:[
  {de:"Ich bin müde.",en:"I am tired."},
  {de:"Das Essen ist lecker.",en:"The food is delicious."}
]},
{verb:"haben",prep:"",gramCase:"NONE",meaning:"to have",tags:["core","everyday"],sentences:[
  {de:"Er hat ein neues Auto.",en:"He has a new car."},
  {de:"Ich habe Hunger.",en:"I am hungry."}
]},
{verb:"werden",prep:"",gramCase:"NONE",meaning:"to become / to get",tags:["core","change"],sentences:[
  {de:"Sie wird Ärztin.",en:"She is becoming a doctor."},
  {de:"Es wird kälter.",en:"It is getting colder."}
]},
{verb:"bleiben",prep:"",gramCase:"NONE",meaning:"to stay / to remain",tags:["everyday"],sentences:[
  {de:"Ich bleibe heute zu Hause.",en:"I am staying home today."},
  {de:"Bitte bleib ruhig.",en:"Please stay calm."}
]},
{verb:"leben",prep:"",gramCase:"NONE",meaning:"to live",tags:["everyday","lifestyle"],sentences:[
  {de:"Sie lebt in München.",en:"She lives in Munich."},
  {de:"Er lebt sehr gesund.",en:"He lives very healthily."}
]},
{verb:"wohnen",prep:"",gramCase:"NONE",meaning:"to reside / to live (at an address)",tags:["everyday","home"],sentences:[
  {de:"Wir wohnen in einer kleinen Wohnung.",en:"We live in a small apartment."},
  {de:"Wo wohnst du?",en:"Where do you live?"}
]},
{verb:"existieren",prep:"",gramCase:"NONE",meaning:"to exist",tags:["abstract"],sentences:[
  {de:"Dieses Problem existiert wirklich.",en:"This problem really exists."},
  {de:"Dinosaurier existieren nicht mehr.",en:"Dinosaurs no longer exist."}
]},

// ── Motion & Travel ────────────────────────────────────────────────────────
{verb:"gehen",prep:"",gramCase:"NONE",meaning:"to go / to walk",tags:["motion","everyday"],sentences:[
  {de:"Ich gehe jeden Morgen spazieren.",en:"I go for a walk every morning."},
  {de:"Gehen wir ins Kino!",en:"Let us go to the cinema!"}
]},
{verb:"kommen",prep:"",gramCase:"NONE",meaning:"to come",tags:["motion","everyday"],sentences:[
  {de:"Er kommt um 8 Uhr.",en:"He comes at 8 o'clock."},
  {de:"Woher kommst du?",en:"Where do you come from?"}
]},
{verb:"laufen",prep:"",gramCase:"NONE",meaning:"to walk / to run",tags:["motion","sport"],sentences:[
  {de:"Die Kinder laufen auf der Straße.",en:"The children are running on the street."},
  {de:"Ich laufe jeden Abend 5 km.",en:"I run 5 km every evening."}
]},
{verb:"rennen",prep:"",gramCase:"NONE",meaning:"to run (fast) / to sprint",tags:["motion","sport"],sentences:[
  {de:"Er rennt zum Bus.",en:"He runs to the bus."},
  {de:"Sie rennt so schnell sie kann.",en:"She runs as fast as she can."}
]},
{verb:"fahren",prep:"",gramCase:"NONE",meaning:"to drive / to travel by vehicle",tags:["motion","transport"],sentences:[
  {de:"Wir fahren mit dem Auto.",en:"We are travelling by car."},
  {de:"Fährst du morgen nach Berlin?",en:"Are you going to Berlin tomorrow?"}
]},
{verb:"fliegen",prep:"",gramCase:"NONE",meaning:"to fly",tags:["motion","travel"],sentences:[
  {de:"Er fliegt morgen nach London.",en:"He flies to London tomorrow."},
  {de:"Der Vogel fliegt hoch.",en:"The bird flies high."}
]},
{verb:"reisen",prep:"",gramCase:"NONE",meaning:"to travel",tags:["travel","lifestyle"],sentences:[
  {de:"Sie reist gerne ins Ausland.",en:"She likes to travel abroad."},
  {de:"Im Urlaub reisen wir nach Spanien.",en:"On holiday we are travelling to Spain."}
]},
{verb:"ankommen",prep:"",gramCase:"NONE",meaning:"to arrive",tags:["travel","time"],sentences:[
  {de:"Der Zug kommt um 15 Uhr an.",en:"The train arrives at 3 p.m."},
  {de:"Wann kommst du an?",en:"When do you arrive?"}
]},
{verb:"abfahren",prep:"",gramCase:"NONE",meaning:"to depart / to leave",tags:["travel","transport"],sentences:[
  {de:"Der Bus fährt um 9 Uhr ab.",en:"The bus departs at 9 o'clock."},
  {de:"Wir fahren morgen früh ab.",en:"We are leaving early tomorrow."}
]},
{verb:"springen",prep:"",gramCase:"NONE",meaning:"to jump",tags:["motion","sport"],sentences:[
  {de:"Das Kind springt über die Pfütze.",en:"The child jumps over the puddle."},
  {de:"Er springt vom Sprungbrett ins Wasser.",en:"He jumps from the diving board into the water."}
]},
{verb:"schwimmen",prep:"",gramCase:"NONE",meaning:"to swim",tags:["sport","motion"],sentences:[
  {de:"Sie schwimmt jeden Morgen im See.",en:"She swims in the lake every morning."},
  {de:"Kannst du schwimmen?",en:"Can you swim?"}
]},
{verb:"klettern",prep:"",gramCase:"NONE",meaning:"to climb",tags:["sport","motion"],sentences:[
  {de:"Die Kinder klettern auf den Baum.",en:"The children are climbing the tree."},
  {de:"Er klettert gerne in den Alpen.",en:"He likes to climb in the Alps."}
]},

// ── Communication ──────────────────────────────────────────────────────────
{verb:"sagen",prep:"",gramCase:"NONE",meaning:"to say / to tell",tags:["communication","everyday"],sentences:[
  {de:"Was hast du gesagt?",en:"What did you say?"},
  {de:"Sag mir die Wahrheit.",en:"Tell me the truth."}
]},
{verb:"sprechen",prep:"",gramCase:"NONE",meaning:"to speak / to talk",tags:["communication","everyday"],sentences:[
  {de:"Sie spricht drei Sprachen.",en:"She speaks three languages."},
  {de:"Können wir kurz sprechen?",en:"Can we talk briefly?"}
]},
{verb:"fragen",prep:"",gramCase:"NONE",meaning:"to ask",tags:["communication","everyday"],sentences:[
  {de:"Er fragt die Lehrerin.",en:"He asks the teacher."},
  {de:"Darf ich eine Frage stellen?",en:"May I ask a question?"}
]},
{verb:"antworten",prep:"",gramCase:"NONE",meaning:"to answer / to reply",tags:["communication","everyday"],sentences:[
  {de:"Sie antwortet sofort.",en:"She answers immediately."},
  {de:"Er hat nicht geantwortet.",en:"He did not reply."}
]},
{verb:"erklären",prep:"",gramCase:"NONE",meaning:"to explain",tags:["communication","education"],sentences:[
  {de:"Die Lehrerin erklärt die Grammatik.",en:"The teacher explains the grammar."},
  {de:"Kannst du mir das erklären?",en:"Can you explain that to me?"}
]},
{verb:"schreiben",prep:"",gramCase:"NONE",meaning:"to write",tags:["communication","everyday"],sentences:[
  {de:"Er schreibt eine E-Mail.",en:"He writes an email."},
  {de:"Ich schreibe in mein Tagebuch.",en:"I write in my diary."}
]},
{verb:"lesen",prep:"",gramCase:"NONE",meaning:"to read",tags:["education","everyday"],sentences:[
  {de:"Sie liest jeden Abend ein Buch.",en:"She reads a book every evening."},
  {de:"Hast du die Zeitung gelesen?",en:"Have you read the newspaper?"}
]},
{verb:"hören",prep:"",gramCase:"NONE",meaning:"to hear / to listen",tags:["senses","everyday"],sentences:[
  {de:"Ich höre gerne Musik.",en:"I like listening to music."},
  {de:"Kannst du das hören?",en:"Can you hear that?"}
]},
{verb:"rufen",prep:"",gramCase:"NONE",meaning:"to call / to shout",tags:["communication"],sentences:[
  {de:"Sie ruft seinen Namen.",en:"She calls his name."},
  {de:"Er ruft die Polizei.",en:"He calls the police."}
]},
{verb:"schreien",prep:"",gramCase:"NONE",meaning:"to scream / to shout",tags:["communication","emotions"],sentences:[
  {de:"Das Baby schreit laut.",en:"The baby screams loudly."},
  {de:"Bitte schrei nicht so!",en:"Please do not shout like that!"}
]},
{verb:"flüstern",prep:"",gramCase:"NONE",meaning:"to whisper",tags:["communication"],sentences:[
  {de:"Sie flüstert ihm etwas ins Ohr.",en:"She whispers something in his ear."},
  {de:"Bitte nicht flüstern!",en:"Please do not whisper!"}
]},
{verb:"danken",prep:"",gramCase:"NONE",meaning:"to thank",tags:["social","everyday"],sentences:[
  {de:"Ich danke dir für alles.",en:"I thank you for everything."},
  {de:"Er dankte ihr herzlich.",en:"He thanked her warmly."}
]},
{verb:"einladen",prep:"",gramCase:"NONE",meaning:"to invite",tags:["social","everyday"],sentences:[
  {de:"Wir laden alle Freunde ein.",en:"We are inviting all our friends."},
  {de:"Sie hat mich zum Essen eingeladen.",en:"She invited me for dinner."}
]},
{verb:"vorstellen",prep:"",gramCase:"NONE",meaning:"to introduce / to imagine",tags:["social","cognitive"],sentences:[
  {de:"Ich stelle meinen Freund vor.",en:"I introduce my friend."},
  {de:"Kannst du dir das vorstellen?",en:"Can you imagine that?"}
]},
{verb:"lachen",prep:"",gramCase:"NONE",meaning:"to laugh",tags:["emotions","everyday"],sentences:[
  {de:"Sie lacht herzlich.",en:"She laughs heartily."},
  {de:"Wir haben viel gelacht.",en:"We laughed a lot."}
]},
{verb:"lächeln",prep:"",gramCase:"NONE",meaning:"to smile",tags:["emotions","social"],sentences:[
  {de:"Er lächelt freundlich.",en:"He smiles kindly."},
  {de:"Bitte lächeln für das Foto!",en:"Please smile for the photo!"}
]},
{verb:"weinen",prep:"",gramCase:"NONE",meaning:"to cry",tags:["emotions"],sentences:[
  {de:"Das Kind weint.",en:"The child is crying."},
  {de:"Sie weinte vor Freude.",en:"She cried with joy."}
]},

// ── Thinking & Knowing ─────────────────────────────────────────────────────
{verb:"denken",prep:"",gramCase:"NONE",meaning:"to think",tags:["cognitive","everyday"],sentences:[
  {de:"Was denkst du darüber?",en:"What do you think about that?"},
  {de:"Ich denke, das ist eine gute Idee.",en:"I think that is a good idea."}
]},
{verb:"wissen",prep:"",gramCase:"NONE",meaning:"to know (a fact)",tags:["cognitive","everyday"],sentences:[
  {de:"Ich weiß die Antwort nicht.",en:"I do not know the answer."},
  {de:"Weißt du, wo er wohnt?",en:"Do you know where he lives?"}
]},
{verb:"kennen",prep:"",gramCase:"NONE",meaning:"to know (a person or place)",tags:["cognitive","social"],sentences:[
  {de:"Kennst du diesen Mann?",en:"Do you know this man?"},
  {de:"Ich kenne Berlin sehr gut.",en:"I know Berlin very well."}
]},
{verb:"verstehen",prep:"",gramCase:"NONE",meaning:"to understand",tags:["cognitive","everyday"],sentences:[
  {de:"Ich verstehe dich nicht.",en:"I do not understand you."},
  {de:"Er versteht die Aufgabe.",en:"He understands the task."}
]},
{verb:"vergessen",prep:"",gramCase:"NONE",meaning:"to forget",tags:["memory","everyday"],sentences:[
  {de:"Ich habe meinen Schlüssel vergessen.",en:"I have forgotten my key."},
  {de:"Vergiss mich nicht!",en:"Do not forget me!"}
]},
{verb:"lernen",prep:"",gramCase:"NONE",meaning:"to learn / to study",tags:["education","everyday"],sentences:[
  {de:"Sie lernt jeden Tag neue Wörter.",en:"She learns new words every day."},
  {de:"Ich lerne für die Prüfung.",en:"I am studying for the exam."}
]},
{verb:"entscheiden",prep:"",gramCase:"NONE",meaning:"to decide",tags:["cognitive","everyday"],sentences:[
  {de:"Du musst dich jetzt entscheiden.",en:"You have to decide now."},
  {de:"Wer entscheidet hier?",en:"Who decides here?"}
]},
{verb:"planen",prep:"",gramCase:"NONE",meaning:"to plan",tags:["cognitive","everyday"],sentences:[
  {de:"Wir planen einen Ausflug.",en:"We are planning an excursion."},
  {de:"Planst du eine Reise?",en:"Are you planning a trip?"}
]},
{verb:"versuchen",prep:"",gramCase:"NONE",meaning:"to try / to attempt",tags:["action","everyday"],sentences:[
  {de:"Ich versuche, früher zu schlafen.",en:"I am trying to sleep earlier."},
  {de:"Versuch es nochmal!",en:"Try again!"}
]},
{verb:"hoffen",prep:"",gramCase:"NONE",meaning:"to hope",tags:["emotions","everyday"],sentences:[
  {de:"Wir hoffen, dass alles gut wird.",en:"We hope that everything will be fine."},
  {de:"Ich hoffe, du kommst bald.",en:"I hope you come soon."}
]},

// ── Daily Actions ──────────────────────────────────────────────────────────
{verb:"machen",prep:"",gramCase:"NONE",meaning:"to do / to make",tags:["action","everyday"],sentences:[
  {de:"Was machst du heute?",en:"What are you doing today?"},
  {de:"Ich mache Hausaufgaben.",en:"I am doing homework."}
]},
{verb:"arbeiten",prep:"",gramCase:"NONE",meaning:"to work",tags:["work","everyday"],sentences:[
  {de:"Er arbeitet in einer Bank.",en:"He works in a bank."},
  {de:"Ich arbeite von zu Hause.",en:"I work from home."}
]},
{verb:"schlafen",prep:"",gramCase:"NONE",meaning:"to sleep",tags:["everyday","health"],sentences:[
  {de:"Sie schläft acht Stunden.",en:"She sleeps eight hours."},
  {de:"Hast du gut geschlafen?",en:"Did you sleep well?"}
]},
{verb:"aufstehen",prep:"",gramCase:"NONE",meaning:"to get up / to stand up",tags:["everyday","routine"],sentences:[
  {de:"Ich stehe jeden Tag um 7 Uhr auf.",en:"I get up at 7 o'clock every day."},
  {de:"Steh bitte auf!",en:"Please get up!"}
]},
{verb:"essen",prep:"",gramCase:"NONE",meaning:"to eat",tags:["everyday","food"],sentences:[
  {de:"Wir essen zusammen zu Abend.",en:"We eat dinner together."},
  {de:"Er isst kein Fleisch.",en:"He does not eat meat."}
]},
{verb:"trinken",prep:"",gramCase:"NONE",meaning:"to drink",tags:["everyday","food"],sentences:[
  {de:"Sie trinkt morgens Kaffee.",en:"She drinks coffee in the morning."},
  {de:"Trink mehr Wasser!",en:"Drink more water!"}
]},
{verb:"kochen",prep:"",gramCase:"NONE",meaning:"to cook",tags:["everyday","food"],sentences:[
  {de:"Er kocht jeden Abend.",en:"He cooks every evening."},
  {de:"Wer kocht heute?",en:"Who is cooking today?"}
]},
{verb:"backen",prep:"",gramCase:"NONE",meaning:"to bake",tags:["food","hobby"],sentences:[
  {de:"Oma backt einen Kuchen.",en:"Grandma is baking a cake."},
  {de:"Ich backe gerne Brot.",en:"I like baking bread."}
]},
{verb:"waschen",prep:"",gramCase:"NONE",meaning:"to wash",tags:["everyday","hygiene"],sentences:[
  {de:"Er wäscht das Auto.",en:"He is washing the car."},
  {de:"Vergiss nicht, dir die Hände zu waschen.",en:"Do not forget to wash your hands."}
]},
{verb:"putzen",prep:"",gramCase:"NONE",meaning:"to clean / to brush",tags:["hygiene","everyday"],sentences:[
  {de:"Ich putze mir zweimal täglich die Zähne.",en:"I brush my teeth twice a day."},
  {de:"Sie putzt die Wohnung.",en:"She is cleaning the apartment."}
]},
{verb:"aufräumen",prep:"",gramCase:"NONE",meaning:"to tidy up",tags:["home","everyday"],sentences:[
  {de:"Räum bitte dein Zimmer auf.",en:"Please tidy up your room."},
  {de:"Ich räume nach dem Essen auf.",en:"I tidy up after the meal."}
]},
{verb:"kaufen",prep:"",gramCase:"NONE",meaning:"to buy",tags:["shopping","everyday"],sentences:[
  {de:"Sie kauft frisches Obst.",en:"She is buying fresh fruit."},
  {de:"Wo kann ich das kaufen?",en:"Where can I buy that?"}
]},
{verb:"verkaufen",prep:"",gramCase:"NONE",meaning:"to sell",tags:["shopping","work"],sentences:[
  {de:"Er verkauft sein altes Fahrrad.",en:"He is selling his old bicycle."},
  {de:"Sie verkauft Handmade-Schmuck.",en:"She sells handmade jewellery."}
]},
{verb:"bezahlen",prep:"",gramCase:"NONE",meaning:"to pay",tags:["shopping","finance"],sentences:[
  {de:"Ich bezahle mit Karte.",en:"I am paying by card."},
  {de:"Kann ich bitte bezahlen?",en:"May I pay, please?"}
]},
{verb:"bestellen",prep:"",gramCase:"NONE",meaning:"to order",tags:["shopping","food"],sentences:[
  {de:"Er bestellt eine Pizza.",en:"He orders a pizza."},
  {de:"Wir bestellen online.",en:"We are ordering online."}
]},
{verb:"reservieren",prep:"",gramCase:"NONE",meaning:"to reserve / to book",tags:["travel","everyday"],sentences:[
  {de:"Ich möchte einen Tisch reservieren.",en:"I would like to reserve a table."},
  {de:"Hast du das Zimmer reserviert?",en:"Have you reserved the room?"}
]},

// ── Giving, Taking & Carrying ──────────────────────────────────────────────
{verb:"geben",prep:"",gramCase:"NONE",meaning:"to give",tags:["action","everyday"],sentences:[
  {de:"Gib mir bitte das Salz.",en:"Please give me the salt."},
  {de:"Sie gibt ihm ein Geschenk.",en:"She gives him a gift."}
]},
{verb:"nehmen",prep:"",gramCase:"NONE",meaning:"to take",tags:["action","everyday"],sentences:[
  {de:"Nimm dir etwas zu essen.",en:"Take something to eat."},
  {de:"Er nimmt das Buch vom Regal.",en:"He takes the book from the shelf."}
]},
{verb:"bringen",prep:"",gramCase:"NONE",meaning:"to bring",tags:["action","everyday"],sentences:[
  {de:"Kannst du mir Wasser bringen?",en:"Can you bring me some water?"},
  {de:"Er bringt die Kinder zur Schule.",en:"He brings the children to school."}
]},
{verb:"holen",prep:"",gramCase:"NONE",meaning:"to fetch / to get",tags:["action","everyday"],sentences:[
  {de:"Ich hole die Zeitung.",en:"I am fetching the newspaper."},
  {de:"Hol bitte Milch vom Supermarkt.",en:"Please get some milk from the supermarket."}
]},
{verb:"tragen",prep:"",gramCase:"NONE",meaning:"to carry / to wear",tags:["action","everyday"],sentences:[
  {de:"Er trägt eine schwere Tasche.",en:"He is carrying a heavy bag."},
  {de:"Sie trägt heute ein rotes Kleid.",en:"She is wearing a red dress today."}
]},
{verb:"werfen",prep:"",gramCase:"NONE",meaning:"to throw",tags:["action","sport"],sentences:[
  {de:"Er wirft den Ball.",en:"He throws the ball."},
  {de:"Wirf den Müll in den Eimer.",en:"Throw the rubbish in the bin."}
]},
{verb:"fangen",prep:"",gramCase:"NONE",meaning:"to catch",tags:["action","sport"],sentences:[
  {de:"Das Kind fängt den Ball.",en:"The child catches the ball."},
  {de:"Die Polizei fängt den Dieb.",en:"The police catch the thief."}
]},

// ── Seeing & Perceiving ────────────────────────────────────────────────────
{verb:"sehen",prep:"",gramCase:"NONE",meaning:"to see",tags:["senses","everyday"],sentences:[
  {de:"Ich sehe ein Vogelnest.",en:"I see a bird's nest."},
  {de:"Siehst du das auch?",en:"Do you see that too?"}
]},
{verb:"schauen",prep:"",gramCase:"NONE",meaning:"to look / to watch",tags:["senses","everyday"],sentences:[
  {de:"Schau mal, wie schön!",en:"Look, how beautiful!"},
  {de:"Wir schauen fern.",en:"We are watching television."}
]},
{verb:"zeigen",prep:"",gramCase:"NONE",meaning:"to show / to point",tags:["communication","everyday"],sentences:[
  {de:"Kannst du mir den Weg zeigen?",en:"Can you show me the way?"},
  {de:"Das Thermometer zeigt 30 Grad.",en:"The thermometer shows 30 degrees."}
]},
{verb:"fotografieren",prep:"",gramCase:"NONE",meaning:"to photograph / to take pictures",tags:["hobby","travel"],sentences:[
  {de:"Er fotografiert die Landschaft.",en:"He is photographing the landscape."},
  {de:"Darf ich Sie fotografieren?",en:"May I photograph you?"}
]},

// ── Position & Posture ─────────────────────────────────────────────────────
{verb:"stehen",prep:"",gramCase:"NONE",meaning:"to stand",tags:["position","everyday"],sentences:[
  {de:"Er steht an der Bushaltestelle.",en:"He is standing at the bus stop."},
  {de:"Das Buch steht im Regal.",en:"The book is standing in the shelf."}
]},
{verb:"sitzen",prep:"",gramCase:"NONE",meaning:"to sit",tags:["position","everyday"],sentences:[
  {de:"Sie sitzt am Schreibtisch.",en:"She is sitting at the desk."},
  {de:"Sitz bitte ruhig!",en:"Please sit still!"}
]},
{verb:"liegen",prep:"",gramCase:"NONE",meaning:"to lie / to be located",tags:["position","everyday"],sentences:[
  {de:"Das Buch liegt auf dem Tisch.",en:"The book is lying on the table."},
  {de:"München liegt in Bayern.",en:"Munich is located in Bavaria."}
]},

// ── Building & Creating ────────────────────────────────────────────────────
{verb:"bauen",prep:"",gramCase:"NONE",meaning:"to build / to construct",tags:["work","hobby"],sentences:[
  {de:"Sie bauen ein neues Haus.",en:"They are building a new house."},
  {de:"Er baut ein Modellflugzeug.",en:"He is building a model aeroplane."}
]},
{verb:"reparieren",prep:"",gramCase:"NONE",meaning:"to repair / to fix",tags:["work","everyday"],sentences:[
  {de:"Er repariert das kaputte Fahrrad.",en:"He is repairing the broken bicycle."},
  {de:"Kannst du das reparieren?",en:"Can you repair that?"}
]},
{verb:"schneiden",prep:"",gramCase:"NONE",meaning:"to cut",tags:["action","everyday"],sentences:[
  {de:"Sie schneidet das Brot.",en:"She is cutting the bread."},
  {de:"Er schneidet sich die Haare.",en:"He is cutting his hair."}
]},
{verb:"öffnen",prep:"",gramCase:"NONE",meaning:"to open",tags:["action","everyday"],sentences:[
  {de:"Er öffnet die Tür.",en:"He opens the door."},
  {de:"Kannst du das Fenster öffnen?",en:"Can you open the window?"}
]},
{verb:"schließen",prep:"",gramCase:"NONE",meaning:"to close / to shut",tags:["action","everyday"],sentences:[
  {de:"Bitte schließ die Tür.",en:"Please close the door."},
  {de:"Das Geschäft schließt um 20 Uhr.",en:"The shop closes at 8 p.m."}
]},

// ── Social & Relationships ─────────────────────────────────────────────────
{verb:"treffen",prep:"",gramCase:"NONE",meaning:"to meet / to run into",tags:["social","everyday"],sentences:[
  {de:"Ich treffe alte Freunde.",en:"I am meeting old friends."},
  {de:"Wir treffen uns um 18 Uhr.",en:"We are meeting at 6 p.m."}
]},
{verb:"besuchen",prep:"",gramCase:"NONE",meaning:"to visit",tags:["social","everyday"],sentences:[
  {de:"Er besucht seine Großeltern.",en:"He visits his grandparents."},
  {de:"Wir besuchen morgen das Museum.",en:"We are visiting the museum tomorrow."}
]},
{verb:"feiern",prep:"",gramCase:"NONE",meaning:"to celebrate / to party",tags:["social","everyday"],sentences:[
  {de:"Wir feiern ihren Geburtstag.",en:"We are celebrating her birthday."},
  {de:"Nach dem Spiel feiern die Fans.",en:"After the match the fans are celebrating."}
]},
{verb:"tanzen",prep:"",gramCase:"NONE",meaning:"to dance",tags:["hobby","social"],sentences:[
  {de:"Sie tanzt Salsa.",en:"She dances salsa."},
  {de:"Wir tanzen auf der Hochzeit.",en:"We are dancing at the wedding."}
]},
{verb:"singen",prep:"",gramCase:"NONE",meaning:"to sing",tags:["hobby","art"],sentences:[
  {de:"Er singt unter der Dusche.",en:"He sings in the shower."},
  {de:"Die Kinder singen ein Lied.",en:"The children are singing a song."}
]},
{verb:"spielen",prep:"",gramCase:"NONE",meaning:"to play",tags:["hobby","everyday"],sentences:[
  {de:"Die Kinder spielen draußen.",en:"The children are playing outside."},
  {de:"Er spielt Gitarre.",en:"He plays the guitar."}
]},
{verb:"helfen",prep:"",gramCase:"NONE",meaning:"to help",tags:["social","everyday"],sentences:[
  {de:"Kann ich dir helfen?",en:"Can I help you?"},
  {de:"Sie hilft immer, wenn man sie braucht.",en:"She always helps when you need her."}
]},

// ── Starting & Finishing ────────────────────────────────────────────────────
{verb:"beginnen",prep:"",gramCase:"NONE",meaning:"to begin / to start",tags:["action","everyday"],sentences:[
  {de:"Der Film beginnt um 20 Uhr.",en:"The film begins at 8 p.m."},
  {de:"Wann beginnt der Unterricht?",en:"When does the lesson begin?"}
]},
{verb:"starten",prep:"",gramCase:"NONE",meaning:"to start / to launch",tags:["action","technology"],sentences:[
  {de:"Das Auto startet nicht.",en:"The car will not start."},
  {de:"Wir starten das Projekt nächste Woche.",en:"We are launching the project next week."}
]},
{verb:"beenden",prep:"",gramCase:"NONE",meaning:"to finish / to end",tags:["action","everyday"],sentences:[
  {de:"Sie beendet die Arbeit pünktlich.",en:"She finishes the work on time."},
  {de:"Ich beende das Gespräch.",en:"I am ending the conversation."}
]},
{verb:"weitermachen",prep:"",gramCase:"NONE",meaning:"to continue / to carry on",tags:["action","everyday"],sentences:[
  {de:"Machen wir weiter!",en:"Let us carry on!"},
  {de:"Er macht trotz der Schwierigkeiten weiter.",en:"He continues despite the difficulties."}
]},
{verb:"wechseln",prep:"",gramCase:"NONE",meaning:"to change / to switch",tags:["action","everyday"],sentences:[
  {de:"Sie wechselt den Job.",en:"She is changing jobs."},
  {de:"Ich wechsle das Thema.",en:"I am changing the subject."}
]},
{verb:"ändern",prep:"",gramCase:"NONE",meaning:"to change / to alter",tags:["action","everyday"],sentences:[
  {de:"Er ändert seinen Plan.",en:"He changes his plan."},
  {de:"Das ändert alles.",en:"That changes everything."}
]},
{verb:"verbessern",prep:"",gramCase:"NONE",meaning:"to improve",tags:["action","education"],sentences:[
  {de:"Sie verbessert ihr Deutsch.",en:"She is improving her German."},
  {de:"Wir müssen den Prozess verbessern.",en:"We need to improve the process."}
]},

// ── Finding & Losing ───────────────────────────────────────────────────────
{verb:"finden",prep:"",gramCase:"NONE",meaning:"to find",tags:["action","everyday"],sentences:[
  {de:"Hast du deinen Schlüssel gefunden?",en:"Have you found your key?"},
  {de:"Ich finde diesen Film gut.",en:"I find this film good."}
]},
{verb:"verlieren",prep:"",gramCase:"NONE",meaning:"to lose",tags:["action","everyday"],sentences:[
  {de:"Er hat seine Brieftasche verloren.",en:"He has lost his wallet."},
  {de:"Wir dürfen das Spiel nicht verlieren.",en:"We must not lose the match."}
]},
{verb:"gewinnen",prep:"",gramCase:"NONE",meaning:"to win",tags:["sport","everyday"],sentences:[
  {de:"Das Team gewinnt das Spiel.",en:"The team wins the match."},
  {de:"Ich habe im Lotto gewonnen.",en:"I won the lottery."}
]},

// ── Emotions & Wellbeing ───────────────────────────────────────────────────
{verb:"lieben",prep:"",gramCase:"NONE",meaning:"to love",tags:["emotions","everyday"],sentences:[
  {de:"Ich liebe dich.",en:"I love you."},
  {de:"Sie liebt ihren Beruf.",en:"She loves her job."}
]},
{verb:"mögen",prep:"",gramCase:"NONE",meaning:"to like",tags:["emotions","everyday"],sentences:[
  {de:"Ich mag Schokolade.",en:"I like chocolate."},
  {de:"Magst du Filme?",en:"Do you like films?"}
]},
{verb:"wünschen",prep:"",gramCase:"NONE",meaning:"to wish",tags:["emotions","social"],sentences:[
  {de:"Ich wünsche dir alles Gute.",en:"I wish you all the best."},
  {de:"Was wünschst du dir?",en:"What do you wish for?"}
]},
{verb:"brauchen",prep:"",gramCase:"NONE",meaning:"to need",tags:["everyday","action"],sentences:[
  {de:"Ich brauche deine Hilfe.",en:"I need your help."},
  {de:"Was brauchst du?",en:"What do you need?"}
]},
{verb:"lassen",prep:"",gramCase:"NONE",meaning:"to let / to leave / to have done",tags:["everyday","action"],sentences:[
  {de:"Lass mich in Ruhe!",en:"Leave me alone!"},
  {de:"Er lässt die Kinder spielen.",en:"He lets the children play."}
]},

// ── Appearance & Change ────────────────────────────────────────────────────
{verb:"aussehen",prep:"",gramCase:"NONE",meaning:"to look / to appear",tags:["appearance","everyday"],sentences:[
  {de:"Du siehst heute toll aus.",en:"You look great today."},
  {de:"Das sieht kompliziert aus.",en:"That looks complicated."}
]},
{verb:"heißen",prep:"",gramCase:"NONE",meaning:"to be called / to mean",tags:["identity","everyday"],sentences:[
  {de:"Wie heißt du?",en:"What is your name?"},
  {de:"Was heißt das auf Deutsch?",en:"What does that mean in German?"}
]},
{verb:"bedeuten",prep:"",gramCase:"NONE",meaning:"to mean / to signify",tags:["language","everyday"],sentences:[
  {de:"Was bedeutet dieses Wort?",en:"What does this word mean?"},
  {de:"Das bedeutet viel für mich.",en:"That means a lot to me."}
]},
{verb:"scheinen",prep:"",gramCase:"NONE",meaning:"to seem / to shine",tags:["appearance","nature"],sentences:[
  {de:"Die Sonne scheint heute.",en:"The sun is shining today."},
  {de:"Er scheint müde zu sein.",en:"He seems to be tired."}
]},
];
