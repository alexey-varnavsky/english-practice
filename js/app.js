const $=s=>document.querySelector(s);
const saved=JSON.parse(localStorage.getItem('ep-progress')||'{"done":[],"verbsDone":[],"mistakes":0}');
function persist(){localStorage.setItem('ep-progress',JSON.stringify(saved));}
const lessons=[
// Present Simple: affirmative
["Я преподаю гитару онлайн.","I teach guitar online.","present","affirmative"],
["Я обычно начинаю урок с разминки.","I usually start the lesson with a warm-up.","present","affirmative"],
["Мои ученики практикуются дома.","My students practice at home.","present","affirmative","My students practice at home."],
["Я отправляю домашнее задание после урока.","I send homework after the lesson.","present","affirmative"],
["Она играет эту песню очень хорошо.","She plays this song very well.","present","affirmative"],
["Мы изучаем новые аккорды на уроках.","We learn new chords in lessons.","present","affirmative"],
["Я объясняю упражнения простыми словами.","I explain exercises in simple words.","present","affirmative"],
["Мой ученик часто задаёт вопросы.","My student often asks questions.","present","affirmative"],
["Я работаю со взрослыми начинающими.","I work with adult beginners.","present","affirmative"],
["Он хочет научиться играть пальцами.","He wants to learn fingerstyle.","present","affirmative"],
["Я обычно даю ученикам короткие упражнения.","I usually give students short exercises.","present","affirmative"],
["Мои уроки проходят онлайн.","My lessons are online.","present","affirmative","My lessons take place online.","My classes are online.","I teach my lessons online."],
// Present negative
["Я не преподаю фортепиано.","I don't teach piano.","present","negative"],
["Мои ученики не всегда занимаются каждый день.","My students don't always practice every day.","present","negative","My students don't always practice every day."],
["Он не знает этот аккорд.","He doesn't know this chord.","present","negative"],
["Я не тороплю своих учеников.","I don't rush my students.","present","negative"],
["Она не играет эту песню быстро.","She doesn't play this song fast.","present","negative"],
["Мы не используем ноты на каждом уроке.","We don't use sheet music in every lesson.","present","negative"],
["Я не отправляю домашнее задание каждый день.","I don't send homework every day.","present","negative"],
["Мой ученик не понимает это упражнение.","My student doesn't understand this exercise.","present","negative"],
// Present questions
["Ты играешь на гитаре?","Do you play guitar?","present","question"],
["Твои ученики практикуются каждый день?","Do your students practice every day?","present","question","Do your students practice every day?"],
["Он знает эти аккорды?","Does he know these chords?","present","question"],
["Ты обычно даёшь домашнее задание?","Do you usually give homework?","present","question"],
["Она любит играть эту песню?","Does she like playing this song?","present","question"],
["Тебе нравится учить взрослых?","Do you enjoy teaching adults?","present","question"],
// Past affirmative
["Вчера я провёл два урока.","I taught two lessons yesterday.","past","affirmative"],
["Мой ученик выучил новую песню.","My student learned a new song.","past","affirmative","My student learnt a new song."],
["Мы начали урок с разминки.","We started the lesson with a warm-up.","past","affirmative"],
["Я отправил тебе видео.","I sent you a video.","past","affirmative"],
["Она сыграла эту песню очень хорошо.","She played this song very well.","past","affirmative"],
["Я объяснил упражнение ещё раз.","I explained the exercise again.","past","affirmative"],
["Он сделал большой прогресс.","He made a lot of progress.","past","affirmative"],
["Мы обсудили его музыкальные цели.","We discussed his musical goals.","past","affirmative"],
["Я услышал эту песню по радио.","I heard this song on the radio.","past","affirmative"],
["Мой ученик пришёл на урок вовремя.","My student came to the lesson on time.","past","affirmative"],
// Past negative
["Я не работал вчера.","I didn't work yesterday.","past","negative"],
["Он не понял объяснение.","He didn't understand the explanation.","past","negative"],
["Мы не закончили упражнение.","We didn't finish the exercise.","past","negative"],
["Она не практиковалась на этой неделе.","She didn't practice this week.","past","negative","She didn't practice this week."],
["Я не видел твоё сообщение.","I didn't see your message.","past","negative"],
["Мой ученик не сделал домашнее задание.","My student didn't do the homework.","past","negative"],
// Past questions
["Ты занимался вчера?","Did you practice yesterday?","past","question","Did you practice yesterday?"],
["Ты видел моё сообщение?","Did you see my message?","past","question"],
["Он выучил эту песню?","Did he learn this song?","past","question"],
["Вы хорошо провели урок?","Did you have a good lesson?","past","question"],
["Она пришла вовремя?","Did she arrive on time?","past","question"],
["Ты отправил домашнее задание?","Did you send the homework?","past","question"],
// Future affirmative
["Завтра я проведу урок онлайн.","I will teach a lesson online tomorrow.","future","affirmative","I'll teach a lesson online tomorrow."],
["Мы начнём с простого упражнения.","We will start with a simple exercise.","future","affirmative","We'll start with a simple exercise."],
["Я отправлю тебе материалы после урока.","I will send you the materials after the lesson.","future","affirmative","I'll send you the materials after the lesson."],
["Ты быстро освоишь этот аккорд.","You will learn this chord quickly.","future","affirmative","You'll learn this chord quickly."],
["На следующей неделе мы разучим новую песню.","We will learn a new song next week.","future","affirmative","We'll learn a new song next week."],
["Я помогу тебе с этим упражнением.","I will help you with this exercise.","future","affirmative","I'll help you with this exercise."],
// Future negative
["Завтра у меня не будет уроков.","I won't have lessons tomorrow.","future","negative","I will not have lessons tomorrow."],
["Мы не будем торопиться.","We won't rush.","future","negative","We will not rush."],
["Я не забуду отправить тебе видео.","I won't forget to send you the video.","future","negative","I will not forget to send you the video."],
["Он не будет заниматься сегодня.","He won't practice today.","future","negative","He will not practice today.","He won't practice today."],
// Future questions
["Ты будешь заниматься сегодня?","Will you practice today?","future","question","Will you practice today?"],
["Мы начнём сейчас?","Will we start now?","future","question"],
["Ты отправишь мне запись?","Will you send me the recording?","future","question"],
["Он придёт на следующий урок?","Will he come to the next lesson?","future","question"],
["Ты сможешь сыграть эту песню?","Will you be able to play this song?","future","question"],
// Useful everyday and teaching sentences, distributed among tenses
["Я часто слушаю подкасты.","I often listen to podcasts.","present","affirmative"],
["Я люблю обсуждать музыку.","I enjoy discussing music.","present","affirmative"],
["Ты понимаешь, что я имею в виду?","Do you understand what I mean?","present","question"],
["Я не уверен в этом.","I'm not sure about that.","present","negative"],
["Вчера я долго гулял.","I went for a long walk yesterday.","past","affirmative"],
["Я купил новую камеру.","I bought a new camera.","past","affirmative"],
["Ты когда-нибудь пробовал это приложение?","Have you ever tried this app?","past","question"],
["Я не ожидал такого результата.","I didn't expect this result.","past","negative"],
["Я скоро вернусь.","I will be back soon.","future","affirmative"],
["Думаю, тебе понравится эта песня.","I think you'll like this song.","future","affirmative"],
["Мы поговорим об этом позже.","We'll talk about it later.","future","affirmative"],
["Ты будешь свободен в пятницу?","Will you be free on Friday?","future","question"],
["Я не смогу провести урок в воскресенье.","I won't be able to teach on Sunday.","future","negative"],
["Она обычно играет эту часть медленно.","She usually plays this part slowly.","present","affirmative"],
["Попробуй сыграть ещё раз.","Try playing it again.","present","affirmative"],
["Ты можешь сыграть это медленнее?","Can you play it more slowly?","present","question"],
["Я покажу тебе другой способ.","I'll show you another way.","future","affirmative"],
["Ты хорошо справился сегодня.","You did a great job today.","past","affirmative"],
["Я заметил, что твой ритм стал лучше.","I noticed that your rhythm got better.","past","affirmative"],
["Мы можем попробовать другую аппликатуру.","We can try a different fingering.","present","affirmative"],
["Не волнуйся, мы будем двигаться постепенно.","Don't worry, we'll take it step by step.","future","affirmative"],
["Я обычно заканчиваю урок короткой песней.","I usually finish the lesson with a short song.","present","affirmative"],
["Ты хочешь продолжить эту тему?","Do you want to continue with this topic?","present","question"],
["Я подготовлю для тебя новый план.","I'll prepare a new plan for you.","future","affirmative"],
["Он не занимался на прошлой неделе.","He didn't practice last week.","past","negative"],
["Я каждый день проверяю домашнее задание.","I check the homework every day.","present","affirmative"],
["Она всегда внимательно слушает объяснения.","She always listens carefully to the explanations.","present","affirmative"],
["Мы не начинаем урок без разминки.","We don't start the lesson without a warm-up.","present","negative"],
["Твой ученик играет на гитаре каждый день?","Does your student play guitar every day?","present","question"],
["Я вчера записал короткое видео.","I recorded a short video yesterday.","past","affirmative"],
["Мы не обсуждали эту песню на прошлом уроке.","We didn't discuss this song in the last lesson.","past","negative"],
["Ты вчера занимался с метрономом?","Did you practice with a metronome yesterday?","past","question"],
["На следующем уроке мы повторим эти аккорды.","We will review these chords in the next lesson.","future","affirmative","We'll review these chords in the next lesson."],
["Я не буду торопить тебя.","I won't rush you.","future","negative","I will not rush you."],
["Ты будешь практиковать это упражнение дома?","Will you practice this exercise at home?","future","question"],
["Они начнут новую песню на следующей неделе.","They will start a new song next week.","future","affirmative","They'll start a new song next week."],
["Мои ученики часто задают хорошие вопросы.","My students often ask good questions.","present","affirmative"]
];
const verbs=[
["быть","be","was / were"],["становиться","become","became"],["начинать","begin","began"],["ломать","break","broke"],["приносить","bring","brought"],["покупать","buy","bought"],["приходить","come","came"],["делать","do","did"],["пить","drink","drank"],["есть","eat","ate"],["чувствовать","feel","felt"],["находить","find","found"],["получать","get","got"],["давать","give","gave"],["идти","go","went"],["иметь","have","had"],["слышать","hear","heard"],["знать","know","knew"],["оставлять","leave","left"],["делать / создавать","make","made"],["платить","pay","paid"],["бежать","run","ran"],["говорить","say","said"],["видеть","see","saw"],["посылать","send","sent"],["сидеть","sit","sat"],["спать","sleep","slept"],["говорить","speak","spoke"],["брать","take","took"],["учить / преподавать","teach","taught"],["думать","think","thought"],["понимать","understand","understood"],["писать","write","wrote"]
];
// Additional natural translations accepted by the answer checker. Index 5 is the sentence about learning chords in lessons.
const extraAccepted={
  5:[
    "We learn new chords in class.",
    "We learn new chords in classes.",
    "We learn new chords during lessons.",
    "We learn new chords during class.",
    "We learn new chords in our lessons.",
    "We study new chords in class.",
    "We study new chords in classes.",
    "We study new chords during lessons."
  ],
  6:[
    "I explain exercises using simple words.",
    "I explain exercises in simple terms.",
    "I explain exercises using simple language.",
    "I explain the exercises in simple words.",
    "I explain the exercises using simple words.",
    "I explain the exercises in simple terms.",
    "I explain exercises in plain language."
  ],
  9:[
    "He wants to learn to play with his fingers.",
    "He wants to learn to play using his fingers.",
    "He wants to learn fingerstyle guitar.",
    "He wants to learn fingerstyle."
  ]
};
const app=$("#app");
let mode="home",idx=0,filter="all",verbIdx=0,verbChoices=[],wrongRecorded=false;
function headerStats(){let n=saved.done.length;$("#headerStats").textContent=`${n}/${lessons.length} sentences completed`;}
function home(){mode="home";headerStats();app.innerHTML=`
<div class="eyebrow">Your personal English trainer</div><h1>Build natural English, one sentence at a time.</h1><p>Grammar practice based on your teaching work and everyday life.</p>
<div class="grid">
<button class="card" onclick="openPractice()"><div class="symbol">✍️</div><h2>Continue lesson</h2><p>Translate Russian sentences into English. Practise present, past and future simple.</p><div class="progress">${saved.done.length} / ${lessons.length} completed</div></button>
<button class="card" onclick="showGrammar()"><div class="symbol">▦</div><h2>Grammar guide</h2><p>Visual tables for affirmative, negative and question forms.</p><div class="progress">Open reference</div></button>
<button class="card" onclick="startVerbs()"><div class="symbol">↔</div><h2>Irregular verbs</h2><p>Practise the second form of common irregular verbs.</p><div class="progress">${saved.verbsDone.length} / ${verbs.length} learned</div></button>
<button class="card" onclick="showWords()"><div class="symbol">▤</div><h2>Useful phrases</h2><p>Vocabulary for lessons, feedback and everyday communication.</p><div class="progress">Phrase collection</div></button>
</div>
<div class="panel"><div class="row between"><h3>Your progress</h3><strong class="word">${Math.round(saved.done.length/lessons.length*100)}%</strong></div><div class="progressbar"><span style="width:${saved.done.length/lessons.length*100}%"></span></div><div class="small">${saved.mistakes} correction attempts recorded. Your progress is saved on this device.</div></div>`;}
function back(){home();}
function openPractice(){mode="practice";idx=lessons.findIndex((x,i)=>!saved.done.includes(i));if(idx<0)idx=0;filter="all";practice();}
function practice(){let item=lessons[idx];let total=saved.done.length;wrongRecorded=false;app.innerHTML=`
<button class="back" onclick="home()">← Back to lesson</button>
<div class="eyebrow">Lesson 1 · Sentence practice</div><div class="row between"><h1>Translate the sentence</h1><span class="tag">${idx+1} / ${lessons.length}</span></div>
<div class="pills"><button class="pill ${filter==='all'?'active':''}" onclick="setFilter('all')">All</button><button class="pill ${filter==='present'?'active':''}" onclick="setFilter('present')">Present</button><button class="pill ${filter==='past'?'active':''}" onclick="setFilter('past')">Past</button><button class="pill ${filter==='future'?'active':''}" onclick="setFilter('future')">Future</button></div>
<div class="panel"><div class="row between"><span class="tag">${item[2]} · ${item[3]}</span><span class="small">${total} completed</span></div><div class="prompt">${item[0]}</div>
<input class="answer" id="answer" placeholder="Type your English translation..." autocomplete="off" autocapitalize="off">
<div class="row between" style="margin-top:14px"><button class="btn" onclick="checkAnswer()">Check answer</button><button class="btn ghost" onclick="showHint()">Hint</button></div><div id="feedback"></div><div id="hint" class="hint"></div></div>
<div class="progressbar"><span style="width:${total/lessons.length*100}%"></span></div><div class="small">Completed: ${total} · Mistakes: ${saved.mistakes}</div>`;
$("#answer").addEventListener("keydown",e=>{if(e.key==="Enter")checkAnswer()});}
function setFilter(f){filter=f;let candidates=lessons.map((x,i)=>({x,i})).filter(o=>f==="all"||o.x[2]===f);let next=candidates.find(o=>!saved.done.includes(o.i));idx=next?next.i:candidates[0].i;practice();}
function norm(s){return s.toLowerCase().trim().replace(/[.!?,;:]/g,"").replace(/\s+/g," ").replace(/[’]/g,"'");}
function answerDiagnostic(value,item){
const v=norm(value);
if(/\bmy lesson are online\b/.test(v)||/\bmy lessons is online\b/.test(v)){
return "<strong>Subject-verb agreement:</strong> “lessons” is plural, so use <strong>are</strong>. “lesson” is singular, so use <strong>is</strong>.<br>Plural: My lessons are online.<br>Singular: My lesson is online.";
}
if(/\bmy lesson are\b/.test(v)||/\bmy lessons is\b/.test(v)){
return "<strong>Subject-verb agreement:</strong> Check whether your subject is singular or plural. Use <strong>is</strong> with a singular noun (lesson) and <strong>are</strong> with a plural noun (lessons).";
}
return "Your answer may be understandable, but it is not in the accepted alternatives yet. Use Hint to review the grammar and phrasing.";
}
function checkAnswer(){let val=$("#answer").value.trim();if(!val)return;let item=lessons[idx],accepted=[item[1],...item.slice(4),...(extraAccepted[idx]||[])].map(norm);let fb=$("#feedback");if(accepted.includes(norm(val))){if(!saved.done.includes(idx)){saved.done.push(idx);persist()}fb.className="feedback good";fb.innerHTML=`<strong>✓ Well done!</strong><br>One natural version: ${item[1]}<div class="row" style="margin-top:12px"><button class="btn" onclick="nextSentence()">Next sentence →</button><button class="btn secondary" onclick="home()">Lesson menu</button></div>`;headerStats();}else{if(!wrongRecorded){saved.mistakes++;wrongRecorded=true;persist()}fb.className="feedback bad";fb.innerHTML=`<strong>Not quite. Try again.</strong><br>${answerDiagnostic(val,item)}`;$("#answer").focus();}}
function nextSentence(){let start=idx;for(let k=1;k<=lessons.length;k++){let j=(start+k)%lessons.length;if((filter==="all"||lessons[j][2]===filter)&&!saved.done.includes(j)){idx=j;practice();return;}}fbDone();}
function fbDone(){app.innerHTML=`<div class="panel"><div class="eyebrow">Lesson complete</div><h1>Well done!</h1><p>You have completed all sentences in this lesson.</p><button class="btn" onclick="home()">Back to lesson menu</button></div>`;}
const phraseGuideRules=[
{re:/warm-up/i,title:"warm-up",ru:"разминка",en:"A noun for a short preparation exercise. Pattern: start + something + with + a noun."},
{re:/at home/i,title:"at home",ru:"дома",en:"A fixed expression. Say “at home”, not “in home”. No article is used."},
{re:/after the lesson/i,title:"after the lesson",ru:"после урока",en:"Use after + noun. “The lesson” means a specific lesson, so it takes the."},
{re:/in class|in lessons|during lessons/i,title:"in class / during lessons",ru:"на уроках",en:"“In class” is the usual expression for being at a lesson. “During lessons” is also natural. “Class” in “in class” normally has no article."},
{re:/in simple words|simple terms|simple language/i,title:"in simple words / in simple terms",ru:"простыми словами",en:"Use in or using for this meaning, not “with”. “In simple terms” is especially natural."},
{re:/fingerstyle|with his fingers|using his fingers/i,title:"play fingerstyle",ru:"играть пальцами",en:"For guitar, “play fingerstyle” names the technique. For a general description, say “play with his fingers”. After want, use to + verb: wants to learn."},
{re:/adult beginners/i,title:"adult beginners",ru:"взрослые начинающие",en:"Adult is an adjective and beginners is a plural noun. No article is needed for a general plural."},
{re:/very well|slowly|carefully|quickly|more slowly|fast/i,title:"Adverbs",ru:"как выполняется действие",en:"Adverbs describe the action. They often come after the verb and its object: “plays this song very well”, “listens carefully”."},
{re:/sheet music/i,title:"sheet music",ru:"ноты",en:"“Sheet music” is uncountable in this meaning. Do not add “a” or make it plural."},
{re:/homework/i,title:"homework",ru:"домашнее задание",en:"“Homework” is uncountable. Say “some homework” or “the homework”, not “a homework”."},
{re:/a warm-up|a short song|a new song|a simple exercise|a video|a camera|a metronome|a different fingering|a new plan|a short video/i,title:"a / an",ru:"неопределённый артикль",en:"Use a before a singular countable noun when introducing one non-specific thing: a song, a video, a plan. Do not use a with plural or uncountable nouns."},
{re:/the lesson|the exercise|the song|the video|the explanation|the homework|the recording|the next lesson|the materials/i,title:"the",ru:"определённый артикль",en:"Use the when the listener can identify which particular lesson, exercise, song, video or materials you mean."},
{re:/online|on the radio|on time/i,title:"Fixed preposition phrases",ru:"устойчивые сочетания",en:"English uses set combinations: online (no preposition), on the radio, on time. Learn each complete expression."},
{re:/want to|wants to|will be able to|won't be able to/i,title:"Verb + to",ru:"глагол с инфинитивом",en:"After want, use to + verb: “wants to learn”. “Be able to” means мочь / быть в состоянии and is followed by to + verb."},
{re:/like playing|enjoy teaching|enjoy discussing|try playing/i,title:"Verb + -ing",ru:"герундий",en:"After enjoy, use a verb ending in -ing: enjoy teaching. Like can also be followed by -ing. “Try playing” means попробовать сыграть."},
{re:/take place|step by step|a great job|a lot of progress/i,title:"Natural English expressions",ru:"устойчивое выражение",en:"Learn this as a complete phrase. Avoid translating each Russian word separately."},
{re:/do you understand what i mean/i,title:"Embedded question",ru:"что я имею в виду",en:"Inside the sentence, use normal word order: “what I mean”, not question order “what do I mean”."},
{re:/i think you'll|i think you will/i,title:"I think + clause",ru:"Думаю, что...",en:"After “I think”, add a normal sentence: “I think + you will like...”. The word that is often omitted."},
{re:/in the next lesson|in the last lesson/i,title:"in the lesson",ru:"на следующем / прошлом уроке",en:"Use in the lesson for something happening during the lesson. “Next” and “last” identify which lesson."},
{re:/every day|every lesson|every week|next week|last week|yesterday|tomorrow|on sunday|on friday/i,title:"Time expressions",ru:"обстоятельства времени",en:"Time expressions often go at the end. Use on with days (on Friday), but no preposition with yesterday, tomorrow, every day or next week."},
{re:/help you with|discuss.*goals|talk about/i,title:"Verb + preposition",ru:"глагол и предлог",en:"Some verbs take a particular preposition: help someone with something; talk about something. Learn the verb and preposition together."},
{re:/listen to|listen carefully/i,title:"listen",ru:"слушать",en:"When listen has an object, use listen to: listen to a song. “Listen carefully” has no object and needs no to."},
{re:/practice with|work with|start with|finish.*with/i,title:"with",ru:"с / при помощи",en:"With can introduce a person, tool or starting point: work with students, practice with a metronome, start with an exercise."},
{re:/send you|show you|give students|send me|prepare.*for you/i,title:"Indirect object",ru:"кому?",en:"English can put the person directly after the verb: send you a video, show you a method, give students exercises. “For you” means for your benefit."},
{re:/don't|doesn't|didn't|won't/i,title:"Negative form",ru:"отрицание",en:"The auxiliary carries the tense. After don't / doesn't / didn't / won't, use the base form of the main verb, without -s or -ed."},
{re:/did you|did he|did she|did they/i,title:"Past Simple question",ru:"вопрос в прошедшем времени",en:"Use Did + subject + base verb. Not the past form after did: “Did you go?”, not “Did you went?”."},
{re:/does he|does she|does your|does it/i,title:"Present Simple question",ru:"вопрос с he / she / it",en:"Use Does + subject + base verb. The -s ending moves to does: “Does she play?”, not “Does she plays?”."},
{re:/will be|won't be|will have|won't have/i,title:"will + be / have",ru:"буду / будет",en:"After will or won't, use the base form: be, have, go, play. Do not add -s or to."},
{re:/got better|made progress|did a great job/i,title:"Past expressions",ru:"результат в прошлом",en:"Learn the combinations: get better → got better; make progress → made progress; do a great job → did a great job."}
];
function buildPhraseGuide(sentence){
const matches=phraseGuideRules.filter(rule=>rule.re.test(sentence[1]));
if(!matches.length)return '<div class="grammar-note"><strong>Build the sentence</strong><p>Use the highlighted tense pattern first. Then add the remaining information in the same order as the English sentence: subject → verb → object → extra details. Check whether a noun is singular, plural or uncountable before adding an article.</p></div>';
return '<div class="grammar-note"><strong>Sentence-building hints</strong>'+matches.map(m=>'<p><strong>'+m.title+'</strong> · '+m.ru+'<br>'+m.en+'</p>').join("")+'</div>';
}
function showHint(){
const current=lessons[idx], currentTense=current[2], currentType=current[3];
const tenseRows=[
{key:"future",name:"Future Simple",q:'<span class="grammar-aux">Will</span> + subject + play?',a:'Subject + <span class="grammar-aux">will</span> + play',n:'Subject + <span class="grammar-aux">won\'t</span> + play'},
{key:"present",name:"Present Simple",q:'<span class="grammar-aux">Do</span> I / you / we / they play?<br><span class="grammar-aux">Does</span> he / she / it play?',a:'I / you / we / they play<br>He / she / it play<span class="grammar-aux">s</span>',n:'I / you / we / they <span class="grammar-aux">don\'t</span> play<br>He / she / it <span class="grammar-aux">doesn\'t</span> play'},
{key:"past",name:"Past Simple",q:'<span class="grammar-aux">Did</span> + subject + play?',a:'Subject + play<span class="grammar-aux">ed</span> / V2',n:'Subject + <span class="grammar-aux">didn\'t</span> + play'}
];
const typeName=currentType==="question"?"q":currentType==="negative"?"n":"a";
const rows=tenseRows.map(t=>{
const cells=[["q",t.q],["a",t.a],["n",t.n]].map(([kind,content])=>`<td class="${t.key===currentTense&&kind===typeName?"active":""}">${content}</td>`).join("");
return `<tr><th class="hint-tense">${t.name}</th>${cells}</tr>`;
}).join("");
const extraNote=idx===5?`<div class="grammar-note"><strong>Phrase: “на уроках”</strong><ul><li><strong>in class</strong> = во время занятия / на уроке. This is the most natural everyday expression.</li><li><strong>in classes</strong> = на занятиях (во множестве разных классов или уроков). Grammatically possible, but less natural for this general meaning.</li><li><strong>during lessons</strong> = во время уроков. Also natural.</li></ul><strong>Word order:</strong> We + learn / study + new chords + in class / during lessons.<br><strong>Articles:</strong> “chords” is plural and general, so no article before “new chords”. “Class” is used in the fixed expression “in class” without an article.</div>`:idx===6?`<div class="grammar-note"><strong>Phrase: “простыми словами”</strong><ul><li><strong>in simple words</strong> = простыми словами.</li><li><strong>using simple words</strong> = используя простые слова.</li><li><strong>in simple terms</strong> = простыми / понятными словами. A very natural expression.</li><li><strong>with simple words</strong> is not the usual English expression here. Use <strong>in</strong> or <strong>using</strong>.</li></ul><strong>Pattern:</strong> I + explain + exercises + in simple words / using simple words.</div>`:idx===9?`<div class="grammar-note"><strong>Phrase: “играть пальцами”</strong><ul><li><strong>play fingerstyle</strong> = играть фингерстайлом, пальцевой техникой. This is the natural guitar term.</li><li><strong>play with your fingers</strong> = играть пальцами. This is a general description and needs a possessive word such as <em>your</em> or <em>his</em>.</li><li><strong>play using your fingers</strong> = играть, используя пальцы. Grammatically correct, but less concise.</li><li><strong>play with fingers</strong> without <em>his / your / the</em> sounds incomplete in this sentence.</li></ul><strong>Useful pattern:</strong> He + wants + to learn + to play / fingerstyle.<br><strong>Remember:</strong> After <em>want</em>, use <em>to + verb</em>: wants to learn, wants to play.</div>`:"";
$("#hint").innerHTML=`<div class="hint-master-wrap"><table class="hint-master"><thead><tr><th>Tense</th><th>Question</th><th>Affirmative</th><th>Negative</th></tr></thead><tbody>${rows}</tbody></table></div><p class="grammar-note">V1 = base form. V2 = past form. The highlighted cell matches the sentence you are practising. In Present Simple, use -s with he / she / it in affirmative sentences, but use the base verb after does / doesn't.</p>${extraNote}${buildPhraseGuide(current)}`;
}

function grammarCell(subjects, phrase, focus=false){
return '<td class="'+(focus?'focus':'')+'"><span class="pronouns">'+subjects+'</span>'+phrase+'</td>';
}
function tenseGuide(title,description,rows,example,note){
const body=rows.map(r=>'<tr>'+r.join('')+'</tr>').join('');
return '<section class="grammar-tense"><h2>'+title+'</h2><p>'+description+'</p><div class="table-wrap"><table class="grammar-table"><thead><tr><th>Question</th><th>Affirmative</th><th>Negative</th></tr></thead><tbody>'+body+'</tbody></table></div><p class="grammar-example"><strong>Example:</strong> '+example+(note?' · '+note:'')+'</p></section>';
}
function showGrammar(){
mode="grammar";
const common='<span class="verb">play</span>';
const basePronouns='I<br>you<br>we<br>they';
const thirdPronouns='he<br>she<br>it';
const allPronouns='I<br>you<br>we<br>they<br>he<br>she<br>it';
app.innerHTML=`
<button class="back" onclick="home()">← Back to lesson</button>
<div class="eyebrow">Lesson 1 · Grammar guide</div><h1>Simple tenses</h1>
<p>Use these tables as a quick reference. Red shows the auxiliary verb or verb ending.</p>
<div class="grammar-legend"><span><i class="l-pronoun"></i>Subject pronouns</span><span><i class="l-aux"></i>Auxiliary / ending</span><span><i class="l-focus"></i>Highlighted structure</span></div>
${tenseGuide("Present Simple","Habits, routines and facts.",[
[grammarCell(basePronouns,'<span class="aux">Do</span> '+common+'?',true),grammarCell(basePronouns,common),grammarCell(basePronouns,'<span class="aux">don\'t</span> '+common)],
[grammarCell(thirdPronouns,'<span class="aux">Does</span> '+common+'?'),grammarCell(thirdPronouns,'<span class="verb">play</span><span class="ending">s</span>'),grammarCell(thirdPronouns,'<span class="aux">doesn\'t</span> '+common)]
],"Do you play guitar? / Does she play guitar? · I play guitar. / She plays guitar.","After does / doesn't, use the base verb without -s.")
}
${tenseGuide("Past Simple","Completed actions in the past.",[
[grammarCell(allPronouns,'<span class="aux">Did</span> '+common+'?',true),grammarCell(allPronouns,'<span class="verb">played</span> / went'),grammarCell(allPronouns,'<span class="aux">didn\'t</span> '+common)]
],"Did you play yesterday? · I played yesterday. / She went yesterday.","After did / didn't, use the base verb (V1).")
}
${tenseGuide("Future Simple","Predictions, decisions and future actions.",[
[grammarCell(allPronouns,'<span class="aux">Will</span> '+common+'?',true),grammarCell(allPronouns,'<span class="aux">will</span> '+common),grammarCell(allPronouns,'<span class="aux">won\'t</span> '+common)]
],"Will you play tomorrow? · I will play tomorrow. / She will play tomorrow.","Will not = won't. Will can be shortened to 'll.")
}
<section class="grammar-tense"><h2>Verb forms</h2><p>V1 = base form · V2 = past form</p><p class="grammar-example">Regular verbs: play → played. Irregular verbs: go → went.</p></section>`;
}
function startVerbs(){mode="verbs";verbIdx=0;verbQuestion();}
function verbQuestion(){let v=verbs[verbIdx%verbs.length];let pool=verbs.filter((x,i)=>i!==verbIdx%verbs.length).sort(()=>Math.random()-.5).slice(0,3).map(x=>x[2]);verbChoices=[v[2],...pool].sort(()=>Math.random()-.5);app.innerHTML=`
<button class="back" onclick="home()">← Back to lesson</button><div class="eyebrow">Lesson 1 · Irregular verbs</div><div class="row between"><h1>Choose the past form</h1><span class="tag">${verbIdx+1} / ${verbs.length}</span></div>
<div class="panel" style="text-align:center;padding:35px 18px"><div class="small">Translate the verb</div><div class="prompt">${v[0]}</div><div class="choice-grid">${verbChoices.map(c=>`<button class="choice" onclick="checkVerb('${c.replace(/'/g,"\\'")}')">${c}</button>`).join('')}</div><div id="verbFeedback"></div></div><div class="small">${saved.verbsDone.length} verbs answered correctly</div>`;}
function checkVerb(c){let v=verbs[verbIdx%verbs.length],fb=$("#verbFeedback");if(c===v[2]){if(!saved.verbsDone.includes(verbIdx%verbs.length))saved.verbsDone.push(verbIdx%verbs.length);persist();fb.className="feedback good";fb.innerHTML=`✓ Correct! <strong>${v[1]} → ${v[2]}</strong><br><button class="btn" style="margin-top:12px" onclick="verbIdx++;verbQuestion()">Next verb →</button>`;}else{fb.className="feedback bad";fb.innerHTML=`Not quite. Try again. Remember: ${v[1]} is the base form.`;}}
function showWords(){app.innerHTML=`<button class="back" onclick="home()">← Back to lesson</button><div class="eyebrow">Useful vocabulary</div><h1>Words for your teaching work</h1><p>Starter collection. We will expand this with useful phrases for praise, feedback and instructions.</p><div class="panel"><div class="table-wrap"><table><tr><th>English</th><th>Russian</th></tr>${[["Good job!","Отличная работа!"],["That's much better.","Так гораздо лучше."],["You're getting better.","У тебя получается всё лучше."],["Try it more slowly.","Попробуй сыграть медленнее."],["Let's try that again.","Давай попробуем ещё раз."],["Keep going.","Продолжай."],["That sounded smoother.","Это прозвучало плавнее."],["You got it!","У тебя получилось!"],["Relax your hand.","Расслабь кисть."],["Let's take it step by step.","Давай двигаться постепенно."]].map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table></div></div>`;}
home();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
