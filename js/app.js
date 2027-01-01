const restoreProgress = new URLSearchParams(location.search).get("restore");
if (restoreProgress === "alex-lesson1-71") {
  localStorage.setItem("ep-progress", JSON.stringify({
    done: Array.from({ length: 71 }, (_, i) => i),
    verbsDone: [],
    mistakes: 42
  }));
  history.replaceState(null, "", location.pathname);
}
const $=s=>document.querySelector(s);
const saved=JSON.parse(localStorage.getItem('ep-progress')||'{"done":[],"verbsDone":[],"mistakes":0}');
const SYNC_URL = "https://english-practice-sync.varnavsky84.workers.dev/sync";
let syncPassword = sessionStorage.getItem("ep-sync-password") || "";
let syncTimer = null;
function persist(){
  localStorage.setItem('ep-progress',JSON.stringify(saved));
  if (syncPassword) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => pushCloudProgress().catch(error => {
      console.error("Cloud sync failed:", error);
      showSyncStatus("Cloud sync failed. Your progress is still saved on this device.");
    }), 700);
  }
}
function showSyncStatus(message) {
  const el = document.getElementById("syncStatus");
  if (el) el.textContent = message;
}
async function cloudRequest(method, password, body) {
  const response = await fetch(SYNC_URL, {
    method,
    headers: {
      "Authorization": `Bearer ${password}`,
      "Content-Type": "application/json"
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  if (!response.ok) throw new Error(`Cloud sync returned HTTP ${response.status}`);
  return response.status === 204 ? null : response.json();
}
async function pushCloudProgress() {
  if (!syncPassword) return;
  await cloudRequest("PUT", syncPassword, {
    progress: {
      done: [...saved.done],
      verbsDone: [...saved.verbsDone],
      mistakes: saved.mistakes
    }
  });
  showSyncStatus("Cloud sync is connected. Progress is saved to GitHub.");
}
async function connectCloudSync() {
  const password = prompt("Enter your Cloudflare sync password. It will be kept only for this browser session.");
  if (!password) return;
  showSyncStatus("Connecting to cloud storage...");
  try {
    const data = await cloudRequest("GET", password);
    const remote = data && data.progress && data.progress.progress;
    if (remote) {
      const remoteDone = Array.isArray(remote.done) ? remote.done : [];
      const remoteVerbs = Array.isArray(remote.verbsDone) ? remote.verbsDone : [];
      saved.done = [...new Set([...saved.done, ...remoteDone])].filter(n => Number.isInteger(n) && n >= 0 && n < lessons.length);
      saved.verbsDone = [...new Set([...saved.verbsDone, ...remoteVerbs])].filter(n => Number.isInteger(n) && n >= 0 && n < verbs.length);
      saved.mistakes = Math.max(Number(saved.mistakes) || 0, Number(remote.mistakes) || 0);
    }
    syncPassword = password;
    sessionStorage.setItem("ep-sync-password", password);
    localStorage.setItem("ep-progress", JSON.stringify(saved));
    await pushCloudProgress();
    home();
    showSyncStatus("Cloud sync is connected. Progress is saved to GitHub.");
    alert("Cloud sync connected. Your local and cloud progress have been merged.");
  } catch (error) {
    syncPassword = "";
    sessionStorage.removeItem("ep-sync-password");
    showSyncStatus("Could not connect. Check the password and try again.");
    alert("Could not connect to cloud sync. Check the password and try again. Your local progress has not been changed.");
    console.error(error);
  }
}
const lessons=[
["Я преподаю гитару.","I teach guitar.","present","affirmative"],
["Она играет на пианино.","She plays piano.","present","affirmative"],
["Мы изучаем песню.","We learn a song.","present","affirmative"],
["Мои ученики практикуют гаммы.","My students practice scales.","present","affirmative"],
["Он читает ноты.","He reads music.","present","affirmative"],
["Я отправляю домашнее задание.","I send homework.","present","affirmative"],
["Ты слушаешь музыку.","You listen to music.","present","affirmative"],
["Они играют аккорды.","They play chords.","present","affirmative"],
["Мой ученик знает эту песню.","My student knows this song.","present","affirmative"],
["Она записывает видео.","She records videos.","present","affirmative"],
["Я хвалю своих учеников.","I praise my students.","present","affirmative"],
["Он проверяет домашнее задание.","He checks homework.","present","affirmative"],
["Мы обсуждаем музыку.","We discuss music.","present","affirmative"],
["Они смотрят видео.","They watch videos.","present","affirmative"],
["Я не практикую гаммы.","I don't practice scales.","present","negative"],
["Он не играет эту песню.","He doesn't play this song.","present","negative"],
["Мы не используем табулатуру.","We don't use tabs.","present","negative"],
["Она не читает ноты.","She doesn't read music.","present","negative"],
["Мои ученики не пропускают уроки.","My students don't miss lessons.","present","negative"],
["Ты не отправляешь записи.","You don't send recordings.","present","negative"],
["Он не знает этот аккорд.","He doesn't know this chord.","present","negative"],
["Я не покупаю ноты.","I don't buy sheet music.","present","negative"],
["Они не слушают подкасты.","They don't listen to podcasts.","present","negative"],
["Мой ученик не понимает ритм.","My student doesn't understand rhythm.","present","negative"],
["Ты преподаёшь музыку?","Do you teach music?","present","question"],
["Она играет эту песню?","Does she play this song?","present","question"],
["Они практикуют аккорды?","Do they practice chords?","present","question"],
["Твой ученик читает ноты?","Does your student read music?","present","question"],
["Вы используете метроном?","Do you use a metronome?","present","question"],
["Он записывает уроки?","Does he record lessons?","present","question"],
["Мы начинаем урок?","Do we start the lesson?","present","question"],
["Ты знаешь этот аккорд?","Do you know this chord?","present","question"],
["Она слушает эту запись?","Does she listen to this recording?","present","question"],
["Твои ученики учат песни?","Do your students learn songs?","present","question"],
["Я провёл урок.","I taught a lesson.","past","affirmative"],
["Она выучила песню.","She learned the song.","past","affirmative"],
["Мы повторили аккорды.","We reviewed the chords.","past","affirmative"],
["Мой ученик сыграл мелодию.","My student played a melody.","past","affirmative"],
["Он отправил запись.","He sent a recording.","past","affirmative"],
["Я купил гитару.","I bought a guitar.","past","affirmative"],
["Они посмотрели видео.","They watched a video.","past","affirmative"],
["Ты сыграл эту песню.","You played this song.","past","affirmative"],
["Она объяснила упражнение.","She explained the exercise.","past","affirmative"],
["Мы обсудили расписание.","We discussed the schedule.","past","affirmative"],
["Мои ученики выучили аккорды.","My students learned the chords.","past","affirmative"],
["Я услышал новую песню.","I heard a new song.","past","affirmative"],
["Я не провёл урок.","I didn't teach a lesson.","past","negative"],
["Она не выучила песню.","She didn't learn the song.","past","negative"],
["Мы не повторили аккорды.","We didn't review the chords.","past","negative"],
["Он не отправил запись.","He didn't send the recording.","past","negative"],
["Они не посмотрели видео.","They didn't watch the video.","past","negative"],
["Ты не сделал упражнение.","You didn't do the exercise.","past","negative"],
["Мой ученик не сыграл мелодию.","My student didn't play the melody.","past","negative"],
["Я не купил ноты.","I didn't buy sheet music.","past","negative"],
["Она не объяснила правило.","She didn't explain the rule.","past","negative"],
["Мы не начали урок.","We didn't start the lesson.","past","negative"],
["Ты провёл урок?","Did you teach a lesson?","past","question"],
["Она выучила песню?","Did she learn the song?","past","question"],
["Они повторили аккорды?","Did they review the chords?","past","question"],
["Он отправил видео?","Did he send the video?","past","question"],
["Твой ученик сделал упражнение?","Did your student do the exercise?","past","question"],
["Вы посмотрели запись?","Did you watch the recording?","past","question"],
["Мы обсудили расписание?","Did we discuss the schedule?","past","question"],
["Ты купил гитару?","Did you buy a guitar?","past","question"],
["Она сыграла мелодию?","Did she play the melody?","past","question"],
["Они начали урок?","Did they start the lesson?","past","question"],
["Я похвалил ученика.","I praised the student.","past","affirmative"],
["Я проведу урок.","I will teach a lesson.","future","affirmative"],
["Она выучит песню.","She will learn the song.","future","affirmative"],
["Мы повторим аккорды.","We will review the chords.","future","affirmative"],
["Мои ученики сыграют мелодию.","My students will play a melody.","future","affirmative"],
["Он отправит запись.","He will send the recording.","future","affirmative"],
["Ты купишь ноты.","You will buy sheet music.","future","affirmative"],
["Они посмотрят видео.","They will watch a video.","future","affirmative"],
["Я объясню упражнение.","I will explain the exercise.","future","affirmative"],
["Она проверит домашнее задание.","She will check the homework.","future","affirmative"],
["Мы обсудим расписание.","We will discuss the schedule.","future","affirmative"],
["Твой ученик выучит аккорды.","Your student will learn the chords.","future","affirmative"],
["Я не проведу урок.","I won't teach a lesson.","future","negative"],
["Она не выучит песню.","She won't learn the song.","future","negative"],
["Мы не повторим аккорды.","We won't review the chords.","future","negative"],
["Он не отправит запись.","He won't send the recording.","future","negative"],
["Они не посмотрят видео.","They won't watch the video.","future","negative"],
["Ты не купишь гитару.","You won't buy a guitar.","future","negative"],
["Мой ученик не сделает упражнение.","My student won't do the exercise.","future","negative"],
["Я не объясню правило.","I won't explain the rule.","future","negative"],
["Она не проверит домашнее задание.","She won't check the homework.","future","negative"],
["Мы не начнём урок.","We won't start the lesson.","future","negative"],
["Он не сыграет эту песню.","He won't play this song.","future","negative"],
["Ты проведёшь урок?","Will you teach a lesson?","future","question"],
["Она выучит песню?","Will she learn the song?","future","question"],
["Они повторят аккорды?","Will they review the chords?","future","question"],
["Он отправит видео?","Will he send the video?","future","question"],
["Твой ученик сделает упражнение?","Will your student do the exercise?","future","question"],
["Вы посмотрите запись?","Will you watch the recording?","future","question"],
["Мы обсудим расписание?","Will we discuss the schedule?","future","question"],
["Ты купишь ноты?","Will you buy sheet music?","future","question"],
["Она сыграет мелодию?","Will she play the melody?","future","question"],
["Они начнут урок?","Will they start the lesson?","future","question"],
["Он похвалит ученика?","Will he praise the student?","future","question"]
];
const verbs=[
["быть","be","was / were"],["становиться","become","became"],["начинать","begin","began"],["ломать","break","broke"],["приносить","bring","brought"],["покупать","buy","bought"],["приходить","come","came"],["делать","do","did"],["пить","drink","drank"],["есть","eat","ate"],["чувствовать","feel","felt"],["находить","find","found"],["получать","get","got"],["давать","give","gave"],["идти","go","went"],["иметь","have","had"],["слышать","hear","heard"],["знать","know","knew"],["оставлять","leave","left"],["делать / создавать","make","made"],["платить","pay","paid"],["бежать","run","ran"],["говорить","say","said"],["видеть","see","saw"],["посылать","send","sent"],["сидеть","sit","sat"],["спать","sleep","slept"],["говорить","speak","spoke"],["брать","take","took"],["учить / преподавать","teach","taught"],["думать","think","thought"],["понимать","understand","understood"],["писать","write","wrote"]
];
// Additional natural translations accepted by the answer checker. Index 5 is the sentence about learning chords in lessons.
const extraAccepted={
  1: ["She plays the piano."],
  5: ["He reads sheet music."],
  6: ["I send the homework."],
  11: ["He checks the homework."],
  13: ["They watch a video."],
  14: ["I don't practice the scales."],
  15: ["He doesn't play the song."],
  17: ["She doesn't read sheet music.", "She doesn't read notes."],
  18: ["My students don't miss the lessons."],
  19: ["You don't send a recording.", "You don't send a video recording."],
  23: ["My student doesn't understand the rhythm."],
  25: ["Does she play the song?"],
  26: ["Do they practice the chords?"],
  27: ["Does your student read sheet music?"],
  30: ["Do we start a lesson?"],
  33: ["Do your students learn a song?"],
  34: ["I taught the lesson."],
  35: ["She learned a song."],
  36: ["We reviewed chords.", "We repeated the chords."],
  37: ["My student played the melody."],
  38: ["He sent the recording."],
  40: ["They watched the videos."],
  42: ["You played the song."],
  43: ["She explained an exercise."],
  45: ["My students learned chords."],
  46: ["I didn't teach the lesson.", "I didn't give a lesson."],
  47: ["She didn't learn a song."],
  48: ["We didn't review chords."],
  49: ["He didn't send a recording."],
  50: ["They didn't watch a video."],
  52: ["My student didn't play a melody."],
  54: ["She didn't explain a rule."],
  56: ["Did you teach the lesson?"],
  57: ["Did she learn a song?"],
  58: ["Did they review chords?"],
  59: ["Did he send a video?"],
  60: ["Did your student do an exercise?"],
  61: ["Did you watch a recording?"],
  63: ["Did you buy the guitar?"],
  64: ["Did she play a melody?"],
  65: ["Did they start a lesson?"],
  66: ["I praised a student."],
  67: ["I will teach the lesson.", "I'll teach a lesson.", "I'll teach the lesson."],
  68: ["She will learn a song.", "She'll learn the song.", "She'll learn a song."],
  69: ["We will review chords.", "We'll review the chords.", "We'll review chords."],
  70: ["My students will play the melody."],
  71: ["He will send a recording.", "He'll send the recording.", "He'll send a recording."],
  72: ["You'll buy sheet music."],
  73: ["They will watch videos.", "They'll watch a video.", "They'll watch videos."],
  74: ["I will explain an exercise.", "I'll explain the exercise.", "I'll explain an exercise."],
  75: ["She will check homework.", "She'll check the homework.", "She'll check homework."],
  76: ["We'll discuss the schedule."],
  77: ["Your student will learn chords."],
  78: ["I won't teach the lesson."],
  79: ["She won't learn a song."],
  80: ["We won't review chords."],
  81: ["He won't send a recording."],
  82: ["They won't watch a video."],
  84: ["My student won't do an exercise."],
  85: ["I won't explain a rule."],
  86: ["She won't check homework."],
  87: ["We won't start a lesson."],
  88: ["He won't play the song."],
  89: ["Will you teach the lesson?"],
  90: ["Will she learn a song?"],
  91: ["Will they review chords?"],
  92: ["Will he send a video?"],
  93: ["Will your student do an exercise?"],
  94: ["Will you watch a recording?"],
  96: ["Will you buy the guitar?"],
  97: ["Will she play a melody?"],
  98: ["Will they start a lesson?"],
  99: ["Will he praise a student?"]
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
<div class="panel"><div class="row between"><h3>Your progress</h3><strong class="word">${Math.round(saved.done.length/lessons.length*100)}%</strong></div><div class="progressbar"><span style="width:${saved.done.length/lessons.length*100}%"></span></div><div class="small">${saved.mistakes} correction attempts recorded. Your progress is saved on this device.</div><div class="backup-tools"><button class="btn secondary" onclick="connectCloudSync()">Connect cloud sync</button><div id="syncStatus" class="small">${syncPassword ? "Cloud sync is connected for this browser session." : "Cloud sync is not connected in this browser session."}</div><button class="btn secondary" onclick="exportProgress()">Download backup</button><button class="btn ghost" onclick="document.getElementById('progressImport').click()">Import backup</button><input id="progressImport" type="file" accept="application/json,.json" style="display:none" onchange="importProgress(event)"><p class="small">Cloud sync keeps progress in your private GitHub repository. Keep downloading backups as an extra precaution.</p></div></div>` ;}
function exportProgress(){
const backup={app:"English Practice",version:1,exportedAt:new Date().toISOString(),progress:{done:[...saved.done],verbsDone:[...saved.verbsDone],mistakes:saved.mistakes}};
const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
const url=URL.createObjectURL(blob);const link=document.createElement("a");
link.href=url;link.download="english-practice-progress-backup.json";
document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function importProgress(event){
const file=event.target.files&&event.target.files[0];if(!file)return;
const reader=new FileReader();
reader.onload=()=>{try{
const backup=JSON.parse(reader.result);const p=backup&&backup.progress;
if(backup.app!=="English Practice"||!p||!Array.isArray(p.done)||!Array.isArray(p.verbsDone)||!Number.isFinite(p.mistakes)||p.mistakes<0||!p.done.every(n=>Number.isInteger(n)&&n>=0&&n<lessons.length)||!p.verbsDone.every(n=>Number.isInteger(n)&&n>=0&&n<verbs.length))throw new Error("Invalid backup");
if(!confirm("Import this backup? It will replace the progress currently saved on this device."))return;
saved.done.splice(0,saved.done.length,...new Set(p.done));saved.verbsDone.splice(0,saved.verbsDone.length,...new Set(p.verbsDone));
saved.mistakes=Math.floor(p.mistakes);persist();home();alert("Progress backup imported successfully.");
}catch(error){alert("This backup file is invalid or unsupported. Your current progress has not been changed.");}};
reader.onerror=()=>alert("The backup file could not be read.");
reader.readAsText(file);event.target.value="";
}
function back(){home();}
function openPractice(){mode="practice";idx=lessons.findIndex((x,i)=>!saved.done.includes(i));if(idx<0)idx=0;filter="all";practice();}
function practice(){let item=lessons[idx];let total=saved.done.length;wrongRecorded=false;app.innerHTML=`
<button class="back" onclick="home()">← Back to lesson</button>
<div class="eyebrow">Lesson 1 · Sentence practice</div><div class="row between"><h1>Translate the sentence</h1><span class="tag">${idx+1} / ${lessons.length}</span></div>
<div class="pills"><button class="pill ${filter==='all'?'active':''}" onclick="setFilter('all')">All</button><button class="pill ${filter==='present'?'active':''}" onclick="setFilter('present')">Present</button><button class="pill ${filter==='past'?'active':''}" onclick="setFilter('past')">Past</button><button class="pill ${filter==='future'?'active':''}" onclick="setFilter('future')">Future</button></div>
<div class="panel"><div class="row between"><span class="tag">${item[2]} · ${item[3]}</span><span class="small">${total} completed</span></div><div class="prompt">${item[0]}</div>
<div class="answer" id="answer" role="textbox" aria-label="English translation" contenteditable="true" spellcheck="false" autocapitalize="off" data-lpignore="true" data-form-type="other"></div>
<div class="row between" style="margin-top:14px"><button class="btn" onclick="checkAnswer()">Check answer</button><button class="btn ghost" onclick="showHint()">Hint</button></div><div id="feedback"></div><div id="hint" class="hint"></div></div>
<div class="progressbar"><span style="width:${total/lessons.length*100}%"></span></div><div class="small">Completed: ${total} · Mistakes: ${saved.mistakes}</div>`;
$("#answer").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();checkAnswer()}});}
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
function checkAnswer(){let val=$("#answer").textContent.trim();if(!val)return;let item=lessons[idx],accepted=[item[1],...item.slice(4),...(extraAccepted[idx]||[])].map(norm);let fb=$("#feedback");if(accepted.includes(norm(val))){if(!saved.done.includes(idx)){saved.done.push(idx);persist()}fb.className="feedback good";fb.innerHTML=`<strong>✓ Well done!</strong><br>One natural version: ${item[1]}<div class="row" style="margin-top:12px"><button class="btn" onclick="nextSentence()">Next sentence →</button><button class="btn secondary" onclick="home()">Lesson menu</button></div>`;headerStats();}else{if(!wrongRecorded){saved.mistakes++;wrongRecorded=true;persist()}fb.className="feedback bad";fb.innerHTML=`<strong>Not quite. Try again.</strong><br>${answerDiagnostic(val,item)}`;$("#answer").focus();}}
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
const data=[
{key:"present",name:"Present Simple",q:'<span class="grammar-aux">Do</span> I / you / we / they play?<br><span class="grammar-aux">Does</span> he / she / it play?',a:'I / you / we / they play<br>He / she / it play<span class="grammar-aux">s</span>',n:'I / you / we / they <span class="grammar-aux">don\'t</span> play<br>He / she / it <span class="grammar-aux">doesn\'t</span> play'},
{key:"past",name:"Past Simple",q:'<span class="grammar-aux">Did</span> + subject + V1?',a:'Subject + V2',n:'Subject + <span class="grammar-aux">didn\'t</span> + V1'},
{key:"future",name:"Future Simple",q:'<span class="grammar-aux">Will</span> + subject + V1?',a:'Subject + <span class="grammar-aux">will</span> + V1',n:'Subject + <span class="grammar-aux">won\'t</span> + V1'}];
const type=currentType==="question"?"q":currentType==="negative"?"n":"a";
const rows=data.map(t=>'<tr><th class="hint-tense">'+t.name+'</th>'+[['q',t.q],['a',t.a],['n',t.n]].map(([k,v])=>'<td class="'+(t.key===currentTense&&k===type?'active':'')+'">'+v+'</td>').join('')+'</tr>').join('');
$("#hint").innerHTML='<div class="hint-master-wrap"><table class="hint-master"><thead><tr><th>Tense</th><th>Question</th><th>Affirmative</th><th>Negative</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="grammar-note">V1 = base form. V2 = past form. After do / does / did / will, use V1. In Present Simple affirmative sentences, add -s to the verb with he / she / it.</p>';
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
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });
      await registration.update();
    } catch (error) {
      console.error("Service worker registration/update failed:", error);
    }
  });
}
