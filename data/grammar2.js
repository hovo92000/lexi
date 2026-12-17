window.GRAMMAR2 = [
  {
    id: "gerund-vs-infinitive",
    lvl: "B1",
    title: "Gerund vs Infinitive",
    sub: "Герундий или инфинитив: enjoy doing / want to do",
    html: `<p>Когда один глагол идёт за другим, второй стоит либо в форме <b>-ing</b> (герундий), либо в форме <b>to + глагол</b> (инфинитив). Выбор зависит от <b>первого глагола</b> — это нужно запомнить, логика тут помогает не всегда.</p>
<h3>Глагол + -ing</h3>
<div class="rule">enjoy, finish, mind, avoid, suggest, keep, miss, practise, give up + <b>V-ing</b></div>
<div class="eg"><b>I enjoy reading in the evening.</b><span>Мне нравится читать по вечерам.</span></div>
<div class="eg"><b>Would you mind opening the window?</b><span>Вы не против открыть окно?</span></div>
<div class="eg"><b>He gave up smoking last year.</b><span>Он бросил курить в прошлом году.</span></div>
<h3>Глагол + to + V</h3>
<div class="rule">want, decide, hope, plan, agree, refuse, promise, manage, need + <b>to + V</b></div>
<div class="eg"><b>We decided to stay at home.</b><span>Мы решили остаться дома.</span></div>
<div class="eg"><b>She managed to find a new job.</b><span>Ей удалось найти новую работу.</span></div>
<h3>Меняется смысл</h3>
<table class="g"><tr><th>Глагол</th><th>+ -ing</th><th>+ to V</th></tr>
<tr><td>stop</td><td>stop smoking — бросить курить</td><td>stop to smoke — остановиться, чтобы покурить</td></tr>
<tr><td>remember</td><td>remember meeting — помнить, что встречал</td><td>remember to call — не забыть позвонить</td></tr>
<tr><td>try</td><td>try adding salt — попробовать (как эксперимент)</td><td>try to open — пытаться (с усилием)</td></tr></table>
<p>После <b>предлогов</b> (interested in, good at, before, after, without) всегда <b>-ing</b>.</p>
<div class="eg"><b>He left without saying goodbye.</b><span>Он ушёл, не попрощавшись.</span></div>
<div class="tip">⚠️ В русском после «нравится» стоит инфинитив, поэтому хочется сказать <s>I enjoy to swim</s>. Правильно: <b>I enjoy swimming</b>.</div>
<div class="tip">⚠️ После предлога — не инфинитив: <s>I'm interested in to learn</s> → <b>I'm interested in learning</b>.</div>`,
    ex: [
      { q: "I really enjoy ___ to music while I cook.", o: ["to listen","listening","listen","listened"], a: 1, e: "enjoy + V-ing." },
      { q: "We decided ___ a new car this year.", o: ["to buy","bought","buying","buy"], a: 0, e: "decide + to V." },
      { q: "Would you mind ___ the door?", o: ["to close","close","closed","closing"], a: 3, e: "mind + V-ing." },
      { q: "She is very good at ___ people's names.", o: ["to remember","remembered","remembering","remember"], a: 2, e: "После предлога (at) — всегда -ing." },
      { q: "Don't forget! Remember ___ the tickets.", o: ["buying","to buy","buy"], a: 1, e: "remember to do — не забыть сделать в будущем." },
      { q: "I'll never forget ___ the sea for the first time.", o: ["seeing","to see","see","saw"], a: 0, e: "forget/remember + -ing — о воспоминании из прошлого." },
      { q: "He promised ___ late again.", o: ["not be","not being","to not","not to be"], a: 3, e: "promise + to V; отрицание: not to be." },
      { q: "We stopped ___ a coffee on the way to Dilijan.", o: ["have","to have","having"], a: 1, e: "stop to do — остановиться, чтобы что-то сделать." },
      { q: "Choose the correct sentence.", o: ["I want learning Spanish.","I want to learn Spanish.","I want learn Spanish.","I want to learning Spanish."], a: 1, e: "want + to V." }
    ]
  },
  {
    id: "relative-clauses",
    lvl: "B1",
    title: "Relative Clauses",
    sub: "Придаточные определительные: who / which / that / where",
    html: `<p>Относительные придаточные дают дополнительную информацию о существительном — как русские «который», «где», «чей». Они помогают соединять два коротких предложения в одно.</p>
<table class="g"><tr><th>Слово</th><th>Для чего</th></tr>
<tr><td><b>who</b></td><td>люди</td></tr>
<tr><td><b>which</b></td><td>вещи, животные</td></tr>
<tr><td><b>that</b></td><td>люди и вещи (неформально, только в определяющих)</td></tr>
<tr><td><b>where</b></td><td>место</td></tr>
<tr><td><b>whose</b></td><td>чей (принадлежность)</td></tr>
<tr><td><b>when</b></td><td>время</td></tr></table>
<div class="rule">noun + <b>who / which / that / where / whose</b> + clause</div>
<div class="eg"><b>The woman who lives next door is a doctor.</b><span>Женщина, которая живёт по соседству, — врач.</span></div>
<div class="eg"><b>This is the phone that I bought yesterday.</b><span>Это телефон, который я купил вчера.</span></div>
<div class="eg"><b>Gyumri is the city where my grandparents live.</b><span>Гюмри — город, где живут мои бабушка и дедушка.</span></div>
<div class="eg"><b>I know a man whose son plays for the national team.</b><span>Я знаю человека, чей сын играет за сборную.</span></div>
<h3>Определяющие и неопределяющие</h3>
<p><b>Определяющие</b> (без запятых) указывают, о ком именно речь. <b>Неопределяющие</b> (с запятыми) добавляют лишнюю, «бонусную» информацию — в них нельзя использовать <b>that</b>.</p>
<div class="eg"><b>My brother, who lives in Moscow, is an engineer.</b><span>Мой брат, который живёт в Москве, — инженер.</span></div>
<p>Если who/which/that — дополнение (после него идёт подлежащее), его можно опустить:</p>
<div class="eg"><b>The film (that) we watched was boring.</b><span>Фильм, который мы смотрели, был скучным.</span></div>
<div class="tip">⚠️ Не повторяйте местоимение: <s>The book which I read it was great</s> → <b>The book which I read was great</b>.</div>
<div class="tip">⚠️ <b>that</b> не ставится после запятой: <s>Yerevan, that is the capital, …</s> → <b>Yerevan, which is the capital, …</b></div>`,
    ex: [
      { q: "The man ___ fixed my car was very friendly.", o: ["who","where","whose","which"], a: 0, e: "Для людей — who." },
      { q: "This is the restaurant ___ we had our first date.", o: ["who","which","that","where"], a: 3, e: "Место (там, где) — where." },
      { q: "I lost the umbrella ___ you gave me.", o: ["where","whose","that","who"], a: 2, e: "Для вещей в определяющем придаточном — that/which." },
      { q: "She's the girl ___ brother works with me.", o: ["which","whose","who","who's"], a: 1, e: "Принадлежность (чей брат) — whose." },
      { q: "Lake Sevan, ___ is in the east of Armenia, is very beautiful.", o: ["which","where","what","that"], a: 0, e: "После запятой (неопределяющее) — which, не that." },
      { q: "Choose the correct sentence.", o: ["The film which we saw it was long.","The film we saw was long.","The film what we saw was long."], a: 1, e: "Местоимение-дополнение можно опустить; it не повторяем; what здесь нельзя." },
      { q: "Do you remember the day ___ we met?", o: ["where","who","when","which"], a: 2, e: "Время — when." },
      { q: "The students ___ passed the exam got a certificate.", o: ["whose","who","where","which"], a: 1, e: "Люди — who." },
      { q: "I don't like people ___ are always late.", o: ["who","whose","where","which"], a: 0, e: "Люди — who (или that)." }
    ]
  },
  {
    id: "used-to-would",
    lvl: "B1",
    title: "Used to / Would / Be used to",
    sub: "Прошлые привычки и «быть привыкшим»",
    html: `<p>Эти три конструкции очень похожи внешне, но значат разное. Их часто путают — давайте разложим по полочкам.</p>
<h3>1. used to + V — раньше (а теперь нет)</h3>
<div class="rule">subject + <b>used to + V</b> &nbsp;|&nbsp; didn't <b>use to</b> + V &nbsp;|&nbsp; Did you <b>use to</b> + V?</div>
<div class="eg"><b>I used to live in Vanadzor.</b><span>Раньше я жил в Ванадзоре.</span></div>
<div class="eg"><b>She didn't use to drink coffee.</b><span>Раньше она не пила кофе.</span></div>
<h3>2. would + V — повторяющиеся действия в прошлом</h3>
<p>Как used to, но <b>только для действий</b>, не для состояний (live, have, like, be).</p>
<div class="eg"><b>Every summer we would go to the village.</b><span>Каждое лето мы, бывало, ездили в деревню.</span></div>
<div class="eg"><b>My grandmother would tell us stories.</b><span>Бабушка, бывало, рассказывала нам истории.</span></div>
<h3>3. be / get used to + V-ing — привыкнуть</h3>
<div class="rule">be used to + <b>noun / V-ing</b> (привык) &nbsp;|&nbsp; get used to + <b>noun / V-ing</b> (привыкать)</div>
<div class="eg"><b>I'm used to getting up early.</b><span>Я привык рано вставать.</span></div>
<div class="eg"><b>He can't get used to the cold weather.</b><span>Он не может привыкнуть к холодной погоде.</span></div>
<table class="g"><tr><th>Форма</th><th>Значение</th></tr>
<tr><td>used to do</td><td>раньше делал</td></tr>
<tr><td>would do</td><td>бывало, делал (действие)</td></tr>
<tr><td>be used to doing</td><td>привык делать</td></tr>
<tr><td>get used to doing</td><td>привыкаю / привык (процесс)</td></tr></table>
<div class="tip">⚠️ После be used to — <b>-ing</b>, ведь to здесь предлог: <s>I'm used to work at night</s> → <b>I'm used to working at night</b>.</div>
<div class="tip">⚠️ would не работает с состояниями: <s>I would have long hair</s> → <b>I used to have long hair</b>.</div>`,
    ex: [
      { q: "When I was a child, I ___ play football every day.", o: ["use to","was used to","am used to","used to"], a: 3, e: "Прошлая привычка — used to + V." },
      { q: "I ___ have a cat, but now I have a dog.", o: ["would","was used to","used to","get used to"], a: 2, e: "have — состояние, would нельзя; только used to." },
      { q: "Don't worry, you'll soon get used to ___ on the left.", o: ["drive","driving","drove","be driving"], a: 1, e: "get used to + V-ing." },
      { q: "Did you ___ wear glasses?", o: ["use to","used to","using to","be used to"], a: 0, e: "В вопросе после did — use to (без d)." },
      { q: "She's a nurse, so she ___ working at night.", o: ["uses to","used to","would","is used to"], a: 3, e: "be used to doing — привыкла." },
      { q: "On Sundays my father ___ make khorovats for the whole family.", o: ["use","was used to","would","is used to"], a: 2, e: "Повторяющееся действие в прошлом — would (или used to)." },
      { q: "Choose the correct sentence.", o: ["I'm not used to eat so much.","I'm not used to eating so much.","I'm not use to eating so much.","I not used to eating so much."], a: 1, e: "be used to + V-ing." },
      { q: "There ___ be a cinema here, but they closed it.", o: ["used to","was used to","would","is used to"], a: 0, e: "Прошлое состояние (there was) — used to." },
      { q: "It took me months to ___ used to the noise of the city.", o: ["use","make","be","get"], a: 3, e: "get used to — процесс привыкания." }
    ]
  },
  {
    id: "passive-voice",
    lvl: "B2",
    title: "Passive Voice",
    sub: "Страдательный залог",
    html: `<p>Пассив используют, когда важно <b>действие или результат</b>, а не тот, кто его совершил: исполнитель неизвестен, очевиден или неважен. Пассив очень част в новостях, науке, инструкциях и официальных текстах.</p>
<div class="rule">subject + <b>be</b> (в нужном времени) + <b>V3</b> (+ by …)</div>
<table class="g"><tr><th>Время</th><th>Пассив</th></tr>
<tr><td>Present Simple</td><td>is/are made</td></tr>
<tr><td>Present Continuous</td><td>is/are being made</td></tr>
<tr><td>Past Simple</td><td>was/were made</td></tr>
<tr><td>Present Perfect</td><td>has/have been made</td></tr>
<tr><td>Future</td><td>will be made</td></tr>
<tr><td>Модальные</td><td>can/must/should be made</td></tr></table>
<div class="eg"><b>The house was built in 1900.</b><span>Дом был построен в 1900 году.</span></div>
<div class="eg"><b>English is spoken all over the world.</b><span>На английском говорят по всему миру.</span></div>
<div class="eg"><b>The road is being repaired.</b><span>Дорогу сейчас ремонтируют.</span></div>
<div class="eg"><b>My bike has been stolen!</b><span>У меня украли велосипед!</span></div>
<div class="eg"><b>The results will be announced tomorrow.</b><span>Результаты объявят завтра.</span></div>
<div class="eg"><b>Guernica was painted by Picasso.</b><span>«Герника» написана Пикассо.</span></div>
<p>Русские неопределённо-личные фразы («говорят», «меня пригласили») часто переводятся пассивом: <b>I was invited</b>, <b>It is said that…</b></p>
<div class="tip">⚠️ Не забывайте <b>be</b>: <s>The letter sent yesterday</s> → <b>The letter was sent yesterday</b>.</div>
<div class="tip">⚠️ Нужна именно 3-я форма: <s>The car was wash</s> → <b>The car was washed</b>; <s>was builded</s> → <b>was built</b>.</div>`,
    ex: [
      { q: "The bridge ___ in 1990.", o: ["is building","built","was built","has build"], a: 2, e: "Пассив в прошлом: was/were + V3." },
      { q: "Coffee ___ in Brazil and Colombia.", o: ["has grown","is grown","grows up","is growing"], a: 1, e: "Общий факт — Present Simple Passive: is + V3." },
      { q: "Sorry, the room isn't ready. It ___ right now.", o: ["is being cleaned","is cleaned","cleans","was cleaned"], a: 0, e: "Процесс сейчас — is being + V3." },
      { q: "Our flight ___ ! We have to wait until tomorrow.", o: ["is cancelling","cancelled","has cancelled","has been cancelled"], a: 3, e: "Результат к настоящему — has been + V3." },
      { q: "The new stadium ___ next year.", o: ["builds","will build","will be built","is built"], a: 2, e: "Будущее в пассиве — will be + V3." },
      { q: "This medicine must ___ after meals.", o: ["be taking","be taken","taken","take"], a: 1, e: "Модальный + be + V3." },
      { q: "Choose the correct sentence.", o: ["My phone was stolen.","My phone has stolen.","My phone was stole.","My phone stolen."], a: 0, e: "be + V3 (steal — stole — stolen)." },
      { q: "'Romeo and Juliet' was written ___ Shakespeare.", o: ["from","with","of","by"], a: 3, e: "Исполнитель в пассиве — by." },
      { q: "I ___ to the party, so I didn't go.", o: ["not invited","didn't invite","wasn't invited","haven't invited"], a: 2, e: "Меня не пригласили — wasn't invited." }
    ]
  },
  {
    id: "present-perfect-continuous",
    lvl: "B2",
    title: "Present Perfect Continuous",
    sub: "Длительное действие до настоящего момента",
    html: `<p>Present Perfect Continuous описывает действие, которое <b>началось в прошлом и продолжается до сих пор</b> (или только что закончилось и видны его следы). Главный фокус — на <b>длительности и процессе</b>.</p>
<div class="rule">subject + <b>have/has been + V-ing</b></div>
<div class="eg"><b>I have been learning English for three years.</b><span>Я учу английский уже три года.</span></div>
<div class="eg"><b>She has been working here since 2020.</b><span>Она работает здесь с 2020 года.</span></div>
<div class="eg"><b>How long have you been waiting?</b><span>Сколько ты уже ждёшь?</span></div>
<div class="eg"><b>Your eyes are red. Have you been crying?</b><span>У тебя красные глаза. Ты плакала?</span></div>
<div class="eg"><b>It has been raining all day.</b><span>Дождь идёт весь день.</span></div>
<h3>Continuous или Simple?</h3>
<table class="g"><tr><th>Perfect Continuous</th><th>Perfect Simple</th></tr>
<tr><td>процесс, как долго</td><td>результат, сколько</td></tr>
<tr><td>I've been reading this book for a week.</td><td>I've read 100 pages.</td></tr>
<tr><td>She's been painting the room (ещё не закончила / в краске).</td><td>She's painted the room (готово).</td></tr></table>
<p>Глаголы состояния (know, like, believe, own, want) в Continuous не используются: <b>I've known him for years</b>.</p>
<p>Ключевые слова: <b>for</b> (в течение), <b>since</b> (с какого момента), <b>how long</b>, <b>all day</b>, <b>lately</b>.</p>
<div class="tip">⚠️ Русское «я живу здесь 5 лет» — не Present Simple: <s>I live here for 5 years</s> → <b>I have been living here for 5 years</b>.</div>
<div class="tip">⚠️ for + период, since + точка: <s>since two hours</s> → <b>for two hours</b>, <b>since 3 o'clock</b>.</div>`,
    ex: [
      { q: "I ___ for you for over an hour!", o: ["am waiting","have been waiting","was waited","wait"], a: 1, e: "Длится до сих пор + for — Present Perfect Continuous." },
      { q: "She has been working here ___ 2019.", o: ["since","from","during","for"], a: 0, e: "Точка отсчёта — since." },
      { q: "You look tired. What ___ ?", o: ["do you do","have you done","are you done","have you been doing"], a: 3, e: "Видны следы недавнего длительного действия." },
      { q: "I ___ him since we were at school.", o: ["know","am knowing","have known","have been knowing"], a: 2, e: "know — глагол состояния, только Perfect Simple." },
      { q: "He ___ three emails this morning.", o: ["has been writing","has written","writes","is writing"], a: 1, e: "Количество (сколько сделано) — Present Perfect Simple." },
      { q: "How long ___ English?", o: ["have you been learning","you have been learning","are you learning","do you learn"], a: 0, e: "How long + длительное действие до сейчас." },
      { q: "It ___ all morning, and the streets are wet.", o: ["rains","is raining","rained since","has been raining"], a: 3, e: "Длительность (all morning) + следы — Perfect Continuous." },
      { q: "Choose the correct sentence.", o: ["We lived in Yerevan since ten years.","We live in Yerevan for ten years.","We have been living in Yerevan for ten years.","We are living in Yerevan since ten years."], a: 2, e: "Действие до сих пор + for — have been + V-ing." }
    ]
  },
  {
    id: "past-perfect",
    lvl: "B2",
    title: "Past Perfect",
    sub: "Предпрошедшее время",
    html: `<p>Past Perfect показывает, что одно действие произошло <b>раньше другого действия в прошлом</b>. Это «прошлое прошлого». Его используют, чтобы читатель понял порядок событий.</p>
<div class="rule">subject + <b>had + V3</b></div>
<div class="eg"><b>When I arrived, the train had already left.</b><span>Когда я приехал, поезд уже ушёл.</span></div>
<div class="eg"><b>She had never seen snow before she moved to Canada.</b><span>Она никогда не видела снега до переезда в Канаду.</span></div>
<div class="eg"><b>I didn't go to the cinema because I had seen the film.</b><span>Я не пошёл в кино, потому что уже видел этот фильм.</span></div>
<div class="eg"><b>By the time we got there, everyone had gone home.</b><span>К тому времени, как мы добрались, все уже ушли домой.</span></div>
<div class="eg"><b>Had you met him before the party?</b><span>Ты был с ним знаком до вечеринки?</span></div>
<h3>Сравните</h3>
<table class="g"><tr><th>Past Simple</th><th>Past Perfect</th></tr>
<tr><td>When I arrived, the film started.</td><td>When I arrived, the film had started.</td></tr>
<tr><td>Я пришёл — и фильм начался (одно за другим).</td><td>Я пришёл — фильм уже шёл.</td></tr></table>
<p>Ключевые слова: <b>already, by the time, before, after, never … before, just</b>. Также Past Perfect нужен в косвенной речи и в третьем условном.</p>
<p>Есть и <b>Past Perfect Continuous</b> (had been + V-ing) — для длительности до момента в прошлом: <b>I had been waiting for an hour when he called.</b></p>
<div class="tip">⚠️ В русском одно прошедшее время, поэтому Past Perfect часто пропускают: <s>When we came, they already ate</s> → <b>When we came, they had already eaten</b>.</div>
<div class="tip">⚠️ Если события просто идут по порядку, Past Perfect не нужен: <b>I got up, had breakfast and left.</b></div>`,
    ex: [
      { q: "When we got to the station, the train ___ .", o: ["has already left","had already left","was leaving already","leaves already"], a: 1, e: "Поезд ушёл раньше нашего прибытия — had + V3." },
      { q: "I ___ that film before, so I didn't want to watch it again.", o: ["had seen","have seen","was seen","was seeing"], a: 0, e: "Раньше другого прошлого события — Past Perfect." },
      { q: "By the time the police arrived, the thief ___ .", o: ["was escaping","escaped","has escaped","had escaped"], a: 3, e: "By the time + прошлое — Past Perfect." },
      { q: "She ___ never flown before her trip to Paris.", o: ["did","has","had","was"], a: 2, e: "Опыт до момента в прошлом — had + V3." },
      { q: "I was exhausted because I ___ all night.", o: ["was work","had been working","have worked","worked since"], a: 1, e: "Длительность до момента в прошлом — Past Perfect Continuous." },
      { q: "After she ___ the letter, she put it in an envelope.", o: ["had written","writes","was written","has written"], a: 0, e: "after + более раннее действие — had written." },
      { q: "Choose the sentence where Past Perfect is NOT needed.", o: ["I realised I had lost my keys.","I woke up, washed my face and made coffee.","When I came, she had left."], a: 1, e: "Простая последовательность действий — Past Simple." },
      { q: "___ you ever been to Armenia before you married Ani?", o: ["Have","Did","Had","Were"], a: 2, e: "До момента в прошлом — Had you been…?" }
    ]
  },
  {
    id: "third-mixed-conditionals",
    lvl: "B2",
    title: "Third & Mixed Conditionals",
    sub: "Третий и смешанные типы условных предложений",
    html: `<p>Третий тип условных — это сожаление или рассуждение о <b>прошлом, которое уже не изменить</b>: «если бы тогда…, то…».</p>
<div class="rule">If + <b>had + V3</b>, … <b>would have + V3</b></div>
<div class="eg"><b>If I had studied harder, I would have passed the exam.</b><span>Если бы я больше занимался, я бы сдал экзамен.</span></div>
<div class="eg"><b>If we had left earlier, we wouldn't have missed the plane.</b><span>Если бы мы вышли раньше, мы бы не опоздали на самолёт.</span></div>
<div class="eg"><b>She could have won if she hadn't fallen.</b><span>Она могла бы победить, если бы не упала.</span></div>
<h3>Смешанные условные</h3>
<p>Когда условие и результат относятся к <b>разным временам</b>.</p>
<table class="g"><tr><th>Тип</th><th>Форма</th><th>Пример</th></tr>
<tr><td>прошлое → настоящее</td><td>If + had V3, … would + V</td><td>If I had taken that job, I would be rich now.</td></tr>
<tr><td>настоящее → прошлое</td><td>If + Past Simple, … would have V3</td><td>If I spoke French, I would have understood him.</td></tr></table>
<div class="eg"><b>If I hadn't met you, I wouldn't be so happy now.</b><span>Если бы я тебя не встретил, я бы сейчас не был так счастлив.</span></div>
<div class="eg"><b>If he weren't so lazy, he would have finished it yesterday.</b><span>Не будь он таким ленивым, он бы закончил это вчера.</span></div>
<p>Вместо would можно использовать <b>could have / might have</b> — для возможности.</p>
<div class="tip">⚠️ В части с if не ставится would: <s>If I would have known</s> → <b>If I had known</b>, I would have helped.</div>
<div class="tip">⚠️ Не теряйте have: <s>I would helped you</s> → <b>I would have helped you</b>.</div>`,
    ex: [
      { q: "If I ___ about the party, I would have come.", o: ["would know","had known","have known","knew"], a: 1, e: "Третий тип: If + had + V3." },
      { q: "If she had taken a taxi, she ___ late.", o: ["wouldn't have been","won't be","hadn't been","wouldn't be"], a: 0, e: "Результат в прошлом — would have + V3." },
      { q: "If I had accepted that job in London, I ___ there now.", o: ["would have lived","will live","had lived","would live"], a: 3, e: "Смешанный: прошлое условие → настоящий результат (now)." },
      { q: "If he ___ so shy, he would have asked her to dance.", o: ["isn't","wouldn't be","weren't","hadn't"], a: 2, e: "Смешанный: постоянная черта сейчас → результат в прошлом." },
      { q: "We ___ the match if our goalkeeper hadn't been injured.", o: ["could win","could have won","can win","had won"], a: 1, e: "could have + V3 — возможность в прошлом." },
      { q: "Choose the correct sentence.", o: ["If I had seen him, I would have told him.","If I had seen him, I would told him.","If I saw him, I would have tell him.","If I would have seen him, I would have told him."], a: 0, e: "If + had V3, would have V3." },
      { q: "If you hadn't reminded me, I ___ forgotten her birthday.", o: ["had","would","will have","would have"], a: 3, e: "would have + V3." },
      { q: "If I ___ my phone at home, I could call you now.", o: ["haven't left","wouldn't leave","hadn't left","didn't leave"], a: 2, e: "Смешанный: прошлое (оставил) → настоящее (could call now)." }
    ]
  },
  {
    id: "reported-speech",
    lvl: "B2",
    title: "Reported Speech",
    sub: "Косвенная речь",
    html: `<p>Косвенная речь передаёт чужие слова без цитаты. Если вводный глагол стоит в прошедшем (<b>said, told, asked</b>), время в придаточном обычно <b>«сдвигается назад»</b>. В русском такого сдвига нет — отсюда главные ошибки.</p>
<table class="g"><tr><th>Прямая речь</th><th>Косвенная речь</th></tr>
<tr><td>Present Simple: "I work."</td><td>Past Simple: he said he worked</td></tr>
<tr><td>Present Continuous: "I'm working."</td><td>Past Continuous: he was working</td></tr>
<tr><td>Past Simple / Present Perfect</td><td>Past Perfect: he had worked</td></tr>
<tr><td>will</td><td>would</td></tr>
<tr><td>can / may</td><td>could / might</td></tr></table>
<p>Меняются и слова места/времени: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there.</p>
<div class="eg"><b>She said she was tired.</b><span>Она сказала, что устала. ("I'm tired.")</span></div>
<div class="eg"><b>He told me he would call the next day.</b><span>Он сказал мне, что позвонит на следующий день.</span></div>
<div class="eg"><b>They said they had already eaten.</b><span>Они сказали, что уже поели.</span></div>
<h3>Вопросы и просьбы</h3>
<div class="rule">asked + <b>if/whether</b> / wh-word + <b>подлежащее + глагол</b> (прямой порядок!)</div>
<div class="eg"><b>She asked me where I lived.</b><span>Она спросила, где я живу.</span></div>
<div class="eg"><b>He asked if I liked jazz.</b><span>Он спросил, люблю ли я джаз.</span></div>
<div class="eg"><b>The doctor told me to stay in bed.</b><span>Врач велел мне оставаться в постели.</span></div>
<div class="eg"><b>Mum asked me not to be late.</b><span>Мама попросила меня не опаздывать.</span></div>
<div class="tip">⚠️ В косвенном вопросе нет инверсии и do: <s>She asked where did I live</s> → <b>She asked where I lived</b>.</div>
<div class="tip">⚠️ <b>tell</b> требует, кому: <s>He said me</s> → <b>He told me</b> / <b>He said to me</b>.</div>`,
    ex: [
      { q: "'I am hungry,' she said. → She said she ___ hungry.", o: ["is","was","has been","will be"], a: 1, e: "Present Simple → Past Simple." },
      { q: "'I will help you,' he said. → He said he ___ help me.", o: ["would","can","had","will"], a: 0, e: "will → would." },
      { q: "'Where do you live?' → She asked me where ___ .", o: ["I live did","did I live","do I live","I lived"], a: 3, e: "Косвенный вопрос — прямой порядок слов, без did." },
      { q: "He ___ me that he was leaving.", o: ["spoke","said","told","asked"], a: 2, e: "told + кому (me)." },
      { q: "'I've lost my keys,' Tom said. → Tom said he ___ his keys.", o: ["lost","had lost","was losing","has lost"], a: 1, e: "Present Perfect → Past Perfect." },
      { q: "'Do you like jazz?' → He asked ___ I liked jazz.", o: ["if","what","do","that"], a: 0, e: "Общий вопрос → if/whether." },
      { q: "'Don't touch it!' → She told me ___ it.", o: ["don't touch","not touch","to not touching","not to touch"], a: 3, e: "Отрицательная просьба/приказ → not to + V." },
      { q: "'I'll see you tomorrow.' → She said she would see me ___ .", o: ["the day before","tomorrow","the next day","yesterday"], a: 2, e: "tomorrow → the next day." },
      { q: "'I can swim.' → He said he ___ swim.", o: ["must","could","can","may"], a: 1, e: "can → could." }
    ]
  },
  {
    id: "modals-of-deduction",
    lvl: "B2",
    title: "Modals of Deduction",
    sub: "Модальные глаголы предположения: must / might / can't (have done)",
    html: `<p>Эти модальные глаголы выражают <b>степень уверенности</b>: насколько мы уверены, что что-то правда. Это логические выводы, а не обязанности.</p>
<table class="g"><tr><th>Уверенность</th><th>Настоящее</th><th>Прошлое</th></tr>
<tr><td>почти 100% «да»</td><td>must be</td><td>must have been</td></tr>
<tr><td>возможно (50%)</td><td>might / may / could be</td><td>might / may / could have been</td></tr>
<tr><td>почти 100% «нет»</td><td>can't / couldn't be</td><td>can't / couldn't have been</td></tr></table>
<div class="rule">настоящее: modal + <b>V</b> / <b>be V-ing</b> &nbsp;|&nbsp; прошлое: modal + <b>have + V3</b></div>
<div class="eg"><b>She must be at home — the lights are on.</b><span>Она, должно быть, дома — свет горит.</span></div>
<div class="eg"><b>He might be stuck in traffic.</b><span>Возможно, он застрял в пробке.</span></div>
<div class="eg"><b>That can't be Anna — she's in Paris.</b><span>Это не может быть Анна — она в Париже.</span></div>
<div class="eg"><b>You must have been tired after the flight.</b><span>Ты, наверное, устал после перелёта.</span></div>
<div class="eg"><b>I can't find my wallet. I might have left it in the café.</b><span>Не могу найти кошелёк. Может, я оставил его в кафе.</span></div>
<div class="eg"><b>He can't have seen us — he didn't say hello.</b><span>Он не мог нас видеть — он не поздоровался.</span></div>
<div class="tip">⚠️ Противоположность must (вывод) — <b>can't</b>, а не mustn't: <s>He mustn't be at work, it's Sunday</s> → <b>He can't be at work</b>.</div>
<div class="tip">⚠️ Для прошлого — have + V3: <s>She must was ill</s> → <b>She must have been ill</b>.</div>`,
    ex: [
      { q: "He's been working for 12 hours. He ___ exhausted.", o: ["must be","mustn't be","can be","can't be"], a: 0, e: "Уверенный вывод «да» — must." },
      { q: "That ___ Arman's car. He sold it last month.", o: ["must be","mustn't be","should be","can't be"], a: 3, e: "Уверенный вывод «нет» — can't." },
      { q: "The ground is wet. It ___ during the night.", o: ["must rain","can't have rained","must have rained","might rain"], a: 2, e: "Вывод о прошлом — must have + V3." },
      { q: "I'm not sure where Lilit is. She ___ in the library.", o: ["can't be","might be","must to be","must have"], a: 1, e: "Неуверенность — might be." },
      { q: "You ___ seen her yesterday — she was in Tbilisi.", o: ["can't have","might have","should have","must have"], a: 0, e: "Невозможно в прошлом — can't have + V3." },
      { q: "Choose the correct sentence.", o: ["She must forgotten.","She must had forgotten.","She must have forgot.","She must have forgotten."], a: 3, e: "must have + V3 (forgotten)." },
      { q: "He didn't answer. He ___ have been asleep, I'm not sure.", o: ["must","can't","may","should"], a: 2, e: "Возможность (не уверен) — may/might have." },
      { q: "They ___ be playing football now — it's dark outside.", o: ["need","can't","must","mustn't"], a: 1, e: "Вывод «нет» о настоящем процессе — can't be V-ing." }
    ]
  },
  {
    id: "wish-if-only",
    lvl: "B2",
    title: "Wish / If only",
    sub: "Сожаления и желания",
    html: `<p><b>Wish</b> и <b>if only</b> (более эмоционально) выражают сожаление о том, что реальность не такая, как хотелось бы. Главное — время после wish <b>сдвигается назад</b>.</p>
<table class="g"><tr><th>Сожаление о…</th><th>Форма</th><th>Пример</th></tr>
<tr><td>настоящем</td><td>wish + <b>Past Simple</b></td><td>I wish I had more time.</td></tr>
<tr><td>прошлом</td><td>wish + <b>Past Perfect</b></td><td>I wish I had studied medicine.</td></tr>
<tr><td>раздражающем поведении других</td><td>wish + <b>would + V</b></td><td>I wish you would stop talking.</td></tr>
<tr><td>способности</td><td>wish + <b>could + V</b></td><td>I wish I could fly.</td></tr></table>
<div class="eg"><b>I wish I lived closer to the sea.</b><span>Жаль, что я не живу ближе к морю.</span></div>
<div class="eg"><b>If only I knew the answer!</b><span>Если бы я только знал ответ!</span></div>
<div class="eg"><b>I wish I hadn't said that.</b><span>Жаль, что я это сказал.</span></div>
<div class="eg"><b>If only we had booked the tickets earlier.</b><span>Если бы только мы заказали билеты раньше.</span></div>
<div class="eg"><b>I wish it would stop raining.</b><span>Хоть бы дождь прекратился.</span></div>
<div class="eg"><b>She wishes she could speak Italian.</b><span>Ей бы хотелось говорить по-итальянски.</span></div>
<p>С be в формальной речи используют <b>were</b> для всех лиц: <b>I wish I were taller.</b></p>
<div class="tip">⚠️ Русское «жаль, что я не знаю» — не Present: <s>I wish I know</s> → <b>I wish I knew</b>.</div>
<div class="tip">⚠️ Не используйте would о себе: <s>I wish I would be rich</s> → <b>I wish I were rich</b>.</div>`,
    ex: [
      { q: "I wish I ___ more money. I can't afford a car.", o: ["had","would have","had had","have"], a: 0, e: "Сожаление о настоящем — wish + Past Simple." },
      { q: "I wish I ___ to the concert last night. Everyone says it was great.", o: ["would go","go","went","had gone"], a: 3, e: "Сожаление о прошлом — wish + Past Perfect." },
      { q: "I wish you ___ leaving your socks on the floor!", o: ["stopped","had stopped","would stop","stop"], a: 2, e: "Раздражение чужим поведением — wish + would." },
      { q: "If only I ___ speak Chinese — I'd get that job.", o: ["can","could","would","had"], a: 1, e: "Способность — wish/if only + could." },
      { q: "She wishes she ___ so rude to her mother yesterday.", o: ["hadn't been","wouldn't be","isn't","wasn't"], a: 0, e: "Прошлое — hadn't been." },
      { q: "Choose the correct sentence.", o: ["I wish I had be taller.","I wish I am taller.","I wish I would be taller.","I wish I were taller."], a: 3, e: "Настоящее: wish + were/was." },
      { q: "If only it ___ so cold today!", o: ["wouldn't","isn't","weren't","hadn't"], a: 2, e: "Настоящее: if only + Past (weren't)." },
      { q: "I wish I ___ that email. Now my boss is angry.", o: ["didn't send","hadn't sent","wouldn't send","don't send"], a: 1, e: "Сожаление о прошлом действии — hadn't + V3." }
    ]
  },
  {
    id: "inversion",
    lvl: "C1",
    title: "Inversion",
    sub: "Инверсия для эмфазы: Never have I…, Not only… but also",
    html: `<p>Инверсия — это <b>вопросительный порядок слов в утвердительном предложении</b>. Она появляется после отрицательных или ограничительных наречий, вынесенных в начало, и делает речь более эмфатичной и формальной. Типично для письма, речей, эссе.</p>
<div class="rule">Negative adverbial + <b>auxiliary + subject</b> + main verb</div>
<table class="g"><tr><th>Начало</th><th>Пример</th></tr>
<tr><td>Never / Rarely / Seldom</td><td>Never have I seen such a mess.</td></tr>
<tr><td>Not only … but also</td><td>Not only is she smart, but she is also kind.</td></tr>
<tr><td>Hardly … when / No sooner … than</td><td>No sooner had we arrived than it started to rain.</td></tr>
<tr><td>Not until</td><td>Not until I got home did I notice the mistake.</td></tr>
<tr><td>Only then / Only after / Only when</td><td>Only then did I understand.</td></tr>
<tr><td>Under no circumstances / On no account</td><td>Under no circumstances should you open this door.</td></tr>
<tr><td>Little</td><td>Little did he know what was waiting for him.</td></tr></table>
<div class="eg"><b>Never have I tasted such delicious dolma.</b><span>Никогда я не пробовал такой вкусной толмы.</span></div>
<div class="eg"><b>Not only did he lose his job, but he also lost his house.</b><span>Он не только потерял работу, но и лишился дома.</span></div>
<div class="eg"><b>Hardly had I closed my eyes when the phone rang.</b><span>Едва я закрыл глаза, как зазвонил телефон.</span></div>
<div class="eg"><b>Little did they know that the police were watching.</b><span>Они и не подозревали, что полиция за ними следит.</span></div>
<h3>Инверсия в условных (без if)</h3>
<div class="eg"><b>Had I known, I would have come.</b><span>Знай я об этом, я бы пришёл. (= If I had known)</span></div>
<div class="eg"><b>Should you need help, call me.</b><span>Если понадобится помощь, звоните. (= If you should need)</span></div>
<div class="tip">⚠️ Нужен вспомогательный глагол, как в вопросе: <s>Never I have seen</s> → <b>Never have I seen</b>; <s>Not only he lost</s> → <b>Not only did he lose</b>.</div>
<div class="tip">⚠️ Пары фиксированы: <b>No sooner … than</b>, <b>Hardly/Scarcely … when</b>. Не <s>No sooner … when</s>.</div>`,
    ex: [
      { q: "Never ___ such a beautiful sunset.", o: ["have I seen","I saw","did I saw","I have seen"], a: 0, e: "После Never в начале — инверсия: have I seen." },
      { q: "Not only ___ late, but he also forgot the documents.", o: ["he is","did he was","he was","was he"], a: 3, e: "Not only + инверсия: was he." },
      { q: "No sooner had we sat down ___ the lights went out.", o: ["when","that","than","then"], a: 2, e: "Устойчивая пара: No sooner … than." },
      { q: "Hardly ___ the house when it started to snow.", o: ["I left","had I left","I had left","did I leave"], a: 1, e: "Hardly + had + subject + V3 … when." },
      { q: "___ did I realise how much I had missed home.", o: ["Only when I returned","Never when","Rarely when","Not until"], a: 0, e: "Only when + clause, затем инверсия: did I realise." },
      { q: "Under no circumstances ___ leave the building during the test.", o: ["candidates must","do candidates","candidates should","should candidates"], a: 3, e: "Under no circumstances + инверсия (should candidates)." },
      { q: "___ I known about the problem, I would have helped.", o: ["Did","If","Had","Have"], a: 2, e: "Условная инверсия: Had I known = If I had known." },
      { q: "Little ___ that his life was about to change.", o: ["he did know","did he know","knew he","he knew"], a: 1, e: "Little + did + subject + V." },
      { q: "Choose the correct sentence.", o: ["Rarely do we go out these days.","Rarely go we out these days.","Rarely we do go out these days.","Rarely we go out these days."], a: 0, e: "Rarely + do + subject + V." }
    ]
  },
  {
    id: "cleft-sentences",
    lvl: "C1",
    title: "Cleft Sentences",
    sub: "Расщеплённые предложения: It was… that, What I need is…",
    html: `<p>Cleft sentences («расщеплённые предложения») выделяют одну часть предложения, делая на ней <b>логическое ударение</b>. В русском мы для этого используем интонацию или слова «именно», «как раз», «вот что» — в английском меняют структуру.</p>
<h3>1. It-cleft</h3>
<div class="rule"><b>It is / It was</b> + выделяемая часть + <b>that / who</b> + остальное</div>
<div class="eg"><b>It was my sister who broke the vase, not me.</b><span>Это моя сестра разбила вазу, а не я.</span></div>
<div class="eg"><b>It's the price that worries me.</b><span>Меня беспокоит именно цена.</span></div>
<div class="eg"><b>It was in Yerevan that they first met.</b><span>Именно в Ереване они впервые встретились.</span></div>
<div class="eg"><b>It wasn't until midnight that he came home.</b><span>Он пришёл домой только в полночь.</span></div>
<h3>2. What-cleft (pseudo-cleft)</h3>
<div class="rule"><b>What</b> + subject + verb + <b>is / was</b> + выделяемая часть</div>
<div class="eg"><b>What I need is a long holiday.</b><span>Что мне нужно — так это долгий отпуск.</span></div>
<div class="eg"><b>What surprised me was his calm.</b><span>Что меня удивило, так это его спокойствие.</span></div>
<div class="eg"><b>What we did was (to) call the police.</b><span>Что мы сделали — вызвали полицию.</span></div>
<h3>Другие варианты</h3>
<p><b>All I want is…</b> (всё, что мне нужно…), <b>The reason why… is that…</b>, <b>The thing that… is…</b>, <b>The place where…</b></p>
<div class="eg"><b>All I want is some peace and quiet.</b><span>Всё, чего я хочу, — немного тишины и покоя.</span></div>
<div class="tip">⚠️ Не путайте what и that в начале: <s>That I need is rest</s> → <b>What I need is rest</b>.</div>
<div class="tip">⚠️ В it-cleft глагол be согласуется с it, а не с выделенным словом: <s>It were the children who…</s> → <b>It was the children who…</b></div>`,
    ex: [
      { q: "___ I really need is a good night's sleep.", o: ["Which","It","That","What"], a: 3, e: "What-cleft: What + clause + is …" },
      { q: "It was Narek ___ told me the news, not Ani.", o: ["which","what","who","whom he"], a: 2, e: "It-cleft о человеке — who (или that)." },
      { q: "It ___ until I moved abroad that I appreciated my family.", o: ["isn't","wasn't","didn't","hadn't"], a: 1, e: "It wasn't until … that … — только тогда." },
      { q: "What annoys me ___ the constant noise.", o: ["is","it is","that","are"], a: 0, e: "What-clause — единственное число: is." },
      { q: "All I want ___ to be left alone.", o: ["are","it is","that","is"], a: 3, e: "All I want is …" },
      { q: "It was in 2015 ___ we moved to Gyumri.", o: ["when that","which","that","what"], a: 2, e: "It-cleft: It was + время + that." },
      { q: "Choose the sentence that emphasises 'the weather'.", o: ["The weather spoiled our trip.","It was the weather that spoiled our trip.","Our trip was spoiled.","What our trip was spoiled the weather."], a: 1, e: "It was X that … выделяет X." },
      { q: "___ she did next was completely unexpected.", o: ["What","Which","That","It"], a: 0, e: "What + subject + verb как подлежащее." }
    ]
  },
  {
    id: "advanced-linking-words",
    lvl: "C1",
    title: "Advanced Linking Words",
    sub: "Связки: despite / whereas / nevertheless / provided that",
    html: `<p>Продвинутые связки делают речь логичной и «взрослой» — особенно в эссе, письмах и на собеседованиях. Главная трудность — <b>какая грамматика идёт после связки</b>: существительное, -ing или целое предложение.</p>
<table class="g"><tr><th>Значение</th><th>+ noun / V-ing</th><th>+ clause</th><th>отдельное предложение</th></tr>
<tr><td>уступка (несмотря на)</td><td>despite, in spite of</td><td>although, even though</td><td>nevertheless, however, nonetheless</td></tr>
<tr><td>контраст</td><td>unlike</td><td>whereas, while</td><td>on the other hand, in contrast</td></tr>
<tr><td>условие</td><td>in case of</td><td>provided (that), as long as, unless</td><td>otherwise</td></tr>
<tr><td>причина/следствие</td><td>due to, owing to, because of</td><td>since, as</td><td>therefore, consequently, hence</td></tr></table>
<div class="rule"><b>Despite</b> + noun / V-ing &nbsp;|&nbsp; <b>Although</b> + subject + verb</div>
<div class="eg"><b>Despite the rain, we went hiking.</b><span>Несмотря на дождь, мы пошли в поход.</span></div>
<div class="eg"><b>In spite of feeling ill, she went to work.</b><span>Несмотря на плохое самочувствие, она пошла на работу.</span></div>
<div class="eg"><b>The plan is risky. Nevertheless, we should try.</b><span>План рискованный. Тем не менее нам стоит попробовать.</span></div>
<div class="eg"><b>My brother loves cities, whereas I prefer the countryside.</b><span>Мой брат любит города, тогда как я предпочитаю деревню.</span></div>
<div class="eg"><b>You can borrow my car provided that you drive carefully.</b><span>Можешь взять мою машину при условии, что будешь ездить аккуратно.</span></div>
<div class="eg"><b>The flight was delayed due to fog.</b><span>Рейс задержали из-за тумана.</span></div>
<div class="eg"><b>Sales fell; consequently, the company cut costs.</b><span>Продажи упали; следовательно, компания сократила расходы.</span></div>
<div class="tip">⚠️ После despite не бывает of и предложения: <s>Despite of the rain</s>, <s>Despite it was raining</s> → <b>Despite the rain</b> / <b>Despite the fact that it was raining</b>.</div>
<div class="tip">⚠️ Nevertheless/however не соединяют два предложения запятой: <s>It was cold, nevertheless we swam</s> → <b>It was cold. Nevertheless, we swam.</b></div>`,
    ex: [
      { q: "___ the heavy traffic, we arrived on time.", o: ["Even though","Whereas","Although","Despite"], a: 3, e: "Перед существительным — despite." },
      { q: "___ it was late, they kept working.", o: ["Despite","In spite of","Although","Due to"], a: 2, e: "Перед предложением (subject + verb) — although." },
      { q: "The hotel was expensive. ___, it was worth every penny.", o: ["Provided","Nevertheless","Whereas","Despite"], a: 1, e: "Отдельное предложение с противопоставлением — Nevertheless." },
      { q: "Some people love winter, ___ others can't stand it.", o: ["whereas","despite","nevertheless","therefore"], a: 0, e: "Контраст двух частей — whereas." },
      { q: "You can go to the party ___ you're back by midnight.", o: ["whereas","unless","despite","provided that"], a: 3, e: "Условие — provided that." },
      { q: "In spite ___ tired, he finished the marathon.", o: ["he was","of he was","of being","being"], a: 2, e: "In spite of + V-ing." },
      { q: "The match was cancelled ___ the storm.", o: ["because","due to","although","since"], a: 1, e: "Причина + существительное — due to." },
      { q: "Choose the correct sentence.", o: ["Despite the cold, we swam.","Despite that cold, but we swam.","Despite of the cold, we swam.","Despite it was cold, we swam."], a: 0, e: "Despite + noun, без of." },
      { q: "We won't finish on time ___ we get more help.", o: ["whereas","as long as","provided","unless"], a: 3, e: "unless = if not: если не получим помощь." }
    ]
  }
];
