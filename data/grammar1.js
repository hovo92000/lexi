window.GRAMMAR1 = [
  {
    id: "to-be",
    lvl: "A1",
    title: "To be (am / is / are)",
    sub: "Глагол «быть»",
    html: `
<p>В русском языке мы часто пропускаем глагол «быть»: «Я врач», «Он дома». В английском так нельзя — в каждом таком предложении нужен глагол <b>to be</b> в форме <b>am / is / are</b>.</p>
<h3>Когда используем</h3>
<ul>
<li>кто ты / что это: <i>I am a teacher.</i></li>
<li>где кто-то находится: <i>She is at home.</i></li>
<li>возраст, состояние, качество: <i>I am 30. We are tired. It is cold.</i></li>
</ul>
<h3>Форма</h3>
<table class="g">
<tr><th></th><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
<tr><td>I</td><td>I am (I'm)</td><td>I am not (I'm not)</td><td>Am I?</td></tr>
<tr><td>he / she / it</td><td>is ('s)</td><td>is not (isn't)</td><td>Is he?</td></tr>
<tr><td>you / we / they</td><td>are ('re)</td><td>are not (aren't)</td><td>Are you?</td></tr>
</table>
<div class="rule">Вопрос: <b>Am / Is / Are</b> + подлежащее + ...?<br>Краткий ответ: Yes, I <b>am</b>. / No, she <b>isn't</b>.</div>
<h3>Примеры</h3>
<div class="eg"><b>I am from Armenia.</b><span>Я из Армении.</span></div>
<div class="eg"><b>My brother is a doctor.</b><span>Мой брат — врач.</span></div>
<div class="eg"><b>We are hungry.</b><span>Мы голодны.</span></div>
<div class="eg"><b>The keys aren't on the table.</b><span>Ключей нет на столе.</span></div>
<div class="eg"><b>Is it expensive?</b><span>Это дорого?</span></div>
<div class="eg"><b>Are your parents at home? — Yes, they are.</b><span>Твои родители дома? — Да.</span></div>
<div class="tip">⚠️ Не пропускай глагол: <s>She very nice</s>, <s>I hungry</s> — правильно <b>She is very nice</b>, <b>I am hungry</b>.</div>
<div class="tip">⚠️ Возраст — тоже с to be: <s>I have 25 years</s> — правильно <b>I am 25</b> (или <b>I am 25 years old</b>).</div>
<div class="tip">⚠️ В кратком положительном ответе не сокращаем: <s>Yes, I'm.</s> — правильно <b>Yes, I am.</b></div>
`,
    ex: [
      { q: "I ___ a student.", o: ["are","am","is"], a: 1, e: "С I всегда am." },
      { q: "My sister ___ 20 years old.", o: ["has","are","am","is"], a: 3, e: "Возраст выражаем глаголом to be; sister = she → is." },
      { q: "We ___ from Yerevan.", o: ["am","are","is"], a: 1, e: "С we используем are." },
      { q: "___ your brother at work?", o: ["Are","Am","Is","Does"], a: 2, e: "Brother = he → вопрос начинается с Is." },
      { q: "They ___ not at home now.", o: ["are","am","is"], a: 0, e: "They → are; отрицание: are not (aren't)." },
      { q: "Выбери правильное предложение.", o: ["She is very beautiful.","She be very beautiful.","She are very beautiful.","She very beautiful."], a: 0, e: "Глагол to be нельзя пропускать; she → is." },
      { q: "It ___ cold today.", o: ["is","am","are"], a: 0, e: "It → is. Погоду описываем через It is." },
      { q: "Are you tired? — Yes, I ___.", o: ["'m","are","am","is"], a: 2, e: "В кратком положительном ответе не сокращаем: Yes, I am." },
      { q: "The children ___ in the garden.", o: ["am","is","are"], a: 2, e: "Children — множественное число (they) → are." },
      { q: "This book ___ interesting. I don't like it.", o: ["am not","is","aren't","isn't"], a: 3, e: "По смыслу нужно отрицание; book = it → isn't." }
    ]
  },
  {
    id: "articles",
    lvl: "A1",
    title: "Articles: a / an / the",
    sub: "Артикли",
    html: `
<p>В русском и армянском нет артиклей в таком виде, поэтому это одна из самых частых ошибок. Артикль — маленькое слово перед существительным, которое показывает: предмет «какой-то, один из многих» или «конкретный, тот самый».</p>
<h3>A / An — «какой-то, один»</h3>
<p>Используем с <b>исчисляемым</b> существительным в <b>единственном</b> числе, когда говорим о нём впервые или о профессии.</p>
<div class="rule"><b>a</b> + согласный звук: a book, a university<br><b>an</b> + гласный звук: an apple, an hour</div>
<p>Важен <i>звук</i>, а не буква: <i>a university</i> (звук [ju]), <i>an hour</i> (h не читается).</p>
<h3>The — «тот самый»</h3>
<ul>
<li>предмет уже упоминался или понятно, о каком речь: <i>Close the door.</i></li>
<li>единственный в мире: <i>the sun, the moon, the sky</i></li>
<li>с превосходной степенью: <i>the best</i></li>
</ul>
<h3>Без артикля</h3>
<p>Множественное и неисчисляемое в общем смысле, имена, большинство стран и городов, приёмы пищи: <i>I like cats. Water is important. I live in Armenia.</i></p>
<h3>Примеры</h3>
<div class="eg"><b>I have a dog. The dog is very friendly.</b><span>У меня есть собака. Эта собака очень дружелюбная.</span></div>
<div class="eg"><b>She is an engineer.</b><span>Она инженер.</span></div>
<div class="eg"><b>Can you open the window?</b><span>Можешь открыть окно? (конкретное, в этой комнате)</span></div>
<div class="eg"><b>The sun is hot.</b><span>Солнце горячее.</span></div>
<div class="eg"><b>I love music.</b><span>Я люблю музыку (вообще).</span></div>
<div class="eg"><b>We had dinner at home.</b><span>Мы поужинали дома.</span></div>
<div class="tip">⚠️ С профессией артикль обязателен: <s>I am teacher</s> — правильно <b>I am a teacher</b>.</div>
<div class="tip">⚠️ Не ставь the, когда говоришь «вообще»: <s>The life is beautiful</s> — правильно <b>Life is beautiful</b>.</div>
`,
    ex: [
      { q: "My father is ___ engineer.", o: ["a","the","—","an"], a: 3, e: "Профессия → a/an; engineer начинается с гласного звука → an." },
      { q: "I bought ___ new phone yesterday.", o: ["a","an","the"], a: 0, e: "Упоминаем впервые, «какой-то» телефон, согласный звук → a." },
      { q: "___ moon is beautiful tonight.", o: ["An","—","A","The"], a: 3, e: "Луна одна → the." },
      { q: "She is studying at ___ university.", o: ["the","a","an"], a: 1, e: "University начинается со звука [ju] (согласный) → a." },
      { q: "I'll be back in ___ hour.", o: ["an","a","the"], a: 0, e: "Буква h не читается, звук гласный → an hour." },
      { q: "Выбери правильное предложение.", o: ["I like coffee.","I like a coffee in general.","I like the coffee in general.","I like an coffee."], a: 0, e: "Неисчисляемое в общем смысле — без артикля." },
      { q: "I have a cat and a dog. ___ cat is black.", o: ["A","—","The"], a: 2, e: "Кошку уже упомянули → the cat." },
      { q: "Please close ___ door.", o: ["an","the","a"], a: 1, e: "Понятно, какая дверь — та, что в этой комнате → the." },
      { q: "My brother lives in ___ Russia.", o: ["the","—","a"], a: 1, e: "С названиями большинства стран артикль не нужен." },
      { q: "This is ___ best day of my life!", o: ["an","the","—","a"], a: 1, e: "Превосходная степень всегда с the." }
    ]
  },
  {
    id: "plural-nouns",
    lvl: "A1",
    title: "Plural nouns",
    sub: "Множественное число существительных",
    html: `
<p>Чтобы сказать «много» предметов, к существительному обычно добавляют <b>-s</b>. Но есть несколько правил написания и группа исключений, которые нужно запомнить.</p>
<h3>Основные правила</h3>
<table class="g">
<tr><th>Правило</th><th>Пример</th></tr>
<tr><td>большинство слов: + s</td><td>book → books, car → cars</td></tr>
<tr><td>-s, -ss, -sh, -ch, -x, -o: + es</td><td>bus → buses, box → boxes, watch → watches, tomato → tomatoes</td></tr>
<tr><td>согласная + y → ies</td><td>city → cities, baby → babies</td></tr>
<tr><td>гласная + y: + s</td><td>day → days, boy → boys</td></tr>
<tr><td>-f / -fe → ves</td><td>knife → knives, wife → wives, leaf → leaves</td></tr>
</table>
<h3>Исключения (запомни!)</h3>
<table class="g">
<tr><th>Единственное</th><th>Множественное</th></tr>
<tr><td>man / woman</td><td>men / women</td></tr>
<tr><td>child</td><td>children</td></tr>
<tr><td>person</td><td>people</td></tr>
<tr><td>foot / tooth</td><td>feet / teeth</td></tr>
<tr><td>mouse</td><td>mice</td></tr>
<tr><td>fish / sheep</td><td>fish / sheep (не меняются)</td></tr>
</table>
<h3>Примеры</h3>
<div class="eg"><b>I have two brothers.</b><span>У меня два брата.</span></div>
<div class="eg"><b>There are many people here.</b><span>Здесь много людей.</span></div>
<div class="eg"><b>The children are sleeping.</b><span>Дети спят.</span></div>
<div class="eg"><b>Brush your teeth!</b><span>Почисти зубы!</span></div>
<div class="eg"><b>We visited three cities.</b><span>Мы посетили три города.</span></div>
<div class="tip">⚠️ People — уже множественное число: <s>peoples are</s>, <s>people is</s> — правильно <b>people are</b>.</div>
<div class="tip">⚠️ После числа больше одного всегда множественное: <s>five year</s> — правильно <b>five years</b>. Слова <b>news</b>, <b>advice</b>, <b>information</b> не имеют формы на -s.</div>
`,
    ex: [
      { q: "I have three ___.", o: ["children","childrens","childs","child"], a: 0, e: "Child → children (исключение)." },
      { q: "There are two ___ on the table.", o: ["box","boxs","boxes"], a: 2, e: "После -x добавляем -es." },
      { q: "London and Paris are big ___.", o: ["cityes","citys","cities"], a: 2, e: "Согласная + y → ies." },
      { q: "We need four ___ for the salad.", o: ["tomatoes","tomatos","tomato"], a: 0, e: "Tomato → tomatoes (+es)." },
      { q: "Many ___ live in this building.", o: ["persons","people","peoplees","peoples"], a: 1, e: "Обычное множественное от person — people." },
      { q: "My ___ hurt after the long walk.", o: ["feets","feet","foots","foot"], a: 1, e: "Foot → feet (исключение)." },
      { q: "Be careful with those ___!", o: ["knife","knifes","knives"], a: 2, e: "-fe → ves: knife → knives." },
      { q: "Выбери правильное предложение.", o: ["I have two keys.","I have two keyes.","I have two keies.","I have two key."], a: 0, e: "Гласная + y: просто + s → keys." },
      { q: "The ___ are in the kitchen.", o: ["womans","woman","women"], a: 2, e: "Woman → women (исключение)." },
      { q: "I caught five ___ yesterday.", o: ["fishes","fish","fishs"], a: 1, e: "Fish обычно не меняется во множественном числе." }
    ]
  },
  {
    id: "present-simple",
    lvl: "A1",
    title: "Present Simple",
    sub: "Настоящее простое время",
    html: `
<p><b>Present Simple</b> описывает то, что происходит <b>регулярно, обычно, всегда</b>, а также факты и привычки. Не «сейчас, в этот момент», а «вообще».</p>
<h3>Когда используем</h3>
<ul>
<li>привычки и рутина: <i>I get up at 7.</i></li>
<li>факты: <i>Water boils at 100 degrees.</i></li>
<li>постоянные ситуации: <i>She lives in Gyumri.</i></li>
<li>расписания: <i>The train leaves at 9.</i></li>
</ul>
<h3>Форма</h3>
<div class="rule">I / you / we / they + <b>V</b><br>he / she / it + <b>V-s</b> (works, goes, watches, studies)</div>
<div class="rule">Отрицание: I / you / we / they + <b>don't</b> + V<br>he / she / it + <b>doesn't</b> + V (без -s!)</div>
<div class="rule">Вопрос: <b>Do</b> / <b>Does</b> + подлежащее + V?<br>Do you work? — Yes, I do. / Does he work? — No, he doesn't.</div>
<p>Написание: go → goes, do → does, watch → watches, study → studies, have → <b>has</b>.</p>
<h3>Примеры</h3>
<div class="eg"><b>I work in an office.</b><span>Я работаю в офисе.</span></div>
<div class="eg"><b>My mother cooks every day.</b><span>Мама готовит каждый день.</span></div>
<div class="eg"><b>He doesn't drink coffee.</b><span>Он не пьёт кофе.</span></div>
<div class="eg"><b>Do you speak English?</b><span>Ты говоришь по-английски?</span></div>
<div class="eg"><b>Where does she live?</b><span>Где она живёт?</span></div>
<div class="eg"><b>We usually watch films on Fridays.</b><span>Обычно мы смотрим фильмы по пятницам.</span></div>
<p><b>Слова-сигналы:</b> always, usually, often, sometimes, never, every day/week, on Mondays, once a week.</p>
<div class="tip">⚠️ Не теряй -s: <s>He work</s> — правильно <b>He works</b>.</div>
<div class="tip">⚠️ После does/doesn't глагол без -s: <s>Does she likes?</s>, <s>She doesn't likes</s> — правильно <b>Does she like?</b>, <b>She doesn't like</b>.</div>
`,
    ex: [
      { q: "She ___ to work every day.", o: ["goes","gone","going","go"], a: 0, e: "С he/she/it добавляем -s: goes." },
      { q: "I ___ coffee in the morning.", o: ["drinks","am drink","drink"], a: 2, e: "С I глагол без -s." },
      { q: "My brother ___ English very well.", o: ["is speak","speaking","speaks","speak"], a: 2, e: "Brother = he → speaks." },
      { q: "They ___ like fish.", o: ["don't","aren't","isn't","doesn't"], a: 0, e: "Отрицание с they: don't + V." },
      { q: "___ your father work in a bank?", o: ["Does","Do","Is"], a: 0, e: "Father = he → вопрос с Does." },
      { q: "He doesn't ___ meat.", o: ["eats","eating","eat"], a: 2, e: "После doesn't глагол без -s." },
      { q: "Выбери правильное предложение.", o: ["Where does she lives?","Where do she live?","Where does she live?","Where she lives?"], a: 2, e: "Вопрос: Where + does + she + live (без -s)." },
      { q: "My son ___ hard for his exams.", o: ["studies","study","studys"], a: 0, e: "Согласная + y → ies: studies." },
      { q: "Water ___ at 100 degrees.", o: ["boil","boils","is boil"], a: 1, e: "Факт → Present Simple; water = it → boils." },
      { q: "Ani ___ two children.", o: ["has","is have","haves","have"], a: 0, e: "Have с he/she/it → has." }
    ]
  },
  {
    id: "present-continuous",
    lvl: "A1",
    title: "Present Continuous",
    sub: "Настоящее длительное время",
    html: `
<p><b>Present Continuous</b> показывает действие, которое происходит <b>прямо сейчас</b> или в текущий период, а также запланированное на ближайшее будущее.</p>
<h3>Когда используем</h3>
<ul>
<li>действие в момент речи: <i>I'm reading now.</i></li>
<li>временная ситуация: <i>She's living with her parents this month.</i></li>
<li>планы, о которых уже договорились: <i>We're meeting Anna tomorrow.</i></li>
</ul>
<h3>Форма</h3>
<div class="rule"><b>am / is / are</b> + <b>V-ing</b><br>I am working. She is working. They are working.</div>
<div class="rule">Отрицание: I'm <b>not</b> working. He <b>isn't</b> working.<br>Вопрос: <b>Are</b> you working? <b>Is</b> he working?</div>
<p>Написание -ing: make → making (e выпадает), run → running, sit → sitting (удвоение), lie → lying.</p>
<h3>Present Simple или Continuous?</h3>
<table class="g">
<tr><th>Present Simple — обычно</th><th>Present Continuous — сейчас</th></tr>
<tr><td>I work in a bank.</td><td>I'm working from home today.</td></tr>
<tr><td>He usually drives to work.</td><td>He's walking today.</td></tr>
</table>
<h3>Примеры</h3>
<div class="eg"><b>Look! It's raining.</b><span>Смотри! Идёт дождь.</span></div>
<div class="eg"><b>What are you doing?</b><span>Что ты делаешь?</span></div>
<div class="eg"><b>The kids are playing outside.</b><span>Дети играют на улице.</span></div>
<div class="eg"><b>I'm not watching TV, you can turn it off.</b><span>Я не смотрю телевизор, можешь выключить.</span></div>
<div class="eg"><b>We're flying to Moscow on Sunday.</b><span>В воскресенье мы летим в Москву.</span></div>
<p><b>Слова-сигналы:</b> now, right now, at the moment, today, this week, Look!, Listen!</p>
<div class="tip">⚠️ Не забывай am/is/are: <s>I working</s> — правильно <b>I am working</b>.</div>
<div class="tip">⚠️ Глаголы состояния (know, like, love, want, need, understand) обычно не ставятся в Continuous: <s>I am knowing</s> — правильно <b>I know</b>.</div>
`,
    ex: [
      { q: "Be quiet! The baby ___.", o: ["sleeps","sleeping","is sleeping","sleep"], a: 2, e: "Действие прямо сейчас → is sleeping." },
      { q: "I ___ dinner at the moment.", o: ["cooking","am cooking","cook"], a: 1, e: "At the moment → Present Continuous: am cooking." },
      { q: "What ___ you doing now?", o: ["is","are","does","do"], a: 1, e: "You → are; вопрос: are you doing." },
      { q: "Look! It ___.", o: ["snows","snowing","is snowing"], a: 2, e: "Look! — сигнал действия в момент речи." },
      { q: "She ___ TV right now, she's reading.", o: ["not watching","isn't watching","doesn't watch","aren't watching"], a: 1, e: "Right now + she → isn't watching." },
      { q: "Выбери правильное предложение.", o: ["I know the answer.","I am know the answer.","I am knowing the answer.","I knowing the answer."], a: 0, e: "Know — глагол состояния, в Continuous не используется." },
      { q: "They ___ in the park now.", o: ["running","run","are running","are runing"], a: 2, e: "Run → running (удвоение n)." },
      { q: "My dad usually ___ to work, but today he's taking the bus.", o: ["is driving","drives","drive"], a: 1, e: "Usually → обычное действие → Present Simple." },
      { q: "We ___ my grandmother tomorrow. It's all planned.", o: ["visit","visits","are visiting"], a: 2, e: "Запланированное на ближайшее будущее → Present Continuous." },
      { q: "Why ___ you laughing?", o: ["are","is","do"], a: 0, e: "Present Continuous с you → are." }
    ]
  },
  {
    id: "there-is-are",
    lvl: "A1",
    title: "There is / There are",
    sub: "Есть, находится, имеется",
    html: `
<p>Конструкция <b>there is / there are</b> сообщает, что где-то <b>что-то есть / находится</b>. По-русски мы начинаем с места: «В комнате есть стол». По-английски начинаем с <b>there is</b>, а место ставим в конец.</p>
<h3>Форма</h3>
<div class="rule"><b>There is</b> (there's) + единственное / неисчисляемое<br><b>There are</b> + множественное</div>
<table class="g">
<tr><th></th><th>Единственное</th><th>Множественное</th></tr>
<tr><td>+</td><td>There is a bank near here.</td><td>There are two banks.</td></tr>
<tr><td>−</td><td>There isn't a bank.</td><td>There aren't any banks.</td></tr>
<tr><td>?</td><td>Is there a bank? — Yes, there is.</td><td>Are there any banks? — No, there aren't.</td></tr>
</table>
<p>В прошедшем: <b>there was / there were</b>.</p>
<h3>Примеры</h3>
<div class="eg"><b>There is a cat on the sofa.</b><span>На диване (сидит) кошка.</span></div>
<div class="eg"><b>There are five people in my family.</b><span>В моей семье пять человек.</span></div>
<div class="eg"><b>There's some milk in the fridge.</b><span>В холодильнике есть молоко.</span></div>
<div class="eg"><b>Is there a pharmacy near here?</b><span>Здесь поблизости есть аптека?</span></div>
<div class="eg"><b>There aren't any chairs in the room.</b><span>В комнате нет стульев.</span></div>
<div class="eg"><b>There were a lot of people at the party.</b><span>На вечеринке было много людей.</span></div>
<p><b>There is</b> vs <b>it is</b>: there is — сообщаем о наличии; it is — описываем уже известный предмет. <i>There's a car outside. It's red.</i></p>
<div class="tip">⚠️ Не переводи дословно: <s>In my room is a bed</s> или <s>In my room have a bed</s> — правильно <b>There is a bed in my room</b>.</div>
<div class="tip">⚠️ Следи за числом: <s>There is many books</s> — правильно <b>There are many books</b>.</div>
`,
    ex: [
      { q: "___ a supermarket near my house.", o: ["Have","It is","There is","There are"], a: 2, e: "Один супермаркет → There is." },
      { q: "There ___ three bedrooms in our flat.", o: ["is","are","be"], a: 1, e: "Множественное (bedrooms) → are." },
      { q: "___ any eggs in the fridge?", o: ["Are there","There are","Is there"], a: 0, e: "Вопрос во множественном: Are there any...?" },
      { q: "There ___ any water in the bottle.", o: ["isn't","aren't","don't"], a: 0, e: "Water — неисчисляемое → isn't." },
      { q: "Выбери правильное предложение.", o: ["There is a lake in the park.","It is a lake in the park.","In the park have a lake.","In the park is a lake."], a: 0, e: "О наличии чего-то где-то говорим There is ... + место." },
      { q: "Is there a bus stop here? — Yes, ___.", o: ["there are","it is","is","there is"], a: 3, e: "Краткий ответ: Yes, there is." },
      { q: "There ___ a lot of people at the concert yesterday.", o: ["was","are","were"], a: 2, e: "Прошлое + множественное (people) → were." },
      { q: "There's a new café on our street. ___ very cozy.", o: ["Its","It's","There's"], a: 1, e: "Описываем уже упомянутое кафе → It's." },
      { q: "There ___ a pen and two notebooks on the desk.", o: ["be","is","are"], a: 1, e: "Глагол согласуется с первым существительным: a pen → is." }
    ]
  },
  {
    id: "pronouns-possessives",
    lvl: "A1",
    title: "Pronouns & possessives",
    sub: "Местоимения: I / me / my / mine",
    html: `
<p>В английском у каждого местоимения четыре формы. Важно понять, <b>какую роль</b> слово играет в предложении.</p>
<table class="g">
<tr><th>Кто? (подлежащее)</th><th>Кого? Кому? (объект)</th><th>Чей? + сущ.</th><th>Чей? (без сущ.)</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr>
</table>
<div class="rule"><b>I</b> love <b>her</b>. — подлежащее + глагол + объект<br>This is <b>my</b> bag. = This bag is <b>mine</b>.</div>
<h3>Примеры</h3>
<div class="eg"><b>She called me yesterday.</b><span>Она позвонила мне вчера.</span></div>
<div class="eg"><b>Can you help us?</b><span>Можешь нам помочь?</span></div>
<div class="eg"><b>Their house is big, but ours is small.</b><span>Их дом большой, а наш маленький.</span></div>
<div class="eg"><b>Is this phone yours? — No, it's his.</b><span>Это твой телефон? — Нет, его.</span></div>
<div class="eg"><b>The dog is eating its food.</b><span>Собака ест свою еду.</span></div>
<div class="eg"><b>I washed my car.</b><span>Я помыл свою машину.</span></div>
<h3>Нет слова «свой»</h3>
<p>Русское «свой» переводится по лицу: <i>I love my mom. He loves his mom. They love their mom.</i></p>
<div class="tip">⚠️ После глагола и предлога — объектная форма: <s>Give it to I</s>, <s>between you and I</s> — правильно <b>Give it to me</b>, <b>between you and me</b>.</div>
<div class="tip">⚠️ <b>its</b> (его/её — принадлежность) ≠ <b>it's</b> (= it is). И помни: his — про мужчину, her — про женщину: <s>My sister and his husband</s> — правильно <b>my sister and her husband</b>.</div>
`,
    ex: [
      { q: "Can you help ___?", o: ["I","mine","my","me"], a: 3, e: "После глагола нужна объектная форма → me." },
      { q: "This is Anna and ___ husband.", o: ["his","she","her","hers"], a: 2, e: "Муж Анны → her husband." },
      { q: "Is this bag ___? — Yes, it's mine.", o: ["yours","you","your"], a: 0, e: "Без существительного после → yours." },
      { q: "___ live in Yerevan.", o: ["We","Our","Us"], a: 0, e: "Подлежащее → we." },
      { q: "I don't know these people. Do you know ___?", o: ["them","they","their"], a: 0, e: "Объект после глагола → them." },
      { q: "The cat is playing with ___ toy.", o: ["his","it's","its"], a: 2, e: "Принадлежность → its (без апострофа)." },
      { q: "Выбери правильное предложение.", o: ["This car is us.","This car is our.","This is ours car.","This car is ours."], a: 3, e: "Без существительного после → ours." },
      { q: "My brother loves ___ job.", o: ["him","her","his","my"], a: 2, e: "«Свою» работу брата → his job." },
      { q: "Between you and ___, I don't like him.", o: ["me","I","my"], a: 0, e: "После предлога between → me." },
      { q: "They sold ___ old car last year.", o: ["them","their","theirs"], a: 1, e: "Перед существительным → their." }
    ]
  },
  {
    id: "can-cant",
    lvl: "A1",
    title: "Can / can't",
    sub: "Мочь, уметь",
    html: `
<p><b>Can</b> — модальный глагол. Он переводится как «могу / умею / можно» и не меняется по лицам.</p>
<h3>Когда используем</h3>
<ul>
<li>умение: <i>I can swim.</i> — Я умею плавать.</li>
<li>возможность: <i>You can buy tickets online.</i></li>
<li>разрешение: <i>Can I sit here?</i> — Можно здесь сесть?</li>
<li>просьба: <i>Can you help me?</i> (вежливее — <i>Could you help me?</i>)</li>
</ul>
<h3>Форма</h3>
<div class="rule">Подлежащее + <b>can</b> + V (без to, без -s)<br>Отрицание: <b>can't</b> / cannot + V<br>Вопрос: <b>Can</b> + подлежащее + V?</div>
<table class="g">
<tr><th>+</th><th>−</th><th>?</th></tr>
<tr><td>She can drive.</td><td>She can't drive.</td><td>Can she drive? — Yes, she can.</td></tr>
</table>
<p>В прошлом: <b>could / couldn't</b>: <i>I couldn't sleep last night.</i></p>
<h3>Примеры</h3>
<div class="eg"><b>My son can play the piano.</b><span>Мой сын умеет играть на пианино.</span></div>
<div class="eg"><b>I can't hear you.</b><span>Я тебя не слышу.</span></div>
<div class="eg"><b>Can you speak Armenian?</b><span>Ты говоришь по-армянски?</span></div>
<div class="eg"><b>You can't park here.</b><span>Здесь нельзя парковаться.</span></div>
<div class="eg"><b>Can I pay by card?</b><span>Можно оплатить картой?</span></div>
<div class="eg"><b>When I was five, I could read.</b><span>Когда мне было пять, я умел читать.</span></div>
<div class="tip">⚠️ После can — глагол без to и без -s: <s>He can to swim</s>, <s>She can speaks</s> — правильно <b>He can swim</b>, <b>She can speak</b>.</div>
<div class="tip">⚠️ Вопрос без do: <s>Do you can help me?</s> — правильно <b>Can you help me?</b></div>
`,
    ex: [
      { q: "My grandmother ___ speak three languages.", o: ["can","can to","cans"], a: 0, e: "Can не меняется по лицам и не требует to." },
      { q: "I can ___ very fast.", o: ["runs","run","running","to run"], a: 1, e: "После can — инфинитив без to." },
      { q: "___ you help me with this bag?", o: ["Do","Does","Can","Are"], a: 2, e: "Просьба: Can you...? Do с can не используется." },
      { q: "Sorry, I ___ come tomorrow. I'm busy.", o: ["can't","don't can","can"], a: 0, e: "По смыслу «не могу» → can't." },
      { q: "Выбери правильное предложение.", o: ["She cans sing well.","She can sings well.","She can to sing well.","She can sing well."], a: 3, e: "Can + V без изменений." },
      { q: "Can your brother drive? — No, he ___.", o: ["isn't","can't","doesn't"], a: 1, e: "Краткий ответ повторяет модальный глагол: No, he can't." },
      { q: "When I was a child, I ___ climb trees.", o: ["can to","can","could"], a: 2, e: "Умение в прошлом → could." },
      { q: "You ___ smoke here. It's not allowed.", o: ["can","could","can't"], a: 2, e: "Запрет → can't." },
      { q: "___ I open the window? It's hot.", o: ["Can","Do","Am"], a: 0, e: "Просьба о разрешении → Can I...?" }
    ]
  },
  {
    id: "past-simple",
    lvl: "A2",
    title: "Past Simple",
    sub: "Прошедшее простое время",
    html: `
<p><b>Past Simple</b> описывает <b>законченное действие в прошлом</b>, когда понятно, когда оно произошло (вчера, в 2020 году, неделю назад).</p>
<h3>Форма</h3>
<div class="rule">Правильные глаголы: V + <b>-ed</b> (work → worked, live → lived, study → studied, stop → stopped)<br>Неправильные: особая форма (go → <b>went</b>, see → <b>saw</b>)</div>
<div class="rule">Отрицание: <b>didn't</b> + V (начальная форма)<br>Вопрос: <b>Did</b> + подлежащее + V?</div>
<p>Форма одинакова для всех лиц: I/he/they worked. Исключение — to be: <b>was</b> (I, he, she, it) / <b>were</b> (you, we, they).</p>
<h3>30 частых неправильных глаголов</h3>
<table class="g">
<tr><th>V</th><th>Past</th><th>Перевод</th><th>V</th><th>Past</th><th>Перевод</th></tr>
<tr><td>be</td><td>was/were</td><td>быть</td><td>buy</td><td>bought</td><td>покупать</td></tr>
<tr><td>begin</td><td>began</td><td>начинать</td><td>bring</td><td>brought</td><td>приносить</td></tr>
<tr><td>come</td><td>came</td><td>приходить</td><td>do</td><td>did</td><td>делать</td></tr>
<tr><td>drink</td><td>drank</td><td>пить</td><td>drive</td><td>drove</td><td>водить</td></tr>
<tr><td>eat</td><td>ate</td><td>есть</td><td>feel</td><td>felt</td><td>чувствовать</td></tr>
<tr><td>find</td><td>found</td><td>находить</td><td>forget</td><td>forgot</td><td>забывать</td></tr>
<tr><td>get</td><td>got</td><td>получать</td><td>give</td><td>gave</td><td>давать</td></tr>
<tr><td>go</td><td>went</td><td>идти, ехать</td><td>have</td><td>had</td><td>иметь</td></tr>
<tr><td>know</td><td>knew</td><td>знать</td><td>leave</td><td>left</td><td>уходить</td></tr>
<tr><td>make</td><td>made</td><td>делать</td><td>meet</td><td>met</td><td>встречать</td></tr>
<tr><td>pay</td><td>paid</td><td>платить</td><td>put</td><td>put</td><td>класть</td></tr>
<tr><td>read</td><td>read [red]</td><td>читать</td><td>say</td><td>said</td><td>сказать</td></tr>
<tr><td>see</td><td>saw</td><td>видеть</td><td>sleep</td><td>slept</td><td>спать</td></tr>
<tr><td>speak</td><td>spoke</td><td>говорить</td><td>take</td><td>took</td><td>брать</td></tr>
<tr><td>tell</td><td>told</td><td>рассказать</td><td>think</td><td>thought</td><td>думать</td></tr>
<tr><td>write</td><td>wrote</td><td>писать</td><td>lose</td><td>lost</td><td>терять</td></tr>
</table>
<h3>Примеры</h3>
<div class="eg"><b>I visited my parents last weekend.</b><span>Я навестил родителей в прошлые выходные.</span></div>
<div class="eg"><b>We went to Dilijan in July.</b><span>В июле мы ездили в Дилижан.</span></div>
<div class="eg"><b>She didn't call me yesterday.</b><span>Она не позвонила мне вчера.</span></div>
<div class="eg"><b>Did you see the match?</b><span>Ты видел матч?</span></div>
<div class="eg"><b>What did he say?</b><span>Что он сказал?</span></div>
<div class="eg"><b>I was tired, so I slept all day.</b><span>Я устал, поэтому проспал весь день.</span></div>
<p><b>Слова-сигналы:</b> yesterday, last week/year, ago, in 2019, when I was a child.</p>
<div class="tip">⚠️ После did / didn't — начальная форма: <s>Did you went?</s>, <s>I didn't saw</s> — правильно <b>Did you go?</b>, <b>I didn't see</b>.</div>
<div class="tip">⚠️ «Назад» — <b>ago</b> ставится после периода: <s>before two days</s> — правильно <b>two days ago</b>.</div>
`,
    ex: [
      { q: "We ___ to the cinema last night.", o: ["went","goed","gone","go"], a: 0, e: "Go — неправильный глагол: went." },
      { q: "I ___ my keys yesterday.", o: ["lost","lose","losed"], a: 0, e: "Lose → lost (неправильный глагол)." },
      { q: "Did you ___ the email?", o: ["sends","sent","send"], a: 2, e: "После did — начальная форма глагола." },
      { q: "She ___ English at school.", o: ["studies","studied","studyed"], a: 1, e: "Согласная + y → ied: studied." },
      { q: "They ___ at home yesterday evening.", o: ["were","was","did","are"], a: 0, e: "To be в прошлом с they → were." },
      { q: "Выбери правильное предложение.", o: ["I didn't see him.","I not saw him.","I didn't saw him.","I don't saw him."], a: 0, e: "Отрицание: didn't + начальная форма." },
      { q: "I moved to Moscow five years ___.", o: ["later","last","ago","before"], a: 2, e: "«Пять лет назад» → five years ago." },
      { q: "What ___ you buy at the market?", o: ["did","do","was"], a: 0, e: "Прошлое: вопрос с did." },
      { q: "He ___ me a beautiful story.", o: ["told","telled","said"], a: 0, e: "Tell → told. Said не используется с объектом me без to." },
      { q: "The train ___ at 7 and arrived at 10.", o: ["left","leave","lefted","leaved"], a: 0, e: "Leave → left (неправильный)." }
    ]
  },
  {
    id: "will-going-to",
    lvl: "A2",
    title: "Future: will vs going to",
    sub: "Будущее время: will или going to",
    html: `
<p>В английском есть два основных способа говорить о будущем. Выбор зависит от того, <b>когда принято решение</b> и на чём основан прогноз.</p>
<h3>Will</h3>
<div class="rule">Подлежащее + <b>will</b> ('ll) + V<br>Отрицание: <b>won't</b> + V. Вопрос: <b>Will</b> you + V?</div>
<ul>
<li>решение <b>в момент речи</b>: <i>It's cold. I'll close the window.</i></li>
<li>обещания, предложения, просьбы: <i>I'll help you. Will you marry me?</i></li>
<li>мнение, предположение (I think, probably): <i>I think she'll win.</i></li>
</ul>
<h3>Be going to</h3>
<div class="rule">Подлежащее + <b>am / is / are going to</b> + V<br>Отрицание: I'm not going to... Вопрос: Are you going to...?</div>
<ul>
<li>план, намерение, <b>решённое заранее</b>: <i>I'm going to buy a car next year.</i></li>
<li>прогноз по <b>видимым признакам</b>: <i>Look at those clouds! It's going to rain.</i></li>
</ul>
<table class="g">
<tr><th>Will</th><th>Going to</th></tr>
<tr><td>Решил сейчас: <i>The phone is ringing. — I'll answer it.</i></td><td>Решил раньше: <i>I'm going to call my mom tonight.</i></td></tr>
<tr><td>Мнение: <i>I think it will be a good film.</i></td><td>Факт перед глазами: <i>Careful! You're going to fall!</i></td></tr>
</table>
<h3>Примеры</h3>
<div class="eg"><b>I'll call you later.</b><span>Я позвоню тебе позже.</span></div>
<div class="eg"><b>Don't worry, I won't tell anyone.</b><span>Не волнуйся, я никому не скажу.</span></div>
<div class="eg"><b>We're going to visit Sevan this summer.</b><span>Этим летом мы собираемся поехать на Севан.</span></div>
<div class="eg"><b>She's going to have a baby.</b><span>У неё будет ребёнок.</span></div>
<div class="eg"><b>Will you be at home tomorrow?</b><span>Ты будешь дома завтра?</span></div>
<p><b>Слова-сигналы:</b> tomorrow, next week, soon, in two days, I think, probably.</p>
<div class="tip">⚠️ После will — глагол без to: <s>I will to go</s> — правильно <b>I will go</b>. А в going to нужен be: <s>I going to</s> — правильно <b>I'm going to</b>.</div>
<div class="tip">⚠️ Спонтанное предложение помощи — только will: <s>I'm going to help you with that bag!</s> (если решил прямо сейчас) — правильно <b>I'll help you!</b></div>
`,
    ex: [
      { q: "The phone is ringing. — OK, I ___ answer it.", o: ["am going to","going to","will"], a: 2, e: "Решение принято в момент речи → will." },
      { q: "We've bought tickets. We ___ fly to Paris in May.", o: ["are going to","going to","goes to","will"], a: 0, e: "Решено заранее, план → be going to." },
      { q: "Look at the sky! It ___ rain.", o: ["is going","is going to","will"], a: 1, e: "Прогноз по видимым признакам → going to." },
      { q: "I think Armenia ___ win the match.", o: ["will","going to","is going"], a: 0, e: "Мнение с I think → will." },
      { q: "Don't worry, I ___ forget your birthday.", o: ["don't","won't","am not"], a: 1, e: "Обещание → will; отрицание won't." },
      { q: "Выбери правильное предложение.", o: ["I will call you.","I will calling you.","I will to call you.","I wills call you."], a: 0, e: "Will + V без to." },
      { q: "She ___ going to study medicine.", o: ["is","are","will","—"], a: 0, e: "Be going to: she → is going to." },
      { q: "This bag is heavy. — Wait, I ___ help you.", o: ["'m going to","'ll","going to"], a: 1, e: "Спонтанное предложение помощи → I'll." },
      { q: "___ you be at work tomorrow?", o: ["Are","Will","Do"], a: 1, e: "Вопрос о будущем с be: Will you be...?" }
    ]
  },
  {
    id: "comparatives-superlatives",
    lvl: "A2",
    title: "Comparatives & superlatives",
    sub: "Сравнительная и превосходная степени",
    html: `
<p><b>Сравнительная степень</b> (больше, лучше) сравнивает два предмета. <b>Превосходная</b> (самый большой, лучший) выделяет один из группы.</p>
<h3>Как образуются</h3>
<table class="g">
<tr><th>Прилагательное</th><th>Сравнительная</th><th>Превосходная</th></tr>
<tr><td>короткое: cheap</td><td>cheap<b>er</b></td><td>the cheap<b>est</b></td></tr>
<tr><td>на -e: nice</td><td>nice<b>r</b></td><td>the nice<b>st</b></td></tr>
<tr><td>гласная+согласная: big</td><td>big<b>ger</b></td><td>the big<b>gest</b></td></tr>
<tr><td>на -y: easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td></tr>
<tr><td>длинное: beautiful</td><td><b>more</b> beautiful</td><td><b>the most</b> beautiful</td></tr>
<tr><td>good / bad / far</td><td>better / worse / further</td><td>the best / the worst / the furthest</td></tr>
</table>
<div class="rule">A is <b>bigger than</b> B. — А больше, чем Б.<br>A is <b>the biggest</b> in the group / <b>of</b> all.<br>A is <b>as big as</b> B. — А такой же большой, как Б.</div>
<h3>Примеры</h3>
<div class="eg"><b>Yerevan is bigger than Gyumri.</b><span>Ереван больше Гюмри.</span></div>
<div class="eg"><b>This phone is more expensive than that one.</b><span>Этот телефон дороже того.</span></div>
<div class="eg"><b>Ararat is the highest mountain I have seen.</b><span>Арарат — самая высокая гора, что я видел.</span></div>
<div class="eg"><b>My English is better now.</b><span>Мой английский сейчас лучше.</span></div>
<div class="eg"><b>It was the worst day of my life.</b><span>Это был худший день в моей жизни.</span></div>
<div class="eg"><b>She isn't as tall as her sister.</b><span>Она не такая высокая, как её сестра.</span></div>
<div class="tip">⚠️ Не используй more вместе с -er: <s>more bigger</s>, <s>more better</s> — правильно <b>bigger</b>, <b>better</b>.</div>
<div class="tip">⚠️ «Чем» — это <b>than</b>, не then и не that: <s>older that me</s> — правильно <b>older than me</b>. И не забывай <b>the</b> перед превосходной степенью.</div>
`,
    ex: [
      { q: "My brother is ___ than me.", o: ["tall","taller","tallest","more tall"], a: 1, e: "Короткое прилагательное + -er + than." },
      { q: "This is ___ film I've ever seen.", o: ["the boringest","more boring","the most boring"], a: 2, e: "Длинное прилагательное → the most + adj." },
      { q: "Today the weather is ___ than yesterday.", o: ["worse","badder","more bad","worst"], a: 0, e: "Bad → worse → the worst." },
      { q: "Moscow is ___ than Yerevan.", o: ["bigger","more big","biger"], a: 0, e: "Big → bigger (удвоение согласной)." },
      { q: "Выбери правильное предложение.", o: ["She is better than me.","She is better that me.","She is gooder than me.","She is more better than me."], a: 0, e: "Good → better; «чем» = than." },
      { q: "English is ___ than Chinese.", o: ["easier","easyer","more easy"], a: 0, e: "-y → ier: easier." },
      { q: "He is ___ student in our class.", o: ["best","the most good","the best","the better"], a: 2, e: "Превосходная от good: the best." },
      { q: "My car is not as fast ___ yours.", o: ["than","as","like"], a: 1, e: "Конструкция as ... as." },
      { q: "This hotel is ___ expensive than the other one.", o: ["most","the most","more"], a: 2, e: "Сравнение двух → more expensive than." },
      { q: "Gold is ___ than silver.", o: ["valuabler","more valuable","the most valuable"], a: 1, e: "Длинное прилагательное → more + adj + than." }
    ]
  },
  {
    id: "countable-uncountable",
    lvl: "A2",
    title: "Countable / uncountable",
    sub: "much / many / some / any / a lot of",
    html: `
<p>Существительные бывают <b>исчисляемые</b> (их можно посчитать: an apple, two apples) и <b>неисчисляемые</b> (нельзя посчитать поштучно: water, money, sugar, advice). От этого зависят слова «много», «немного», «несколько».</p>
<h3>Неисчисляемые</h3>
<p>Нет множественного числа и артикля a/an: <i>water, milk, bread, money, time, information, advice, news, furniture, luggage, homework</i>. Считаем через «упаковку»: <i>a bottle of water, a piece of advice, a loaf of bread</i>.</p>
<table class="g">
<tr><th></th><th>Исчисляемые</th><th>Неисчисляемые</th></tr>
<tr><td>много (в вопросах, отрицаниях)</td><td><b>many</b> books</td><td><b>much</b> money</td></tr>
<tr><td>много (в утверждениях)</td><td><b>a lot of</b> books</td><td><b>a lot of</b> money</td></tr>
<tr><td>немного, несколько</td><td><b>a few</b> books</td><td><b>a little</b> money</td></tr>
<tr><td>сколько?</td><td><b>How many</b> books?</td><td><b>How much</b> money?</td></tr>
</table>
<h3>Some / any</h3>
<div class="rule"><b>some</b> — в утверждениях и вежливых предложениях/просьбах<br><b>any</b> — в отрицаниях и вопросах</div>
<h3>Примеры</h3>
<div class="eg"><b>I need some help.</b><span>Мне нужна помощь.</span></div>
<div class="eg"><b>We don't have any bread.</b><span>У нас нет хлеба.</span></div>
<div class="eg"><b>Are there any messages for me?</b><span>Есть сообщения для меня?</span></div>
<div class="eg"><b>Would you like some tea?</b><span>Хочешь чаю?</span></div>
<div class="eg"><b>How much sugar do you take?</b><span>Сколько сахара тебе класть?</span></div>
<div class="eg"><b>She has a lot of friends.</b><span>У неё много друзей.</span></div>
<div class="eg"><b>I have a few questions.</b><span>У меня есть несколько вопросов.</span></div>
<div class="tip">⚠️ Advice, information, news, furniture — неисчисляемые в английском: <s>an advice</s>, <s>informations</s> — правильно <b>some advice</b>, <b>information</b>. И <b>The news is good</b> (не are).</div>
<div class="tip">⚠️ Money — неисчисляемое: <s>How many money?</s> — правильно <b>How much money?</b></div>
`,
    ex: [
      { q: "How ___ money do you need?", o: ["many","much","a lot"], a: 1, e: "Money — неисчисляемое → how much." },
      { q: "How ___ brothers do you have?", o: ["many","lot of","much"], a: 0, e: "Brothers — исчисляемое → how many." },
      { q: "There isn't ___ milk in the fridge.", o: ["many","any","some"], a: 1, e: "В отрицании → any." },
      { q: "Can I give you ___ advice?", o: ["a","an","many","some"], a: 3, e: "Advice — неисчисляемое, a/an нельзя → some advice." },
      { q: "I have ___ friends in London, maybe three or four.", o: ["a few","much","a little"], a: 0, e: "Несколько (исчисляемое) → a few." },
      { q: "Выбери правильное предложение.", o: ["I need an information.","I need some informations.","I need some information.","I need many information."], a: 2, e: "Information — неисчисляемое, без -s и без an." },
      { q: "She drinks ___ coffee every day.", o: ["a few","many","a lot of"], a: 2, e: "В утверждении с неисчисляемым → a lot of." },
      { q: "Would you like ___ cake?", o: ["many","any","some"], a: 2, e: "Вежливое предложение → some, даже в вопросе." },
      { q: "We have only ___ time left. Hurry up!", o: ["a few","many","a little"], a: 2, e: "Time — неисчисляемое → a little." },
      { q: "The news ___ very good today.", o: ["are","were","is"], a: 2, e: "News — неисчисляемое, глагол в единственном числе." }
    ]
  },
  {
    id: "prepositions-in-on-at",
    lvl: "A2",
    title: "Prepositions of time and place",
    sub: "Предлоги времени и места: in / on / at",
    html: `
<p>Предлоги <b>in, on, at</b> — частая трудность, потому что по-русски везде «в» или «на». Запомни принцип: <b>at</b> — точка, <b>on</b> — поверхность/день, <b>in</b> — внутри/большой период.</p>
<h3>Время</h3>
<table class="g">
<tr><th>AT — точное время</th><th>ON — дни и даты</th><th>IN — длинные периоды</th></tr>
<tr><td>at 5 o'clock<br>at noon, at night<br>at the weekend (брит.)<br>at Christmas</td><td>on Monday<br>on 5 May<br>on my birthday<br>on Friday evening</td><td>in May, in 2025<br>in summer<br>in the morning / evening<br>in two days (через 2 дня)</td></tr>
</table>
<h3>Место</h3>
<table class="g">
<tr><th>AT — точка, адрес, событие</th><th>ON — поверхность, линия</th><th>IN — внутри, город, страна</th></tr>
<tr><td>at home, at work<br>at the bus stop<br>at school, at a party<br>at 12 Abovyan Street</td><td>on the table, on the wall<br>on the floor<br>on the bus / plane<br>on the 3rd floor</td><td>in the box, in the room<br>in a car, in a taxi<br>in Yerevan, in Armenia<br>in bed</td></tr>
</table>
<div class="rule">Без предлога: <b>today, tomorrow, yesterday, next/last week, this morning, every day</b></div>
<h3>Примеры</h3>
<div class="eg"><b>The meeting is at 10 on Tuesday.</b><span>Встреча во вторник в 10.</span></div>
<div class="eg"><b>I was born in 1995 in Vanadzor.</b><span>Я родился в 1995 году в Ванадзоре.</span></div>
<div class="eg"><b>She is at work now.</b><span>Она сейчас на работе.</span></div>
<div class="eg"><b>Your phone is on the table.</b><span>Твой телефон на столе.</span></div>
<div class="eg"><b>I read in bed at night.</b><span>Ночью я читаю в кровати.</span></div>
<div class="eg"><b>See you next week!</b><span>Увидимся на следующей неделе!</span></div>
<div class="tip">⚠️ Дни недели — только on: <s>in Monday</s> — правильно <b>on Monday</b>.</div>
<div class="tip">⚠️ С next / last / this предлог не нужен: <s>in next week</s>, <s>at this morning</s> — правильно <b>next week</b>, <b>this morning</b>.</div>
`,
    ex: [
      { q: "My birthday is ___ June.", o: ["on","in","at"], a: 1, e: "Месяц → in." },
      { q: "The lesson starts ___ 9 o'clock.", o: ["on","in","at"], a: 2, e: "Точное время → at." },
      { q: "I don't work ___ Sundays.", o: ["in","at","on"], a: 2, e: "Дни недели → on." },
      { q: "He lives ___ Yerevan.", o: ["at","in","on"], a: 1, e: "Город → in." },
      { q: "We met ___ a party.", o: ["in","on","at"], a: 2, e: "Событие → at a party." },
      { q: "There is a picture ___ the wall.", o: ["in","on","at"], a: 1, e: "Поверхность → on the wall." },
      { q: "Выбери правильное предложение.", o: ["I'll see you at next Friday.","I'll see you on next Friday.","I'll see you next Friday.","I'll see you in next Friday."], a: 2, e: "С next предлог не нужен." },
      { q: "I usually drink coffee ___ the morning.", o: ["in","at","on"], a: 0, e: "Часть дня → in the morning (но at night)." },
      { q: "She's not ___ home now.", o: ["at","on","in"], a: 0, e: "Устойчивое выражение: at home." },
      { q: "I'm ___ the bus. I'll be there in 10 minutes.", o: ["at","in","on"], a: 2, e: "Общественный транспорт → on the bus." }
    ]
  },
  {
    id: "adverbs-of-frequency",
    lvl: "A2",
    title: "Adverbs of frequency & word order",
    sub: "Наречия частоты и порядок слов",
    html: `
<p>Наречия частоты отвечают на вопрос «как часто?». В русском их можно ставить почти куда угодно, а в английском у них <b>строгое место</b>.</p>
<table class="g">
<tr><th>Наречие</th><th>Перевод</th><th>%</th></tr>
<tr><td>always</td><td>всегда</td><td>100%</td></tr>
<tr><td>usually</td><td>обычно</td><td>~80%</td></tr>
<tr><td>often</td><td>часто</td><td>~60%</td></tr>
<tr><td>sometimes</td><td>иногда</td><td>~40%</td></tr>
<tr><td>rarely / seldom</td><td>редко</td><td>~10%</td></tr>
<tr><td>never</td><td>никогда</td><td>0%</td></tr>
</table>
<h3>Место в предложении</h3>
<div class="rule"><b>Перед</b> основным глаголом: I <b>often</b> cook.<br><b>После</b> to be: She is <b>always</b> late.<br>Между вспомогательным и основным: I have <b>never</b> been there. Do you <b>usually</b> walk?</div>
<p>Sometimes и usually можно поставить и в начало: <i>Sometimes I work at weekends.</i></p>
<h3>Общий порядок слов</h3>
<div class="rule">Подлежащее + сказуемое + дополнение + место + время<br>I <b>met</b> <b>my friend</b> <b>in the park</b> <b>yesterday</b>.</div>
<p>Подлежащее и глагол не разделяем дополнением, а время ставим в конце (или в самом начале).</p>
<h3>Примеры</h3>
<div class="eg"><b>I always drink tea in the morning.</b><span>Я всегда пью чай утром.</span></div>
<div class="eg"><b>He is never angry.</b><span>Он никогда не сердится.</span></div>
<div class="eg"><b>We rarely go to the cinema.</b><span>Мы редко ходим в кино.</span></div>
<div class="eg"><b>Do you often travel?</b><span>Ты часто путешествуешь?</span></div>
<div class="eg"><b>My kids are usually at school until 3.</b><span>Дети обычно в школе до трёх.</span></div>
<div class="eg"><b>I go to the gym twice a week.</b><span>Я хожу в спортзал два раза в неделю.</span></div>
<p>Выражения <b>every day, once a week, twice a month</b> ставятся в конце.</p>
<div class="tip">⚠️ Never уже отрицательное — двойное отрицание нельзя: <s>I don't never eat meat</s> — правильно <b>I never eat meat</b>.</div>
<div class="tip">⚠️ Не ставь наречие после глагола: <s>I drink always coffee</s> — правильно <b>I always drink coffee</b>. Но с to be — наоборот: <s>She always is late</s> — правильно <b>She is always late</b>.</div>
`,
    ex: [
      { q: "Выбери правильное предложение.", o: ["I always eat breakfast.","I eat always breakfast.","Always I eat breakfast.","I eat breakfast always."], a: 0, e: "Наречие частоты — перед основным глаголом." },
      { q: "Выбери правильное предложение.", o: ["She always is happy.","Always she is happy.","She is always happy.","She is happy always."], a: 2, e: "С to be — наречие после глагола." },
      { q: "He ___ drinks alcohol. He doesn't like it.", o: ["never","usually","always"], a: 0, e: "По смыслу 0% → never." },
      { q: "I ___ smoke.", o: ["not never","never","don't never"], a: 1, e: "Never уже отрицание — don't не нужен." },
      { q: "Do you ___ go out on Fridays?", o: ["much","often","oftens"], a: 1, e: "В вопросе наречие после подлежащего, перед глаголом." },
      { q: "Выбери правильное предложение.", o: ["I met yesterday Ani in the café.","I met Ani in the café yesterday.","Yesterday I Ani met in the café.","I yesterday met Ani in the café."], a: 1, e: "Порядок: подлежащее + глагол + дополнение + место + время." },
      { q: "We go swimming ___.", o: ["once a week","a week once","once week"], a: 0, e: "Выражение частоты ставится в конце: once a week." },
      { q: "Выбери правильное предложение.", o: ["I have never been to Japan.","I have been never to Japan.","I never have been to Japan.","Never I have been to Japan."], a: 0, e: "Между вспомогательным (have) и основным (been)." },
      { q: "Выбери правильное предложение.", o: ["I like very much coffee.","I like coffee very much.","I very much coffee like.","Very much I like coffee."], a: 1, e: "Дополнение (coffee) сразу после глагола, very much — в конце." }
    ]
  },
  {
    id: "present-perfect-vs-past-simple",
    lvl: "B1",
    title: "Present Perfect vs Past Simple",
    sub: "Настоящее совершённое или прошедшее простое",
    html: `
<p>Оба времени говорят о прошлом, но с разным фокусом. <b>Past Simple</b> — «что было тогда» (время известно и закончилось). <b>Present Perfect</b> — «что есть сейчас в результате»: опыт, результат, период, который ещё не закончился.</p>
<h3>Форма Present Perfect</h3>
<div class="rule"><b>have / has</b> + <b>V3</b> (третья форма: worked, seen, done, been)<br>Отрицание: haven't / hasn't + V3. Вопрос: Have you + V3?</div>
<h3>Когда Present Perfect</h3>
<ul>
<li>жизненный опыт (когда — неважно): <i>I have been to Paris.</i></li>
<li>результат важен сейчас: <i>I've lost my keys.</i> (их нет до сих пор)</li>
<li>с just, already, yet, ever, never: <i>She has just left.</i></li>
<li>действие длится до сих пор (for / since): <i>We have lived here for 5 years.</i></li>
<li>период не закончился: today, this week, this year</li>
</ul>
<h3>Когда Past Simple</h3>
<ul>
<li>есть точное время в прошлом: yesterday, last year, ago, in 2010, when...</li>
<li>рассказ о событиях по порядку</li>
</ul>
<table class="g">
<tr><th>Present Perfect</th><th>Past Simple</th></tr>
<tr><td>I have seen this film. (опыт)</td><td>I saw this film last week. (когда)</td></tr>
<tr><td>He has worked here since 2020. (работает и сейчас)</td><td>He worked here in 2020. (больше не работает)</td></tr>
</table>
<h3>Примеры</h3>
<div class="eg"><b>Have you ever eaten sushi? — Yes, I tried it last year.</b><span>Ты когда-нибудь ел суши? — Да, пробовал в прошлом году.</span></div>
<div class="eg"><b>I haven't finished my work yet.</b><span>Я ещё не закончил работу.</span></div>
<div class="eg"><b>She has already called me.</b><span>Она уже позвонила мне.</span></div>
<div class="eg"><b>We have known each other since school.</b><span>Мы знакомы со школы.</span></div>
<div class="eg"><b>When did you arrive?</b><span>Когда ты приехал?</span></div>
<div class="tip">⚠️ С точным временем в прошлом — только Past Simple: <s>I have seen him yesterday</s> — правильно <b>I saw him yesterday</b>. Вопрос с when — тоже Past Simple.</div>
<div class="tip">⚠️ «Я живу здесь 5 лет» — не Present Simple: <s>I live here for 5 years</s> — правильно <b>I have lived here for 5 years</b>.</div>
`,
    ex: [
      { q: "I ___ this film last Saturday.", o: ["see","have seen","saw","have saw"], a: 2, e: "Last Saturday — точное время → Past Simple." },
      { q: "___ you ever been to London?", o: ["Were","Have","Did"], a: 1, e: "Опыт + ever → Present Perfect: Have you ever been." },
      { q: "We ___ here since 2018.", o: ["have lived","live","are living","lived"], a: 0, e: "Since + действие до сих пор → Present Perfect." },
      { q: "She ___ just ___ home.", o: ["is / came","did / come","has / come"], a: 2, e: "Just → Present Perfect: has just come." },
      { q: "When ___ you buy this car?", o: ["has","did","have"], a: 1, e: "Вопрос с when → Past Simple." },
      { q: "Выбери правильное предложение.", o: ["I have lose my phone yesterday.","I lost my phone yesterday.","I have lost my phone yesterday.","I losed my phone yesterday."], a: 1, e: "Yesterday → Past Simple: lost." },
      { q: "I haven't finished my homework ___.", o: ["ago","just","already","yet"], a: 3, e: "Yet — в отрицаниях и вопросах, в конце предложения." },
      { q: "Mozart ___ more than 600 works.", o: ["wrote","has written","have written"], a: 0, e: "Моцарт умер, период закончился → Past Simple." },
      { q: "I know Karen very well. I ___ him for ten years.", o: ["know","knew","have known"], a: 2, e: "Знаю до сих пор + for → have known." },
      { q: "Oh no! I ___ my keys. I can't open the door.", o: ["have lost","lose","lost"], a: 0, e: "Результат важен сейчас, время не указано → Present Perfect." }
    ]
  },
  {
    id: "past-continuous",
    lvl: "B1",
    title: "Past Continuous",
    sub: "Прошедшее длительное время",
    html: `
<p><b>Past Continuous</b> показывает действие, которое <b>было в процессе</b> в определённый момент в прошлом. По-русски это часто глагол несовершенного вида: «я делал, шёл, читал».</p>
<h3>Форма</h3>
<div class="rule"><b>was / were</b> + <b>V-ing</b><br>I/he/she/it <b>was</b> working. You/we/they <b>were</b> working.</div>
<div class="rule">Отрицание: wasn't / weren't + V-ing<br>Вопрос: <b>Was</b> he working? <b>Were</b> you working?</div>
<h3>Когда используем</h3>
<ul>
<li>процесс в конкретный момент прошлого: <i>At 8 pm I was having dinner.</i></li>
<li>длительное действие, которое <b>прервало</b> короткое (Past Simple): <i>I was walking home when it started to rain.</i></li>
<li>два действия шли одновременно (while): <i>While I was cooking, he was watching TV.</i></li>
<li>фон для рассказа: <i>The sun was shining and birds were singing.</i></li>
</ul>
<div class="rule">Длинное действие (Past Continuous) <b>when</b> короткое (Past Simple)<br><b>While</b> + Past Continuous, Past Simple / Past Continuous</div>
<h3>Примеры</h3>
<div class="eg"><b>What were you doing at 10 last night?</b><span>Что ты делал вчера в 10 вечера?</span></div>
<div class="eg"><b>I was sleeping when you called.</b><span>Я спал, когда ты позвонил.</span></div>
<div class="eg"><b>She was driving to work when she saw the accident.</b><span>Она ехала на работу, когда увидела аварию.</span></div>
<div class="eg"><b>While we were talking, the baby fell asleep.</b><span>Пока мы разговаривали, малыш уснул.</span></div>
<div class="eg"><b>They weren't listening to the teacher.</b><span>Они не слушали учителя.</span></div>
<div class="eg"><b>It was snowing all day yesterday.</b><span>Вчера весь день шёл снег.</span></div>
<p><b>Слова-сигналы:</b> at 5 o'clock yesterday, at that moment, while, when, all day/evening.</p>
<div class="tip">⚠️ Короткое прерывающее действие — Past Simple: <s>When you were calling, I was sleeping</s> — правильно <b>When you called, I was sleeping</b>.</div>
<div class="tip">⚠️ Глаголы состояния (know, want, like) в Continuous не ставятся: <s>I was knowing</s> — правильно <b>I knew</b>.</div>
`,
    ex: [
      { q: "At 7 pm yesterday I ___ dinner.", o: ["were cooking","cooked","was cooking","am cooking"], a: 2, e: "Процесс в конкретный момент прошлого → was cooking." },
      { q: "They ___ football when it started to rain.", o: ["were playing","was playing","played"], a: 0, e: "They → were; длинное действие, прерванное дождём." },
      { q: "I was having a shower when the phone ___.", o: ["was ringing","rings","rang"], a: 2, e: "Короткое прерывающее действие → Past Simple." },
      { q: "___ you sleeping when I called?", o: ["Were","Did","Was"], a: 0, e: "You → were: Were you sleeping?" },
      { q: "While I ___ TV, my wife was reading.", o: ["was watching","were watching","watched"], a: 0, e: "While + два одновременных процесса → was watching." },
      { q: "Выбери правильное предложение.", o: ["I was wanting a new phone.","I wanted a new phone.","I was want a new phone.","I were wanting a new phone."], a: 1, e: "Want — глагол состояния, не используется в Continuous." },
      { q: "She ___ listening, so she didn't hear the question.", o: ["weren't","didn't","wasn't"], a: 2, e: "Отрицание с she → wasn't + V-ing." },
      { q: "What ___ you doing at midnight?", o: ["were","did","was"], a: 0, e: "Вопрос с you → were." },
      { q: "When we arrived, the guests ___.", o: ["was dancing","dance","were dancing","danced"], a: 2, e: "Процесс уже шёл, когда мы пришли → were dancing." }
    ]
  },
  {
    id: "conditionals-1-2",
    lvl: "B1",
    title: "First & second conditionals",
    sub: "Условные предложения 1 и 2 типа",
    html: `
<p>Условные предложения состоят из двух частей: <b>условие</b> (if...) и <b>результат</b>. Тип зависит от того, насколько ситуация реальна.</p>
<h3>First conditional — реальное будущее</h3>
<p>Ситуация вполне возможна: «если пойдёт дождь, я останусь дома».</p>
<div class="rule">If + <b>Present Simple</b>, <b>will</b> + V<br>If it <b>rains</b>, I <b>will stay</b> at home.</div>
<div class="eg"><b>If you study hard, you'll pass the exam.</b><span>Если будешь усердно учиться, сдашь экзамен.</span></div>
<div class="eg"><b>I'll call you if I have time.</b><span>Я позвоню тебе, если будет время.</span></div>
<div class="eg"><b>If we don't hurry, we'll miss the bus.</b><span>Если не поторопимся, опоздаем на автобус.</span></div>
<h3>Second conditional — нереальное / воображаемое</h3>
<p>Ситуация маловероятна или невозможна сейчас: «если бы я был богат...».</p>
<div class="rule">If + <b>Past Simple</b>, <b>would</b> + V<br>If I <b>had</b> a million, I <b>would buy</b> a house.</div>
<div class="eg"><b>If I had more time, I would learn Spanish.</b><span>Если бы у меня было больше времени, я бы выучил испанский.</span></div>
<div class="eg"><b>If I were you, I wouldn't do that.</b><span>На твоём месте я бы этого не делал.</span></div>
<div class="eg"><b>What would you do if you won the lottery?</b><span>Что бы ты сделал, если бы выиграл в лотерею?</span></div>
<table class="g">
<tr><th>1st — реально</th><th>2nd — нереально</th></tr>
<tr><td>If I get the job, I'll move to Moscow.</td><td>If I got the job, I'd move to Moscow (но шансов мало).</td></tr>
</table>
<p>Части можно менять местами; запятая нужна, только если if стоит первым. В 2-м типе с be часто используют <b>were</b> для всех лиц: <i>If she were here...</i></p>
<div class="tip">⚠️ Главная ошибка: will после if. По-русски «если <i>будет</i> дождь», но <s>If it will rain</s> — правильно <b>If it rains</b>.</div>
<div class="tip">⚠️ Would тоже не ставится в часть с if: <s>If I would have money</s> — правильно <b>If I had money</b>.</div>
`,
    ex: [
      { q: "If it ___ tomorrow, we will stay at home.", o: ["rained","would rain","rains","will rain"], a: 2, e: "1-й тип: после if — Present Simple, не will." },
      { q: "If you heat ice, it ___.", o: ["would melt","melted","will melt"], a: 2, e: "Реальная ситуация → will + V (возможно и Present Simple — нулевой тип)." },
      { q: "If I ___ rich, I would travel around the world.", o: ["were","am","will be"], a: 0, e: "2-й тип: нереальное условие → were." },
      { q: "If I had a car, I ___ drive you home.", o: ["would","am","will"], a: 0, e: "2-й тип: would + V." },
      { q: "Выбери правильное предложение.", o: ["If I would see him, I will tell him.","If I see him, I tell him tomorrow.","If I will see him, I will tell him.","If I see him, I will tell him."], a: 3, e: "1-й тип: If + Present Simple, will + V." },
      { q: "If I were you, I ___ that job.", o: ["would take","will take","took"], a: 0, e: "Совет через If I were you → would + V." },
      { q: "We'll miss the train if we ___ now.", o: ["didn't leave","won't leave","don't leave"], a: 2, e: "После if — Present Simple: don't leave." },
      { q: "What would you do if you ___ a million dollars?", o: ["will find","find","found","would find"], a: 2, e: "2-й тип: if + Past Simple." },
      { q: "If she ___ more, she would be healthier.", o: ["exercises","exercised","would exercise"], a: 1, e: "Нереально сейчас → Past Simple после if." },
      { q: "If you ___ me tomorrow, I'll help you.", o: ["call","called","will call"], a: 0, e: "1-й тип, реальное будущее → if + Present Simple." }
    ]
  },
  {
    id: "modals-obligation-advice",
    lvl: "B1",
    title: "Must / have to / should",
    sub: "Модальные глаголы: долженствование и совет",
    html: `
<p>Все три глагола переводятся похоже («должен, надо»), но оттенки разные. Важно не путать сильное обязательство и мягкий совет.</p>
<h3>Must — «должен» (моё мнение, правило)</h3>
<div class="rule">Подлежащее + <b>must</b> + V (без to)<br>I must call my mom. — Я должен позвонить маме (сам так считаю).</div>
<h3>Have to — «приходится» (внешние обстоятельства)</h3>
<div class="rule">I / you / we / they <b>have to</b> + V<br>he / she / it <b>has to</b> + V<br>Прошлое: <b>had to</b>. Вопрос: <b>Do</b> you have to...?</div>
<h3>Should — совет «следует, стоит»</h3>
<div class="rule">Подлежащее + <b>should</b> + V<br>You should see a doctor. — Тебе стоит сходить к врачу.</div>
<h3>Отрицания — внимание!</h3>
<table class="g">
<tr><th>Форма</th><th>Значение</th><th>Пример</th></tr>
<tr><td>mustn't</td><td>нельзя, запрещено</td><td>You mustn't smoke here.</td></tr>
<tr><td>don't have to</td><td>не обязательно, не нужно</td><td>You don't have to come — it's optional.</td></tr>
<tr><td>shouldn't</td><td>не стоит</td><td>You shouldn't eat so much sugar.</td></tr>
</table>
<h3>Примеры</h3>
<div class="eg"><b>I have to work on Saturday.</b><span>Мне приходится работать в субботу.</span></div>
<div class="eg"><b>She has to wear a uniform at school.</b><span>Ей нужно носить форму в школе.</span></div>
<div class="eg"><b>Passengers must fasten their seat belts.</b><span>Пассажиры должны пристегнуть ремни.</span></div>
<div class="eg"><b>We had to wait for two hours.</b><span>Нам пришлось ждать два часа.</span></div>
<div class="eg"><b>Do I have to pay now?</b><span>Мне нужно платить сейчас?</span></div>
<div class="eg"><b>You should try this restaurant.</b><span>Тебе стоит попробовать этот ресторан.</span></div>
<div class="tip">⚠️ Mustn't ≠ don't have to: <s>You mustn't come tomorrow</s> (= тебе запрещено!) — если имеешь в виду «можешь не приходить», правильно <b>You don't have to come tomorrow</b>.</div>
<div class="tip">⚠️ У must нет прошедшего времени: <s>I musted</s> — правильно <b>I had to</b>. И после must/should нет to: <s>You should to rest</s> — правильно <b>You should rest</b>.</div>
`,
    ex: [
      { q: "You look tired. You ___ go to bed early.", o: ["have","has to","should","must to"], a: 2, e: "Совет → should." },
      { q: "She ___ get up at 6 because her work starts at 7.", o: ["has to","must to","have to"], a: 0, e: "Внешняя необходимость, she → has to." },
      { q: "You ___ smoke on the plane. It's forbidden.", o: ["mustn't","don't have to","shouldn't to"], a: 0, e: "Запрет → mustn't." },
      { q: "Tomorrow is Sunday, so I ___ get up early.", o: ["haven't","mustn't","don't have to"], a: 2, e: "Не обязательно → don't have to." },
      { q: "Yesterday we ___ stay late at work.", o: ["have to","had to","must"], a: 1, e: "Прошлое от must/have to → had to." },
      { q: "Выбери правильное предложение.", o: ["You should calling her.","You should call her.","You should to call her.","You shoulds call her."], a: 1, e: "После should — глагол без to." },
      { q: "___ I have to bring my passport?", o: ["Have","Am","Do","Must"], a: 2, e: "Вопрос с have to строится через do: Do I have to...?" },
      { q: "You ___ eat so much fast food. It's bad for you.", o: ["don't have to","haven't to","shouldn't"], a: 2, e: "Совет не делать → shouldn't." },
      { q: "Drivers ___ stop at a red light.", o: ["must","don't have to","should"], a: 0, e: "Строгое правило/закон → must." },
      { q: "He ___ wear a suit, but he likes to.", o: ["mustn't","doesn't have to","shouldn't"], a: 1, e: "Не обязан, но может → doesn't have to." }
    ]
  }
];
