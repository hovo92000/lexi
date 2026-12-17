Object.assign(window.GRAMMAR_HY = window.GRAMMAR_HY || {}, {
  "to-be": {
    sub: "«Լինել» բայը",
    html: `
<p>Հայերենում «Ես բժիշկ եմ», «Նա տանն է» նախադասություններում մենք օգտագործում ենք <i>եմ, ես, է, ենք, եք, են</i> օժանդակ բայը։ Անգլերենում էլ նույն տրամաբանությունն է․ յուրաքանչյուր այսպիսի նախադասության մեջ պետք է <b>to be</b> բայը՝ <b>am / is / are</b> ձևով, և այն երբեք չի կարելի բաց թողնել։</p>
<h3>Երբ ենք օգտագործում</h3>
<ul>
<li>ով ես / ինչ է սա․ <i>I am a teacher.</i></li>
<li>որտեղ է ինչ-որ մեկը գտնվում․ <i>She is at home.</i></li>
<li>տարիք, վիճակ, հատկանիշ․ <i>I am 30. We are tired. It is cold.</i></li>
</ul>
<h3>Ձևը</h3>
<table class="g">
<tr><th></th><th>Հաստատական</th><th>Ժխտական</th><th>Հարցական</th></tr>
<tr><td>I</td><td>I am (I'm)</td><td>I am not (I'm not)</td><td>Am I?</td></tr>
<tr><td>he / she / it</td><td>is ('s)</td><td>is not (isn't)</td><td>Is he?</td></tr>
<tr><td>you / we / they</td><td>are ('re)</td><td>are not (aren't)</td><td>Are you?</td></tr>
</table>
<div class="rule">Հարց․ <b>Am / Is / Are</b> + ենթակա + ...?<br>Կարճ պատասխան․ Yes, I <b>am</b>. / No, she <b>isn't</b>.</div>
<h3>Օրինակներ</h3>
<div class="eg"><b>I am from Armenia.</b><span>Ես Հայաստանից եմ։</span></div>
<div class="eg"><b>My brother is a doctor.</b><span>Եղբայրս բժիշկ է։</span></div>
<div class="eg"><b>We are hungry.</b><span>Մենք սոված ենք։</span></div>
<div class="eg"><b>The keys aren't on the table.</b><span>Բանալիները սեղանին չեն։</span></div>
<div class="eg"><b>Is it expensive?</b><span>Դա թա՞նկ է։</span></div>
<div class="eg"><b>Are your parents at home? — Yes, they are.</b><span>Ծնողներդ տա՞նն են։ — Այո։</span></div>
<div class="tip">⚠️ Բայը բաց մի՛ թող․ <s>She very nice</s>, <s>I hungry</s> — ճիշտ է <b>She is very nice</b>, <b>I am hungry</b>։ Ինչպես հայերենում չենք ասի «Ես սոված», այնպես էլ անգլերենում to be-ն պարտադիր է։</div>
<div class="tip">⚠️ Տարիքը նույնպես to be-ով է․ <s>I have 25 years</s> — ճիշտ է <b>I am 25</b> (կամ <b>I am 25 years old</b>)։ Հայերենում էլ ասում ենք «25 տարեկան եմ», ոչ թե «25 տարի ունեմ»։</div>
<div class="tip">⚠️ Կարճ հաստատական պատասխանում չենք կրճատում․ <s>Yes, I'm.</s> — ճիշտ է <b>Yes, I am.</b></div>
`,
    e: [
      "I-ի հետ միշտ am է։",
      "Տարիքն արտահայտում ենք to be բայով․ sister = she → is։",
      "we-ի հետ օգտագործում ենք are։",
      "Brother = he → հարցը սկսվում է Is-ով։",
      "They → are, ժխտական՝ are not (aren't)։",
      "to be բայը չի կարելի բաց թողնել․ she → is։",
      "It → is։ Եղանակը նկարագրում ենք It is-ով։",
      "Կարճ հաստատական պատասխանում չենք կրճատում՝ Yes, I am.",
      "Children-ը հոգնակի է (they) → are։",
      "Իմաստով պետք է ժխտական․ book = it → isn't։"
    ]
  },
  "articles": {
    sub: "Հոդեր",
    html: `
<p>Հոդը գոյականից առաջ դրվող փոքրիկ բառ է, որը ցույց է տալիս՝ առարկան «ինչ-որ մեկն է, շատերից մեկը», թե «կոնկրետ, հենց այն»։ Հայերենում նման դեր ունեն «մի» բառը (<i>մի գիրք</i>) և որոշյալ հոդը՝ <i>-ը / -ն</i> (<i>գիրքը, տունը</i>), բայց անգլերենում հոդը դրվում է բառից առաջ, օգտագործվում է շատ ավելի հաճախ և ունի իր խիստ կանոնները։ Դրա համար էլ սա ամենատարածված սխալներից մեկն է։</p>
<h3>A / An — «ինչ-որ, մի»</h3>
<p>Օգտագործում ենք <b>հաշվելի</b> գոյականի հետ <b>եզակի</b> թվով, երբ դրա մասին խոսում ենք առաջին անգամ կամ նշում ենք մասնագիտությունը։</p>
<div class="rule"><b>a</b> + բաղաձայն հնչյուն․ a book, a university<br><b>an</b> + ձայնավոր հնչյուն․ an apple, an hour</div>
<p>Կարևորը <i>հնչյունն</i> է, ոչ թե տառը․ <i>a university</i> ([ju] հնչյուն), <i>an hour</i> (h-ն չի կարդացվում)։</p>
<h3>The — «հենց այն»</h3>
<ul>
<li>առարկան արդեն նշվել է, կամ պարզ է, թե որի մասին է խոսքը․ <i>Close the door.</i></li>
<li>աշխարհում միակը․ <i>the sun, the moon, the sky</i></li>
<li>գերադրական աստիճանի հետ․ <i>the best</i></li>
</ul>
<h3>Առանց հոդի</h3>
<p>Հոգնակի և անհաշվելի գոյականներն ընդհանուր իմաստով, անունները, երկրների և քաղաքների մեծ մասը, ճաշերը (նախաճաշ, ճաշ, ընթրիք)․ <i>I like cats. Water is important. I live in Armenia.</i></p>
<h3>Օրինակներ</h3>
<div class="eg"><b>I have a dog. The dog is very friendly.</b><span>Ես մի շուն ունեմ։ Շունը շատ ընկերասեր է։</span></div>
<div class="eg"><b>She is an engineer.</b><span>Նա ինժեներ է։</span></div>
<div class="eg"><b>Can you open the window?</b><span>Կարո՞ղ ես բացել պատուհանը։ (կոնկրետը՝ այս սենյակում)</span></div>
<div class="eg"><b>The sun is hot.</b><span>Արևը տաք է։</span></div>
<div class="eg"><b>I love music.</b><span>Ես սիրում եմ երաժշտություն (ընդհանրապես)։</span></div>
<div class="eg"><b>We had dinner at home.</b><span>Մենք տանն ընթրեցինք։</span></div>
<div class="tip">⚠️ Մասնագիտության հետ հոդը պարտադիր է․ <s>I am teacher</s> — ճիշտ է <b>I am a teacher</b>։ Հայերենում ասում ենք «ուսուցիչ եմ» առանց «մի»-ի, բայց անգլերենում a-ն պետք է։</div>
<div class="tip">⚠️ Մի՛ դիր the, երբ խոսում ես «ընդհանրապես»․ <s>The life is beautiful</s> — ճիշտ է <b>Life is beautiful</b>։ Հայերենում ասում ենք «Կյանքը գեղեցիկ է»՝ -ը հոդով, բայց անգլերենում այստեղ the չի դրվում։</div>
`,
    e: [
      "Մասնագիտություն → a/an․ engineer-ը սկսվում է ձայնավոր հնչյունով → an։",
      "Առաջին անգամ ենք նշում, «ինչ-որ» հեռախոս, բաղաձայն հնչյուն → a։",
      "Լուսինը մեկն է → the։",
      "University-ն սկսվում է [ju] հնչյունով (բաղաձայն) → a։",
      "h տառը չի կարդացվում, հնչյունը ձայնավոր է → an hour։",
      "Անհաշվելի գոյական ընդհանուր իմաստով՝ առանց հոդի։",
      "Կատվին արդեն նշել ենք → the cat։",
      "Պարզ է, թե որ դուռը՝ այս սենյակինը → the։",
      "Երկրների մեծ մասի անունների հետ հոդ պետք չէ։",
      "Գերադրական աստիճանը միշտ the-ով է։"
    ]
  },
  "plural-nouns": {
    sub: "Գոյականների հոգնակի թիվը",
    html: `
<p>«Շատ» առարկաների մասին ասելու համար գոյականին սովորաբար ավելացնում են <b>-s</b>, ինչպես հայերենում՝ <i>-եր / -ներ</i>։ Բայց կան ուղղագրական մի քանի կանոններ և բացառությունների խումբ, որոնք պետք է հիշել։</p>
<h3>Հիմնական կանոնները</h3>
<table class="g">
<tr><th>Կանոն</th><th>Օրինակ</th></tr>
<tr><td>բառերի մեծ մասը․ + s</td><td>book → books, car → cars</td></tr>
<tr><td>-s, -ss, -sh, -ch, -x, -o․ + es</td><td>bus → buses, box → boxes, watch → watches, tomato → tomatoes</td></tr>
<tr><td>բաղաձայն + y → ies</td><td>city → cities, baby → babies</td></tr>
<tr><td>ձայնավոր + y․ + s</td><td>day → days, boy → boys</td></tr>
<tr><td>-f / -fe → ves</td><td>knife → knives, wife → wives, leaf → leaves</td></tr>
</table>
<h3>Բացառություններ (հիշի՛ր)</h3>
<table class="g">
<tr><th>Եզակի</th><th>Հոգնակի</th></tr>
<tr><td>man / woman</td><td>men / women</td></tr>
<tr><td>child</td><td>children</td></tr>
<tr><td>person</td><td>people</td></tr>
<tr><td>foot / tooth</td><td>feet / teeth</td></tr>
<tr><td>mouse</td><td>mice</td></tr>
<tr><td>fish / sheep</td><td>fish / sheep (չեն փոխվում)</td></tr>
</table>
<h3>Օրինակներ</h3>
<div class="eg"><b>I have two brothers.</b><span>Ես երկու եղբայր ունեմ։</span></div>
<div class="eg"><b>There are many people here.</b><span>Այստեղ շատ մարդ կա։</span></div>
<div class="eg"><b>The children are sleeping.</b><span>Երեխաները քնած են։</span></div>
<div class="eg"><b>Brush your teeth!</b><span>Ատամներդ լվա՛։</span></div>
<div class="eg"><b>We visited three cities.</b><span>Մենք երեք քաղաք այցելեցինք։</span></div>
<div class="tip">⚠️ People-ն արդեն հոգնակի է․ <s>peoples are</s>, <s>people is</s> — ճիշտ է <b>people are</b>։</div>
<div class="tip">⚠️ Մեկից մեծ թվից հետո միշտ հոգնակի է․ <s>five year</s> — ճիշտ է <b>five years</b>։ Հայերենում թվից հետո գոյականը եզակի է («հինգ տարի», «երկու եղբայր»), իսկ անգլերենում՝ հոգնակի։ <b>news</b>, <b>advice</b>, <b>information</b> բառերը -s-ով հոգնակի ձև չունեն։</div>
`,
    e: [
      "Child → children (բացառություն)։",
      "-x-ից հետո ավելացնում ենք -es։",
      "Բաղաձայն + y → ies։",
      "Tomato → tomatoes (+es)։",
      "person-ի սովորական հոգնակին people է։",
      "Foot → feet (բացառություն)։",
      "-fe → ves․ knife → knives։",
      "Ձայնավոր + y․ պարզապես + s → keys։",
      "Woman → women (բացառություն)։",
      "Fish-ը հոգնակիում սովորաբար չի փոխվում։"
    ]
  },
  "present-simple": {
    sub: "Ներկա պարզ ժամանակ",
    html: `
<p><b>Present Simple</b>-ը նկարագրում է այն, ինչ տեղի է ունենում <b>պարբերաբար, սովորաբար, միշտ</b>, ինչպես նաև փաստեր և սովորություններ։ Ոչ թե «հիմա, այս պահին», այլ «ընդհանրապես»։</p>
<h3>Երբ ենք օգտագործում</h3>
<ul>
<li>սովորություններ և առօրյա․ <i>I get up at 7.</i></li>
<li>փաստեր․ <i>Water boils at 100 degrees.</i></li>
<li>մշտական իրավիճակներ․ <i>She lives in Gyumri.</i></li>
<li>չվացուցակներ, ժամանակացույցեր․ <i>The train leaves at 9.</i></li>
</ul>
<h3>Ձևը</h3>
<div class="rule">I / you / we / they + <b>V</b><br>he / she / it + <b>V-s</b> (works, goes, watches, studies)</div>
<div class="rule">Ժխտական․ I / you / we / they + <b>don't</b> + V<br>he / she / it + <b>doesn't</b> + V (առանց -s-ի)</div>
<div class="rule">Հարց․ <b>Do</b> / <b>Does</b> + ենթակա + V?<br>Do you work? — Yes, I do. / Does he work? — No, he doesn't.</div>
<p>Ուղղագրություն․ go → goes, do → does, watch → watches, study → studies, have → <b>has</b>։</p>
<h3>Օրինակներ</h3>
<div class="eg"><b>I work in an office.</b><span>Ես գրասենյակում եմ աշխատում։</span></div>
<div class="eg"><b>My mother cooks every day.</b><span>Մայրիկս ամեն օր ճաշ է պատրաստում։</span></div>
<div class="eg"><b>He doesn't drink coffee.</b><span>Նա սուրճ չի խմում։</span></div>
<div class="eg"><b>Do you speak English?</b><span>Դու անգլերեն խոսո՞ւմ ես։</span></div>
<div class="eg"><b>Where does she live?</b><span>Որտե՞ղ է նա ապրում։</span></div>
<div class="eg"><b>We usually watch films on Fridays.</b><span>Մենք սովորաբար ուրբաթ օրերին ֆիլմեր ենք դիտում։</span></div>
<p><b>Ազդանշան բառեր․</b> always, usually, often, sometimes, never, every day/week, on Mondays, once a week.</p>
<div class="tip">⚠️ Մի՛ կորցրու -s-ը․ <s>He work</s> — ճիշտ է <b>He works</b>։</div>
<div class="tip">⚠️ does/doesn't-ից հետո բայն առանց -s-ի է․ <s>Does she likes?</s>, <s>She doesn't likes</s> — ճիշտ է <b>Does she like?</b>, <b>She doesn't like</b>։</div>
`,
    e: [
      "he/she/it-ի հետ ավելացնում ենք -s․ goes։",
      "I-ի հետ բայն առանց -s-ի է։",
      "Brother = he → speaks։",
      "they-ի հետ ժխտականը՝ don't + V։",
      "Father = he → հարցը Does-ով է։",
      "doesn't-ից հետո բայն առանց -s-ի է։",
      "Հարց․ Where + does + she + live (առանց -s-ի)։",
      "Բաղաձայն + y → ies․ studies։",
      "Փաստ → Present Simple․ water = it → boils։",
      "have-ը he/she/it-ի հետ → has։"
    ]
  },
  "present-continuous": {
    sub: "Ներկա շարունակական ժամանակ",
    html: `
<p><b>Present Continuous</b>-ը ցույց է տալիս գործողություն, որը կատարվում է <b>հենց հիմա</b> կամ ներկա ժամանակահատվածում, ինչպես նաև մոտ ապագայի համար արդեն պլանավորված գործողություն։</p>
<h3>Երբ ենք օգտագործում</h3>
<ul>
<li>խոսքի պահին կատարվող գործողություն․ <i>I'm reading now.</i></li>
<li>ժամանակավոր իրավիճակ․ <i>She's living with her parents this month.</i></li>
<li>պլաններ, որոնց շուրջ արդեն պայմանավորվել ենք․ <i>We're meeting Anna tomorrow.</i></li>
</ul>
<h3>Ձևը</h3>
<div class="rule"><b>am / is / are</b> + <b>V-ing</b><br>I am working. She is working. They are working.</div>
<div class="rule">Ժխտական․ I'm <b>not</b> working. He <b>isn't</b> working.<br>Հարց․ <b>Are</b> you working? <b>Is</b> he working?</div>
<p>-ing-ի ուղղագրություն․ make → making (e-ն ընկնում է), run → running, sit → sitting (կրկնապատկում), lie → lying։</p>
<h3>Present Simple, թե՞ Continuous</h3>
<table class="g">
<tr><th>Present Simple — սովորաբար</th><th>Present Continuous — հիմա</th></tr>
<tr><td>I work in a bank.</td><td>I'm working from home today.</td></tr>
<tr><td>He usually drives to work.</td><td>He's walking today.</td></tr>
</table>
<h3>Օրինակներ</h3>
<div class="eg"><b>Look! It's raining.</b><span>Նայի՛ր։ Անձրև է գալիս։</span></div>
<div class="eg"><b>What are you doing?</b><span>Ի՞նչ ես անում։</span></div>
<div class="eg"><b>The kids are playing outside.</b><span>Երեխաները դրսում խաղում են։</span></div>
<div class="eg"><b>I'm not watching TV, you can turn it off.</b><span>Ես հեռուստացույց չեմ նայում, կարող ես անջատել։</span></div>
<div class="eg"><b>We're flying to Moscow on Sunday.</b><span>Կիրակի օրը մենք թռչում ենք Մոսկվա։</span></div>
<p><b>Ազդանշան բառեր․</b> now, right now, at the moment, today, this week, Look!, Listen!</p>
<div class="tip">⚠️ Մի՛ մոռացիր am/is/are-ը․ <s>I working</s> — ճիշտ է <b>I am working</b>։ Ինչպես հայերենում «աշխատում եմ»-ի մեջ «եմ»-ն է պարտադիր։</div>
<div class="tip">⚠️ Վիճակի բայերը (know, like, love, want, need, understand) սովորաբար Continuous-ով չեն գործածվում․ <s>I am knowing</s> — ճիշտ է <b>I know</b>։</div>
`,
    e: [
      "Գործողություն հենց հիմա → is sleeping։",
      "At the moment → Present Continuous․ am cooking։",
      "You → are, հարցը՝ are you doing։",
      "Look!-ը խոսքի պահին կատարվող գործողության ազդանշան է։",
      "Right now + she → isn't watching։",
      "Know-ն վիճակի բայ է, Continuous-ով չի օգտագործվում։",
      "Run → running (n-ի կրկնապատկում)։",
      "Usually → սովորական գործողություն → Present Simple։",
      "Մոտ ապագայի համար պլանավորված գործողություն → Present Continuous։",
      "Present Continuous-ը you-ի հետ → are։"
    ]
  },
  "there-is-are": {
    sub: "Կա, գտնվում է, առկա է",
    html: `
<p><b>there is / there are</b> կառույցը հայտնում է, որ ինչ-որ տեղ <b>ինչ-որ բան կա / գտնվում է</b>։ Հայերենում սովորաբար սկսում ենք տեղից՝ «Սենյակում սեղան կա»։ Անգլերենում սկսում ենք <b>there is</b>-ով, իսկ տեղը դնում ենք վերջում։</p>
<h3>Ձևը</h3>
<div class="rule"><b>There is</b> (there's) + եզակի / անհաշվելի<br><b>There are</b> + հոգնակի</div>
<table class="g">
<tr><th></th><th>Եզակի</th><th>Հոգնակի</th></tr>
<tr><td>+</td><td>There is a bank near here.</td><td>There are two banks.</td></tr>
<tr><td>−</td><td>There isn't a bank.</td><td>There aren't any banks.</td></tr>
<tr><td>?</td><td>Is there a bank? — Yes, there is.</td><td>Are there any banks? — No, there aren't.</td></tr>
</table>
<p>Անցյալում․ <b>there was / there were</b>։</p>
<h3>Օրինակներ</h3>
<div class="eg"><b>There is a cat on the sofa.</b><span>Բազմոցին մի կատու կա (նստած է)։</span></div>
<div class="eg"><b>There are five people in my family.</b><span>Մեր ընտանիքում հինգ հոգի ենք։</span></div>
<div class="eg"><b>There's some milk in the fridge.</b><span>Սառնարանում կաթ կա։</span></div>
<div class="eg"><b>Is there a pharmacy near here?</b><span>Այստեղ մոտակայքում դեղատուն կա՞։</span></div>
<div class="eg"><b>There aren't any chairs in the room.</b><span>Սենյակում աթոռներ չկան։</span></div>
<div class="eg"><b>There were a lot of people at the party.</b><span>Երեկույթին շատ մարդ կար։</span></div>
<p><b>There is</b> vs <b>it is</b>․ there is — հայտնում ենք, որ ինչ-որ բան կա, it is — նկարագրում ենք արդեն հայտնի առարկան։ <i>There's a car outside. It's red.</i></p>
<div class="tip">⚠️ Բառացի մի՛ թարգմանիր․ <s>In my room is a bed</s> կամ <s>In my room have a bed</s> — ճիշտ է <b>There is a bed in my room</b>։</div>
<div class="tip">⚠️ Հետևի՛ր թվին․ <s>There is many books</s> — ճիշտ է <b>There are many books</b>։</div>
`,
    e: [
      "Մեկ սուպերմարկետ → There is։",
      "Հոգնակի (bedrooms) → are։",
      "Հարց հոգնակիով․ Are there any...?",
      "Water-ն անհաշվելի է → isn't։",
      "Ինչ-որ տեղ ինչ-որ բանի առկայության մասին ասում ենք There is ... + տեղ։",
      "Կարճ պատասխան․ Yes, there is.",
      "Անցյալ + հոգնակի (people) → were։",
      "Նկարագրում ենք արդեն նշված սրճարանը → It's։",
      "Բայը համաձայնեցվում է առաջին գոյականի հետ․ a pen → is։"
    ]
  },
  "pronouns-possessives": {
    sub: "Դերանուններ․ I / me / my / mine",
    html: `
<p>Անգլերենում յուրաքանչյուր դերանուն ունի չորս ձև (հայերենում էլ նման է՝ <i>ես, ինձ, իմ, իմը</i>)։ Կարևոր է հասկանալ, թե <b>ինչ դեր</b> է բառը կատարում նախադասության մեջ։</p>
<table class="g">
<tr><th>Ո՞վ (ենթակա)</th><th>Ո՞ւմ (խնդիր)</th><th>Ո՞ւմ + գոյական</th><th>Ո՞ւմը (առանց գոյականի)</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr>
</table>
<div class="rule"><b>I</b> love <b>her</b>. — ենթակա + բայ + խնդիր<br>This is <b>my</b> bag. = This bag is <b>mine</b>.</div>
<h3>Օրինակներ</h3>
<div class="eg"><b>She called me yesterday.</b><span>Նա երեկ ինձ զանգեց։</span></div>
<div class="eg"><b>Can you help us?</b><span>Կարո՞ղ ես մեզ օգնել։</span></div>
<div class="eg"><b>Their house is big, but ours is small.</b><span>Նրանց տունը մեծ է, իսկ մերը՝ փոքր։</span></div>
<div class="eg"><b>Is this phone yours? — No, it's his.</b><span>Սա քո՞ հեռախոսն է։ — Ոչ, նրանն է։</span></div>
<div class="eg"><b>The dog is eating its food.</b><span>Շունն ուտում է իր կերակուրը։</span></div>
<div class="eg"><b>I washed my car.</b><span>Ես լվացի իմ մեքենան։</span></div>
<h3>«Իր» բառ չկա</h3>
<p>Հայերենի «իր / իրենց» դերանունը անգլերենում առանձին բառ չունի․ այն թարգմանվում է ըստ դեմքի (և սեռի)․ <i>I love my mom. He loves his mom. They love their mom.</i></p>
<div class="tip">⚠️ Բայից և նախդիրից հետո դրվում է խնդրի ձևը․ <s>Give it to I</s>, <s>between you and I</s> — ճիշտ է <b>Give it to me</b>, <b>between you and me</b>։</div>
<div class="tip">⚠️ <b>its</b> (իր — պատկանելություն) ≠ <b>it's</b> (= it is)։ Եվ հիշի՛ր․ his — տղամարդու մասին, her — կնոջ մասին։ Հայերենում «իր»-ը սեռ չի տարբերում, իսկ անգլերենում՝ տարբերում է․ <s>My sister and his husband</s> — ճիշտ է <b>my sister and her husband</b>։</div>
`,
    e: [
      "Բայից հետո պետք է խնդրի ձև → me։",
      "Աննայի ամուսինը → her husband։",
      "Հետևում գոյական չկա → yours։",
      "Ենթակա → we։",
      "Խնդիր բայից հետո → them։",
      "Պատկանելություն → its (առանց ապաթարցի)։",
      "Հետևում գոյական չկա → ours։",
      "Եղբոր «իր» աշխատանքը → his job։",
      "between նախդիրից հետո → me։",
      "Գոյականից առաջ → their։"
    ]
  },
  "can-cant": {
    sub: "Կարողանալ, կարող լինել",
    html: `
<p><b>Can</b>-ը եղանակավորող (մոդալ) բայ է։ Այն թարգմանվում է «կարող եմ / կարողանում եմ, գիտեմ (ինչ-որ բան անել) / կարելի է» և դեմքերով չի փոխվում։</p>
<h3>Երբ ենք օգտագործում</h3>
<ul>
<li>հմտություն․ <i>I can swim.</i> — Ես լողալ գիտեմ։</li>
<li>հնարավորություն․ <i>You can buy tickets online.</i></li>
<li>թույլտվություն․ <i>Can I sit here?</i> — Կարելի՞ է այստեղ նստել։</li>
<li>խնդրանք․ <i>Can you help me?</i> (ավելի քաղաքավարի՝ <i>Could you help me?</i>)</li>
</ul>
<h3>Ձևը</h3>
<div class="rule">Ենթակա + <b>can</b> + V (առանց to-ի, առանց -s-ի)<br>Ժխտական․ <b>can't</b> / cannot + V<br>Հարց․ <b>Can</b> + ենթակա + V?</div>
<table class="g">
<tr><th>+</th><th>−</th><th>?</th></tr>
<tr><td>She can drive.</td><td>She can't drive.</td><td>Can she drive? — Yes, she can.</td></tr>
</table>
<p>Անցյալում․ <b>could / couldn't</b>․ <i>I couldn't sleep last night.</i></p>
<h3>Օրինակներ</h3>
<div class="eg"><b>My son can play the piano.</b><span>Որդիս դաշնամուր նվագել գիտի։</span></div>
<div class="eg"><b>I can't hear you.</b><span>Ես քեզ չեմ լսում։</span></div>
<div class="eg"><b>Can you speak Armenian?</b><span>Դու հայերեն խոսել գիտե՞ս։</span></div>
<div class="eg"><b>You can't park here.</b><span>Այստեղ չի կարելի մեքենա կայանել։</span></div>
<div class="eg"><b>Can I pay by card?</b><span>Կարելի՞ է քարտով վճարել։</span></div>
<div class="eg"><b>When I was five, I could read.</b><span>Երբ հինգ տարեկան էի, արդեն կարդալ գիտեի։</span></div>
<div class="tip">⚠️ can-ից հետո բայը դրվում է առանց to-ի և առանց -s-ի․ <s>He can to swim</s>, <s>She can speaks</s> — ճիշտ է <b>He can swim</b>, <b>She can speak</b>։</div>
<div class="tip">⚠️ Հարցը կազմվում է առանց do-ի․ <s>Do you can help me?</s> — ճիշտ է <b>Can you help me?</b></div>
`,
    e: [
      "Can-ը դեմքերով չի փոխվում և to չի պահանջում։",
      "can-ից հետո բայը դրվում է առանց to-ի։",
      "Խնդրանք․ Can you...? Do-ն can-ի հետ չի օգտագործվում։",
      "Իմաստով՝ «չեմ կարող» → can't։",
      "Can + V առանց փոփոխության։",
      "Կարճ պատասխանը կրկնում է մոդալ բայը․ No, he can't.",
      "Հմտություն անցյալում → could։",
      "Արգելք → can't։",
      "Թույլտվության խնդրանք → Can I...?"
    ]
  }
});
