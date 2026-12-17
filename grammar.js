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

Object.assign(window.GRAMMAR_HY = window.GRAMMAR_HY || {}, {
  "past-simple": { sub: "Անցյալ պարզ ժամանակ", html: `
<p><b>Past Simple</b>-ը նկարագրում է <b>անցյալում ավարտված գործողություն</b>, երբ հայտնի է, թե երբ է այն տեղի ունեցել (երեկ, 2020 թվականին, մեկ շաբաթ առաջ)։ Հայերենում սա մոտավորապես համապատասխանում է անցյալ կատարյալին՝ «գնացի», «տեսա»։</p>
<h3>Կազմությունը</h3>
<div class="rule">Կանոնավոր բայեր՝ V + <b>-ed</b> (work → worked, live → lived, study → studied, stop → stopped)<br>Անկանոն բայեր՝ հատուկ ձև (go → <b>went</b>, see → <b>saw</b>)</div>
<div class="rule">Ժխտական՝ <b>didn't</b> + V (անորոշ ձև)<br>Հարցական՝ <b>Did</b> + ենթակա + V?</div>
<p>Ձևը բոլոր դեմքերի համար նույնն է՝ I/he/they worked (հայերենի պես դեմքով չի փոխվում)։ Բացառություն է to be-ն՝ <b>was</b> (I, he, she, it) / <b>were</b> (you, we, they)։</p>
<h3>30 հաճախ հանդիպող անկանոն բայ</h3>
<table class="g">
<tr><th>V</th><th>Past</th><th>Թարգմանություն</th><th>V</th><th>Past</th><th>Թարգմանություն</th></tr>
<tr><td>be</td><td>was/were</td><td>լինել</td><td>buy</td><td>bought</td><td>գնել</td></tr>
<tr><td>begin</td><td>began</td><td>սկսել</td><td>bring</td><td>brought</td><td>բերել</td></tr>
<tr><td>come</td><td>came</td><td>գալ</td><td>do</td><td>did</td><td>անել</td></tr>
<tr><td>drink</td><td>drank</td><td>խմել</td><td>drive</td><td>drove</td><td>մեքենա վարել</td></tr>
<tr><td>eat</td><td>ate</td><td>ուտել</td><td>feel</td><td>felt</td><td>զգալ</td></tr>
<tr><td>find</td><td>found</td><td>գտնել</td><td>forget</td><td>forgot</td><td>մոռանալ</td></tr>
<tr><td>get</td><td>got</td><td>ստանալ</td><td>give</td><td>gave</td><td>տալ</td></tr>
<tr><td>go</td><td>went</td><td>գնալ</td><td>have</td><td>had</td><td>ունենալ</td></tr>
<tr><td>know</td><td>knew</td><td>իմանալ</td><td>leave</td><td>left</td><td>հեռանալ, մեկնել</td></tr>
<tr><td>make</td><td>made</td><td>պատրաստել, սարքել</td><td>meet</td><td>met</td><td>հանդիպել</td></tr>
<tr><td>pay</td><td>paid</td><td>վճարել</td><td>put</td><td>put</td><td>դնել</td></tr>
<tr><td>read</td><td>read [red]</td><td>կարդալ</td><td>say</td><td>said</td><td>ասել</td></tr>
<tr><td>see</td><td>saw</td><td>տեսնել</td><td>sleep</td><td>slept</td><td>քնել</td></tr>
<tr><td>speak</td><td>spoke</td><td>խոսել</td><td>take</td><td>took</td><td>վերցնել</td></tr>
<tr><td>tell</td><td>told</td><td>պատմել, ասել</td><td>think</td><td>thought</td><td>մտածել</td></tr>
<tr><td>write</td><td>wrote</td><td>գրել</td><td>lose</td><td>lost</td><td>կորցնել</td></tr>
</table>
<h3>Օրինակներ</h3>
<div class="eg"><b>I visited my parents last weekend.</b><span>Անցյալ հանգստյան օրերին այցելեցի ծնողներիս։</span></div>
<div class="eg"><b>We went to Dilijan in July.</b><span>Հուլիսին գնացինք Դիլիջան։</span></div>
<div class="eg"><b>She didn't call me yesterday.</b><span>Նա երեկ ինձ չզանգեց։</span></div>
<div class="eg"><b>Did you see the match?</b><span>Խաղը տեսա՞ր։</span></div>
<div class="eg"><b>What did he say?</b><span>Ի՞նչ ասաց նա։</span></div>
<div class="eg"><b>I was tired, so I slept all day.</b><span>Հոգնած էի, դրա համար ամբողջ օրը քնեցի։</span></div>
<p><b>Ազդանշան բառեր՝</b> yesterday, last week/year, ago, in 2019, when I was a child.</p>
<div class="tip">⚠️ did / didn't-ից հետո՝ անորոշ ձև՝ <s>Did you went?</s>, <s>I didn't saw</s> — ճիշտ է <b>Did you go?</b>, <b>I didn't see</b>։</div>
<div class="tip">⚠️ «Առաջ» (որոշ ժամանակ առաջ) — <b>ago</b>, դրվում է ժամանակահատվածից հետո՝ <s>before two days</s> — ճիշտ է <b>two days ago</b>։</div>
`, e: [
    "Go-ն անկանոն բայ է՝ went։",
    "Lose → lost (անկանոն բայ)։",
    "did-ից հետո՝ բայի անորոշ ձևը։",
    "Բաղաձայն + y → ied՝ studied։",
    "To be-ն անցյալում they-ի հետ → were։",
    "Ժխտական՝ didn't + անորոշ ձև։",
    "«Հինգ տարի առաջ» → five years ago։",
    "Անցյալ՝ հարց did-ով։",
    "Tell → told։ Said-ը չի գործածվում me խնդրի հետ առանց to-ի։",
    "Leave → left (անկանոն)։"
  ] },

  "will-going-to": { sub: "Ապառնի ժամանակ՝ will թե going to", html: `
<p>Անգլերենում ապագայի մասին խոսելու երկու հիմնական եղանակ կա։ Ընտրությունը կախված է նրանից, <b>թե երբ է որոշումը կայացվել</b> և ինչի վրա է հիմնված կանխատեսումը։</p>
<h3>Will</h3>
<div class="rule">Ենթակա + <b>will</b> ('ll) + V<br>Ժխտական՝ <b>won't</b> + V։ Հարցական՝ <b>Will</b> you + V?</div>
<ul>
<li>որոշում <b>խոսելու պահին</b>՝ <i>It's cold. I'll close the window.</i></li>
<li>խոստումներ, առաջարկներ, խնդրանքներ՝ <i>I'll help you. Will you marry me?</i></li>
<li>կարծիք, ենթադրություն (I think, probably)՝ <i>I think she'll win.</i></li>
</ul>
<h3>Be going to</h3>
<div class="rule">Ենթակա + <b>am / is / are going to</b> + V<br>Ժխտական՝ I'm not going to... Հարցական՝ Are you going to...?</div>
<ul>
<li>ծրագիր, մտադրություն, <b>նախապես որոշված</b>՝ <i>I'm going to buy a car next year.</i></li>
<li>կանխատեսում <b>տեսանելի նշաններով</b>՝ <i>Look at those clouds! It's going to rain.</i></li>
</ul>
<table class="g">
<tr><th>Will</th><th>Going to</th></tr>
<tr><td>Որոշեցի հիմա՝ <i>The phone is ringing. — I'll answer it.</i></td><td>Որոշել էի ավելի վաղ՝ <i>I'm going to call my mom tonight.</i></td></tr>
<tr><td>Կարծիք՝ <i>I think it will be a good film.</i></td><td>Փաստը աչքի առաջ է՝ <i>Careful! You're going to fall!</i></td></tr>
</table>
<h3>Օրինակներ</h3>
<div class="eg"><b>I'll call you later.</b><span>Ավելի ուշ կզանգեմ քեզ։</span></div>
<div class="eg"><b>Don't worry, I won't tell anyone.</b><span>Մի՛ անհանգստացիր, ոչ մեկին չեմ ասի։</span></div>
<div class="eg"><b>We're going to visit Sevan this summer.</b><span>Այս ամառ պատրաստվում ենք գնալ Սևան։</span></div>
<div class="eg"><b>She's going to have a baby.</b><span>Նա երեխա է ունենալու։</span></div>
<div class="eg"><b>Will you be at home tomorrow?</b><span>Վաղը տանը կլինե՞ս։</span></div>
<p><b>Ազդանշան բառեր՝</b> tomorrow, next week, soon, in two days, I think, probably.</p>
<div class="tip">⚠️ will-ից հետո բայը գալիս է առանց to-ի՝ <s>I will to go</s> — ճիշտ է <b>I will go</b>։ Իսկ going to-ի մեջ be-ն պարտադիր է՝ <s>I going to</s> — ճիշտ է <b>I'm going to</b>։</div>
<div class="tip">⚠️ Օգնության ինքնաբուխ առաջարկ՝ միայն will՝ <s>I'm going to help you with that bag!</s> (եթե հենց հիմա ես որոշել) — ճիշտ է <b>I'll help you!</b></div>
`, e: [
    "Որոշումը կայացվել է խոսելու պահին → will։",
    "Նախապես որոշված ծրագիր → be going to։",
    "Կանխատեսում տեսանելի նշաններով → going to։",
    "Կարծիք I think-ով → will։",
    "Խոստում → will, ժխտականը՝ won't։",
    "Will + V առանց to-ի։",
    "Be going to՝ she → is going to։",
    "Օգնության ինքնաբուխ առաջարկ → I'll։",
    "Հարց ապագայի մասին be-ով՝ Will you be...?"
  ] },

  "comparatives-superlatives": { sub: "Համեմատական և գերադրական աստիճաններ", html: `
<p><b>Համեմատական աստիճանը</b> (ավելի մեծ, ավելի լավ) համեմատում է երկու առարկա։ <b>Գերադրականը</b> (ամենամեծը, ամենալավը) առանձնացնում է մեկին խմբից։ Հայերենում դրանք կազմում ենք «ավելի» և «ամենա-» բառերով, իսկ անգլերենում հաճախ՝ վերջածանցով։</p>
<h3>Ինչպես են կազմվում</h3>
<table class="g">
<tr><th>Ածական</th><th>Համեմատական</th><th>Գերադրական</th></tr>
<tr><td>կարճ՝ cheap</td><td>cheap<b>er</b></td><td>the cheap<b>est</b></td></tr>
<tr><td>-e-ով վերջացող՝ nice</td><td>nice<b>r</b></td><td>the nice<b>st</b></td></tr>
<tr><td>ձայնավոր+բաղաձայն՝ big</td><td>big<b>ger</b></td><td>the big<b>gest</b></td></tr>
<tr><td>-y-ով վերջացող՝ easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td></tr>
<tr><td>երկար՝ beautiful</td><td><b>more</b> beautiful</td><td><b>the most</b> beautiful</td></tr>
<tr><td>good / bad / far</td><td>better / worse / further</td><td>the best / the worst / the furthest</td></tr>
</table>
<div class="rule">A is <b>bigger than</b> B. — Ա-ն ավելի մեծ է, քան Բ-ն։<br>A is <b>the biggest</b> in the group / <b>of</b> all.<br>A is <b>as big as</b> B. — Ա-ն նույնքան մեծ է, որքան Բ-ն։</div>
<h3>Օրինակներ</h3>
<div class="eg"><b>Yerevan is bigger than Gyumri.</b><span>Երևանն ավելի մեծ է, քան Գյումրին։</span></div>
<div class="eg"><b>This phone is more expensive than that one.</b><span>Այս հեռախոսն ավելի թանկ է, քան այն մեկը։</span></div>
<div class="eg"><b>Ararat is the highest mountain I have seen.</b><span>Արարատն ամենաբարձր լեռն է, որ ես տեսել եմ։</span></div>
<div class="eg"><b>My English is better now.</b><span>Իմ անգլերենը հիմա ավելի լավն է։</span></div>
<div class="eg"><b>It was the worst day of my life.</b><span>Դա իմ կյանքի ամենավատ օրն էր։</span></div>
<div class="eg"><b>She isn't as tall as her sister.</b><span>Նա այնքան բարձրահասակ չէ, որքան իր քույրը։</span></div>
<div class="tip">⚠️ more-ը մի՛ օգտագործիր -er-ի հետ միասին (ինչպես հայերենում չենք ասի «ավելի ամենամեծ»)՝ <s>more bigger</s>, <s>more better</s> — ճիշտ է <b>bigger</b>, <b>better</b>։</div>
<div class="tip">⚠️ «Քան»-ը <b>than</b> է, ոչ then և ոչ that՝ <s>older that me</s> — ճիշտ է <b>older than me</b>։ Եվ մի՛ մոռացիր <b>the</b>-ն գերադրական աստիճանից առաջ։</div>
`, e: [
    "Կարճ ածական + -er + than։",
    "Երկար ածական → the most + ածական։",
    "Bad → worse → the worst։",
    "Big → bigger (բաղաձայնի կրկնում)։",
    "Good → better, «քան» = than։",
    "-y → ier՝ easier։",
    "good-ի գերադրականը՝ the best։",
    "as ... as կառույցը։",
    "Երկուսի համեմատություն → more expensive than։",
    "Երկար ածական → more + ածական + than։"
  ] },

  "countable-uncountable": { sub: "much / many / some / any / a lot of", html: `
<p>Գոյականները լինում են <b>հաշվելի</b> (կարելի է հաշվել՝ an apple, two apples) և <b>անհաշվելի</b> (չես կարող հատ-հատ հաշվել՝ water, money, sugar, advice)։ Դրանից է կախված, թե ինչ բառեր ենք օգտագործում «շատ», «քիչ», «մի քանի» իմաստներով։</p>
<h3>Անհաշվելի գոյականներ</h3>
<p>Չունեն հոգնակի թիվ և a/an հոդ՝ <i>water, milk, bread, money, time, information, advice, news, furniture, luggage, homework</i>։ Հաշվում ենք «չափման միավորի» միջոցով՝ <i>a bottle of water, a piece of advice, a loaf of bread</i>։</p>
<table class="g">
<tr><th></th><th>Հաշվելի</th><th>Անհաշվելի</th></tr>
<tr><td>շատ (հարցերում, ժխտումներում)</td><td><b>many</b> books</td><td><b>much</b> money</td></tr>
<tr><td>շատ (հաստատական նախադասություններում)</td><td><b>a lot of</b> books</td><td><b>a lot of</b> money</td></tr>
<tr><td>մի քիչ, մի քանի</td><td><b>a few</b> books</td><td><b>a little</b> money</td></tr>
<tr><td>քանի՞, որքա՞ն</td><td><b>How many</b> books?</td><td><b>How much</b> money?</td></tr>
</table>
<h3>Some / any</h3>
<div class="rule"><b>some</b> — հաստատական նախադասություններում և քաղաքավարի առաջարկներում/խնդրանքներում<br><b>any</b> — ժխտական և հարցական նախադասություններում</div>
<h3>Օրինակներ</h3>
<div class="eg"><b>I need some help.</b><span>Ինձ օգնություն է պետք։</span></div>
<div class="eg"><b>We don't have any bread.</b><span>Հաց չունենք։</span></div>
<div class="eg"><b>Are there any messages for me?</b><span>Ինձ համար հաղորդագրություններ կա՞ն։</span></div>
<div class="eg"><b>Would you like some tea?</b><span>Թեյ կխմե՞ս։</span></div>
<div class="eg"><b>How much sugar do you take?</b><span>Որքա՞ն շաքար լցնեմ։</span></div>
<div class="eg"><b>She has a lot of friends.</b><span>Նա շատ ընկերներ ունի։</span></div>
<div class="eg"><b>I have a few questions.</b><span>Մի քանի հարց ունեմ։</span></div>
<div class="tip">⚠️ Advice, information, news, furniture բառերը անգլերենում անհաշվելի են (թեև հայերենում «խորհուրդներ», «լուրեր» կարող ենք ասել)՝ <s>an advice</s>, <s>informations</s> — ճիշտ է <b>some advice</b>, <b>information</b>։ Եվ <b>The news is good</b> (ոչ are)։</div>
<div class="tip">⚠️ Money-ն անհաշվելի է՝ <s>How many money?</s> — ճիշտ է <b>How much money?</b></div>
`, e: [
    "Money-ն անհաշվելի է → how much։",
    "Brothers-ը հաշվելի է → how many։",
    "Ժխտականում → any։",
    "Advice-ը անհաշվելի է, a/an չի կարելի → some advice։",
    "Մի քանի (հաշվելի) → a few։",
    "Information-ը անհաշվելի է՝ առանց -s-ի և առանց an-ի։",
    "Հաստատական նախադասությունում անհաշվելիի հետ → a lot of։",
    "Քաղաքավարի առաջարկ → some, նույնիսկ հարցում։",
    "Time-ը անհաշվելի է → a little։",
    "News-ը անհաշվելի է, բայը եզակի թվով է։"
  ] },

  "prepositions-in-on-at": { sub: "Ժամանակի և տեղի նախդիրներ՝ in / on / at", html: `
<p><b>in, on, at</b> նախդիրները հաճախակի դժվարություն են, որովհետև հայերենում այս բոլոր դեպքերում սովորաբար ասում ենք «-ում» (ներգոյական հոլով) կամ «վրա», «ժամին»։ Հիշի՛ր սկզբունքը՝ <b>at</b>-ը կետ է, <b>on</b>-ը՝ մակերես/օր, <b>in</b>-ը՝ ներսում/երկար ժամանակահատված։</p>
<h3>Ժամանակ</h3>
<table class="g">
<tr><th>AT — ճշգրիտ ժամանակ</th><th>ON — օրեր և ամսաթվեր</th><th>IN — երկար ժամանակահատվածներ</th></tr>
<tr><td>at 5 o'clock<br>at noon, at night<br>at the weekend (բրիտ.)<br>at Christmas</td><td>on Monday<br>on 5 May<br>on my birthday<br>on Friday evening</td><td>in May, in 2025<br>in summer<br>in the morning / evening<br>in two days (2 օրից)</td></tr>
</table>
<h3>Տեղ</h3>
<table class="g">
<tr><th>AT — կետ, հասցե, միջոցառում</th><th>ON — մակերես, գիծ</th><th>IN — ներսում, քաղաք, երկիր</th></tr>
<tr><td>at home, at work<br>at the bus stop<br>at school, at a party<br>at 12 Abovyan Street</td><td>on the table, on the wall<br>on the floor<br>on the bus / plane<br>on the 3rd floor</td><td>in the box, in the room<br>in a car, in a taxi<br>in Yerevan, in Armenia<br>in bed</td></tr>
</table>
<div class="rule">Առանց նախդրի՝ <b>today, tomorrow, yesterday, next/last week, this morning, every day</b></div>
<h3>Օրինակներ</h3>
<div class="eg"><b>The meeting is at 10 on Tuesday.</b><span>Հանդիպումը երեքշաբթի է, ժամը 10-ին։</span></div>
<div class="eg"><b>I was born in 1995 in Vanadzor.</b><span>Ես ծնվել եմ 1995 թվականին Վանաձորում։</span></div>
<div class="eg"><b>She is at work now.</b><span>Նա հիմա աշխատանքի է։</span></div>
<div class="eg"><b>Your phone is on the table.</b><span>Հեռախոսդ սեղանի վրա է։</span></div>
<div class="eg"><b>I read in bed at night.</b><span>Գիշերը կարդում եմ անկողնում։</span></div>
<div class="eg"><b>See you next week!</b><span>Կհանդիպենք հաջորդ շաբաթ։</span></div>
<div class="tip">⚠️ Շաբաթվա օրերի հետ՝ միայն on՝ <s>in Monday</s> — ճիշտ է <b>on Monday</b>։</div>
<div class="tip">⚠️ next / last / this բառերի հետ նախդիր պետք չէ՝ <s>in next week</s>, <s>at this morning</s> — ճիշտ է <b>next week</b>, <b>this morning</b>։</div>
`, e: [
    "Ամիս → in։",
    "Ճշգրիտ ժամանակ → at։",
    "Շաբաթվա օրեր → on։",
    "Քաղաք → in։",
    "Միջոցառում → at a party։",
    "Մակերես → on the wall։",
    "next-ի հետ նախդիր պետք չէ։",
    "Օրվա մաս → in the morning (բայց at night)։",
    "Կայուն արտահայտություն՝ at home։",
    "Հասարակական տրանսպորտ → on the bus։"
  ] },

  "adverbs-of-frequency": { sub: "Հաճախականության մակբայներ և բառակարգ", html: `
<p>Հաճախականության մակբայները պատասխանում են «որքա՞ն հաճախ» հարցին։ Հայերենում դրանք կարելի է դնել գրեթե ցանկացած տեղ («Ես միշտ թեյ եմ խմում», «Թեյ միշտ եմ խմում»), իսկ անգլերենում դրանք ունեն <b>խիստ որոշված տեղ</b>։</p>
<table class="g">
<tr><th>Մակբայ</th><th>Թարգմանություն</th><th>%</th></tr>
<tr><td>always</td><td>միշտ</td><td>100%</td></tr>
<tr><td>usually</td><td>սովորաբար</td><td>~80%</td></tr>
<tr><td>often</td><td>հաճախ</td><td>~60%</td></tr>
<tr><td>sometimes</td><td>երբեմն</td><td>~40%</td></tr>
<tr><td>rarely / seldom</td><td>հազվադեպ</td><td>~10%</td></tr>
<tr><td>never</td><td>երբեք</td><td>0%</td></tr>
</table>
<h3>Տեղը նախադասության մեջ</h3>
<div class="rule">Հիմնական բայից <b>առաջ</b>՝ I <b>often</b> cook.<br>to be-ից <b>հետո</b>՝ She is <b>always</b> late.<br>Օժանդակ և հիմնական բայերի միջև՝ I have <b>never</b> been there. Do you <b>usually</b> walk?</div>
<p>Sometimes-ը և usually-ն կարելի է դնել նաև սկզբում՝ <i>Sometimes I work at weekends.</i></p>
<h3>Ընդհանուր բառակարգ</h3>
<div class="rule">Ենթակա + ստորոգյալ + խնդիր + տեղ + ժամանակ<br>I <b>met</b> <b>my friend</b> <b>in the park</b> <b>yesterday</b>.</div>
<p>Հայերենում բայը հաճախ գնում է վերջում («Երեկ ընկերոջս այգում հանդիպեցի»), իսկ անգլերենում բայը գալիս է անմիջապես ենթակայից հետո, խնդիրը՝ բայից հետո, իսկ ժամանակը դնում ենք վերջում (կամ հենց սկզբում)։</p>
<h3>Օրինակներ</h3>
<div class="eg"><b>I always drink tea in the morning.</b><span>Առավոտյան միշտ թեյ եմ խմում։</span></div>
<div class="eg"><b>He is never angry.</b><span>Նա երբեք չի բարկանում։</span></div>
<div class="eg"><b>We rarely go to the cinema.</b><span>Մենք հազվադեպ ենք կինո գնում։</span></div>
<div class="eg"><b>Do you often travel?</b><span>Հաճա՞խ ես ճանապարհորդում։</span></div>
<div class="eg"><b>My kids are usually at school until 3.</b><span>Երեխաներս սովորաբար մինչև ժամը երեքը դպրոցում են։</span></div>
<div class="eg"><b>I go to the gym twice a week.</b><span>Շաբաթը երկու անգամ մարզասրահ եմ գնում։</span></div>
<p><b>every day, once a week, twice a month</b> արտահայտությունները դրվում են վերջում։</p>
<div class="tip">⚠️ Never-ն արդեն ժխտական է, կրկնակի ժխտում չի կարելի (ի տարբերություն հայերենի «երբեք չեմ ուտում»-ի)՝ <s>I don't never eat meat</s> — ճիշտ է <b>I never eat meat</b>։</div>
<div class="tip">⚠️ Մակբայը մի՛ դիր բայից հետո՝ <s>I drink always coffee</s> — ճիշտ է <b>I always drink coffee</b>։ Բայց to be-ի հետ հակառակն է՝ <s>She always is late</s> — ճիշտ է <b>She is always late</b>։</div>
`, e: [
    "Հաճախականության մակբայը դրվում է հիմնական բայից առաջ։",
    "to be-ի հետ մակբայը դրվում է բայից հետո։",
    "Իմաստով 0% → never։",
    "Never-ն արդեն ժխտում է, don't պետք չէ։",
    "Հարցում մակբայը դրվում է ենթակայից հետո, բայից առաջ։",
    "Բառակարգ՝ ենթակա + բայ + խնդիր + տեղ + ժամանակ։",
    "Հաճախականության արտահայտությունը դրվում է վերջում՝ once a week։",
    "Օժանդակ (have) և հիմնական (been) բայերի միջև։",
    "Խնդիրը (coffee) անմիջապես բայից հետո, very much-ը՝ վերջում։"
  ] },

  "present-perfect-vs-past-simple": { sub: "Ներկա կատարյալ թե անցյալ պարզ", html: `
<p>Երկու ժամանակներն էլ խոսում են անցյալի մասին, բայց տարբեր շեշտադրությամբ։ <b>Past Simple</b> — «ինչ եղավ այն ժամանակ» (ժամանակը հայտնի է և ավարտված է)։ <b>Present Perfect</b> — «ինչ ունենք հիմա որպես արդյունք»՝ փորձ, արդյունք, դեռ չավարտված ժամանակահատված։ Հայերենում սա որոշ չափով նման է «տեսա» և «տեսել եմ» տարբերությանը։</p>
<h3>Present Perfect-ի կազմությունը</h3>
<div class="rule"><b>have / has</b> + <b>V3</b> (երրորդ ձև՝ worked, seen, done, been)<br>Ժխտական՝ haven't / hasn't + V3։ Հարցական՝ Have you + V3?</div>
<h3>Երբ ենք օգտագործում Present Perfect</h3>
<ul>
<li>կյանքի փորձ (երբ՝ կարևոր չէ)՝ <i>I have been to Paris.</i></li>
<li>արդյունքը կարևոր է հիմա՝ <i>I've lost my keys.</i> (դրանք մինչև հիմա չկան)</li>
<li>just, already, yet, ever, never բառերի հետ՝ <i>She has just left.</i></li>
<li>գործողությունը շարունակվում է մինչև հիմա (for / since)՝ <i>We have lived here for 5 years.</i></li>
<li>ժամանակահատվածը դեռ չի ավարտվել՝ today, this week, this year</li>
</ul>
<h3>Երբ ենք օգտագործում Past Simple</h3>
<ul>
<li>կա անցյալի ճշգրիտ ժամանակ՝ yesterday, last year, ago, in 2010, when...</li>
<li>իրադարձությունների հաջորդական պատմում</li>
</ul>
<table class="g">
<tr><th>Present Perfect</th><th>Past Simple</th></tr>
<tr><td>I have seen this film. (փորձ)</td><td>I saw this film last week. (երբ)</td></tr>
<tr><td>He has worked here since 2020. (հիմա էլ է աշխատում)</td><td>He worked here in 2020. (այլևս չի աշխատում)</td></tr>
</table>
<h3>Օրինակներ</h3>
<div class="eg"><b>Have you ever eaten sushi? — Yes, I tried it last year.</b><span>Երբևէ սուշի կերե՞լ ես։ — Այո, անցյալ տարի փորձեցի։</span></div>
<div class="eg"><b>I haven't finished my work yet.</b><span>Դեռ չեմ ավարտել աշխատանքս։</span></div>
<div class="eg"><b>She has already called me.</b><span>Նա արդեն զանգել է ինձ։</span></div>
<div class="eg"><b>We have known each other since school.</b><span>Մենք իրար ճանաչում ենք դպրոցից։</span></div>
<div class="eg"><b>When did you arrive?</b><span>Ե՞րբ եկար։</span></div>
<div class="tip">⚠️ Անցյալի ճշգրիտ ժամանակի հետ՝ միայն Past Simple՝ <s>I have seen him yesterday</s> — ճիշտ է <b>I saw him yesterday</b>։ when-ով հարցը նույնպես Past Simple է։</div>
<div class="tip">⚠️ «5 տարի է՝ այստեղ եմ ապրում» — Present Simple չէ (թեև հայերենում ներկա ժամանակ ենք օգտագործում)՝ <s>I live here for 5 years</s> — ճիշտ է <b>I have lived here for 5 years</b>։</div>
`, e: [
    "Last Saturday — ճշգրիտ ժամանակ → Past Simple։",
    "Փորձ + ever → Present Perfect՝ Have you ever been։",
    "Since + մինչև հիմա շարունակվող գործողություն → Present Perfect։",
    "Just → Present Perfect՝ has just come։",
    "when-ով հարց → Past Simple։",
    "Yesterday → Past Simple՝ lost։",
    "Yet — ժխտական և հարցական նախադասություններում, նախադասության վերջում։",
    "Մոցարտը մահացել է, ժամանակահատվածն ավարտված է → Past Simple։",
    "Մինչև հիմա ճանաչում եմ + for → have known։",
    "Արդյունքը կարևոր է հիմա, ժամանակը նշված չէ → Present Perfect։"
  ] },

  "past-continuous": { sub: "Անցյալ շարունակական ժամանակ", html: `
<p><b>Past Continuous</b>-ը ցույց է տալիս գործողություն, որը անցյալի որոշակի պահին <b>ընթացքի մեջ էր</b>։ Հայերենում սա հաճախ համապատասխանում է անցյալ անկատարին՝ «անում էի, գնում էի, կարդում էի»։</p>
<h3>Կազմությունը</h3>
<div class="rule"><b>was / were</b> + <b>V-ing</b><br>I/he/she/it <b>was</b> working. You/we/they <b>were</b> working.</div>
<div class="rule">Ժխտական՝ wasn't / weren't + V-ing<br>Հարցական՝ <b>Was</b> he working? <b>Were</b> you working?</div>
<h3>Երբ ենք օգտագործում</h3>
<ul>
<li>ընթացք անցյալի կոնկրետ պահին՝ <i>At 8 pm I was having dinner.</i></li>
<li>երկար գործողություն, որը <b>ընդհատվել է</b> կարճով (Past Simple)՝ <i>I was walking home when it started to rain.</i></li>
<li>երկու գործողություն ընթանում էին միաժամանակ (while)՝ <i>While I was cooking, he was watching TV.</i></li>
<li>պատմության ֆոն՝ <i>The sun was shining and birds were singing.</i></li>
</ul>
<div class="rule">Երկար գործողություն (Past Continuous) <b>when</b> կարճ գործողություն (Past Simple)<br><b>While</b> + Past Continuous, Past Simple / Past Continuous</div>
<h3>Օրինակներ</h3>
<div class="eg"><b>What were you doing at 10 last night?</b><span>Երեկ երեկոյան ժամը 10-ին ի՞նչ էիր անում։</span></div>
<div class="eg"><b>I was sleeping when you called.</b><span>Քնած էի, երբ զանգեցիր։</span></div>
<div class="eg"><b>She was driving to work when she saw the accident.</b><span>Նա մեքենայով աշխատանքի էր գնում, երբ տեսավ վթարը։</span></div>
<div class="eg"><b>While we were talking, the baby fell asleep.</b><span>Մինչ մենք զրուցում էինք, փոքրիկը քնեց։</span></div>
<div class="eg"><b>They weren't listening to the teacher.</b><span>Նրանք ուսուցչին չէին լսում։</span></div>
<div class="eg"><b>It was snowing all day yesterday.</b><span>Երեկ ամբողջ օրը ձյուն էր գալիս։</span></div>
<p><b>Ազդանշան բառեր՝</b> at 5 o'clock yesterday, at that moment, while, when, all day/evening.</p>
<div class="tip">⚠️ Կարճ, ընդհատող գործողությունը՝ Past Simple՝ <s>When you were calling, I was sleeping</s> — ճիշտ է <b>When you called, I was sleeping</b>։</div>
<div class="tip">⚠️ Վիճակի բայերը (know, want, like) Continuous-ով չեն գործածվում՝ <s>I was knowing</s> — ճիշտ է <b>I knew</b>։</div>
`, e: [
    "Ընթացք անցյալի կոնկրետ պահին → was cooking։",
    "They → were, երկար գործողություն, որն ընդհատվել է անձրևով։",
    "Կարճ, ընդհատող գործողություն → Past Simple։",
    "You → were՝ Were you sleeping?",
    "While + երկու միաժամանակ ընթացող գործողություն → was watching։",
    "Want-ը վիճակի բայ է, Continuous-ով չի գործածվում։",
    "Ժխտական she-ի հետ → wasn't + V-ing։",
    "Հարց you-ի հետ → were։",
    "Ընթացքն արդեն սկսված էր, երբ մենք եկանք → were dancing։"
  ] }
});

Object.assign(window.GRAMMAR_HY = window.GRAMMAR_HY || {}, {
  "conditionals-1-2": {
    sub: "Առաջին և երկրորդ տիպի պայմանական նախադասություններ",
    html: `
<p>Պայմանական նախադասությունները բաղկացած են երկու մասից՝ <b>պայման</b> (if...) և <b>արդյունք</b>։ Տիպը կախված է նրանից, թե որքան իրական է իրավիճակը։</p>
<h3>First conditional — իրական ապագա</h3>
<p>Իրավիճակը միանգամայն հնարավոր է. «եթե անձրև գա, ես տանը կմնամ»։</p>
<div class="rule">If + <b>Present Simple</b>, <b>will</b> + V<br>If it <b>rains</b>, I <b>will stay</b> at home.</div>
<div class="eg"><b>If you study hard, you'll pass the exam.</b><span>Եթե ջանասիրաբար սովորես, քննությունը կհանձնես։</span></div>
<div class="eg"><b>I'll call you if I have time.</b><span>Կզանգեմ քեզ, եթե ժամանակ ունենամ։</span></div>
<div class="eg"><b>If we don't hurry, we'll miss the bus.</b><span>Եթե չշտապենք, ավտոբուսից կուշանանք։</span></div>
<h3>Second conditional — անիրական / երևակայական</h3>
<p>Իրավիճակը քիչ հավանական է կամ հիմա անհնար. «եթե ես հարուստ լինեի...»։</p>
<div class="rule">If + <b>Past Simple</b>, <b>would</b> + V<br>If I <b>had</b> a million, I <b>would buy</b> a house.</div>
<div class="eg"><b>If I had more time, I would learn Spanish.</b><span>Եթե ավելի շատ ժամանակ ունենայի, իսպաներեն կսովորեի։</span></div>
<div class="eg"><b>If I were you, I wouldn't do that.</b><span>Քո տեղը լինեի, դա չէի անի։</span></div>
<div class="eg"><b>What would you do if you won the lottery?</b><span>Ի՞նչ կանեիր, եթե վիճակախաղում շահեիր։</span></div>
<table class="g">
<tr><th>1st — իրական</th><th>2nd — անիրական</th></tr>
<tr><td>If I get the job, I'll move to Moscow.</td><td>If I got the job, I'd move to Moscow (բայց հնարավորությունը քիչ է)։</td></tr>
</table>
<p>Մասերի տեղերը կարելի է փոխել. ստորակետ պետք է միայն այն դեպքում, երբ if-ը առաջինն է։ 2-րդ տիպում be-ի հետ բոլոր դեմքերի համար հաճախ օգտագործում են <b>were</b>՝ <i>If she were here...</i></p>
<div class="tip">⚠️ Գլխավոր սխալը՝ will-ը if-ից հետո։ Հայերենում խոսակցականում երբեմն ասում ենք «եթե անձրև <i>կգա</i>», բայց անգլերենում <s>If it will rain</s> սխալ է — ճիշտ է <b>If it rains</b>։</div>
<div class="tip">⚠️ Would-ն էլ if-ով մասում չի դրվում (ինչպես հայերենում չենք ասում «եթե փող կունենայի»)՝ <s>If I would have money</s> — ճիշտ է <b>If I had money</b>։</div>
`,
    e: [
      "1-ին տիպ. if-ից հետո՝ Present Simple, ոչ թե will։",
      "Իրական իրավիճակ → will + V (հնարավոր է նաև Present Simple՝ զրոյական տիպ)։",
      "2-րդ տիպ. անիրական պայման → were։",
      "2-րդ տիպ. would + V։",
      "1-ին տիպ. If + Present Simple, will + V։",
      "Խորհուրդ If I were you-ով → would + V։",
      "if-ից հետո՝ Present Simple. don't leave։",
      "2-րդ տիպ. if + Past Simple։",
      "Հիմա անիրական է → if-ից հետո Past Simple։",
      "1-ին տիպ, իրական ապագա → if + Present Simple։"
    ]
  },
  "modals-obligation-advice": {
    sub: "Եղանակավորող բայեր. պարտավորություն և խորհուրդ",
    html: `
<p>Երեք բայերն էլ թարգմանվում են մոտավորապես նույն կերպ («պետք է», «պարտավոր եմ»), բայց երանգները տարբեր են։ Կարևոր է չշփոթել խիստ պարտավորությունը և մեղմ խորհուրդը։</p>
<h3>Must — «պետք է, պարտավոր եմ» (իմ կարծիքը, կանոն)</h3>
<div class="rule">Ենթակա + <b>must</b> + V (առանց to)<br>I must call my mom. — Ես պետք է զանգեմ մայրիկիս (ինքս եմ այդպես համարում)։</div>
<h3>Have to — «ստիպված եմ» (արտաքին հանգամանքներ)</h3>
<div class="rule">I / you / we / they <b>have to</b> + V<br>he / she / it <b>has to</b> + V<br>Անցյալ՝ <b>had to</b>։ Հարց՝ <b>Do</b> you have to...?</div>
<h3>Should — խորհուրդ «արժե, լավ կլինի»</h3>
<div class="rule">Ենթակա + <b>should</b> + V<br>You should see a doctor. — Արժե բժշկի գնաս։</div>
<h3>Ժխտական ձևեր — ուշադրություն։</h3>
<table class="g">
<tr><th>Ձև</th><th>Իմաստ</th><th>Օրինակ</th></tr>
<tr><td>mustn't</td><td>չի կարելի, արգելված է</td><td>You mustn't smoke here.</td></tr>
<tr><td>don't have to</td><td>պարտադիր չէ, պետք չէ</td><td>You don't have to come — it's optional.</td></tr>
<tr><td>shouldn't</td><td>չարժե</td><td>You shouldn't eat so much sugar.</td></tr>
</table>
<h3>Օրինակներ</h3>
<div class="eg"><b>I have to work on Saturday.</b><span>Ստիպված եմ շաբաթ օրը աշխատել։</span></div>
<div class="eg"><b>She has to wear a uniform at school.</b><span>Նա դպրոցում պետք է համազգեստ կրի։</span></div>
<div class="eg"><b>Passengers must fasten their seat belts.</b><span>Ուղևորները պետք է ամրացնեն անվտանգության գոտիները։</span></div>
<div class="eg"><b>We had to wait for two hours.</b><span>Ստիպված էինք երկու ժամ սպասել։</span></div>
<div class="eg"><b>Do I have to pay now?</b><span>Հիմա՞ պետք է վճարեմ։</span></div>
<div class="eg"><b>You should try this restaurant.</b><span>Արժե փորձես այս ռեստորանը։</span></div>
<div class="tip">⚠️ Mustn't ≠ don't have to. <s>You mustn't come tomorrow</s> (= քեզ արգելված է գալ։) — եթե նկատի ունես «կարող ես չգալ», ճիշտ է <b>You don't have to come tomorrow</b>։</div>
<div class="tip">⚠️ Must-ը անցյալ ժամանակ չունի՝ <s>I musted</s> — ճիշտ է <b>I had to</b>։ Եվ must/should-ից հետո to չկա՝ <s>You should to rest</s> — ճիշտ է <b>You should rest</b>։</div>
`,
    e: [
      "Խորհուրդ → should։",
      "Արտաքին անհրաժեշտություն, she → has to։",
      "Արգելք → mustn't։",
      "Պարտադիր չէ → don't have to։",
      "must/have to-ի անցյալը → had to։",
      "should-ից հետո բայը՝ առանց to։",
      "have to-ով հարցը կազմվում է do-ի միջոցով՝ Do I have to...?",
      "Խորհուրդ՝ չանել → shouldn't։",
      "Խիստ կանոն/օրենք → must։",
      "Պարտավոր չէ, բայց կարող է → doesn't have to։"
    ]
  },
  "gerund-vs-infinitive": {
    sub: "Գերունդիում թե ինֆինիտիվ. enjoy doing / want to do",
    html: `<p>Երբ մի բայը գալիս է մյուսից հետո, երկրորդը լինում է կամ <b>-ing</b> ձևով (գերունդիում), կամ <b>to + բայ</b> ձևով (ինֆինիտիվ)։ Ընտրությունը կախված է <b>առաջին բայից</b> — սա պետք է հիշել, տրամաբանությունն այստեղ միշտ չէ, որ օգնում է։</p>
<h3>Բայ + -ing</h3>
<div class="rule">enjoy, finish, mind, avoid, suggest, keep, miss, practise, give up + <b>V-ing</b></div>
<div class="eg"><b>I enjoy reading in the evening.</b><span>Սիրում եմ երեկոյան կարդալ։</span></div>
<div class="eg"><b>Would you mind opening the window?</b><span>Դեմ չե՞ք լինի պատուհանը բացել։</span></div>
<div class="eg"><b>He gave up smoking last year.</b><span>Նա անցյալ տարի թողեց ծխելը։</span></div>
<h3>Բայ + to + V</h3>
<div class="rule">want, decide, hope, plan, agree, refuse, promise, manage, need + <b>to + V</b></div>
<div class="eg"><b>We decided to stay at home.</b><span>Մենք որոշեցինք տանը մնալ։</span></div>
<div class="eg"><b>She managed to find a new job.</b><span>Նրան հաջողվեց նոր աշխատանք գտնել։</span></div>
<h3>Իմաստը փոխվում է</h3>
<table class="g"><tr><th>Բայ</th><th>+ -ing</th><th>+ to V</th></tr>
<tr><td>stop</td><td>stop smoking — թողնել ծխելը</td><td>stop to smoke — կանգ առնել՝ ծխելու համար</td></tr>
<tr><td>remember</td><td>remember meeting — հիշել, որ հանդիպել ես</td><td>remember to call — չմոռանալ զանգել</td></tr>
<tr><td>try</td><td>try adding salt — փորձել (որպես փորձարկում)</td><td>try to open — ջանալ (ճիգով)</td></tr></table>
<p><b>Նախդիրներից</b> հետո (interested in, good at, before, after, without) միշտ <b>-ing</b> է։</p>
<div class="eg"><b>He left without saying goodbye.</b><span>Նա գնաց առանց հրաժեշտ տալու։</span></div>
<div class="tip">⚠️ Հայերենում «սիրում եմ»-ից հետո անորոշ դերբայ է («սիրում եմ լողալ»), դրա համար ուզում ես ասել <s>I enjoy to swim</s>։ Ճիշտ է՝ <b>I enjoy swimming</b>։</div>
<div class="tip">⚠️ Նախդիրից հետո ինֆինիտիվ չի դրվում՝ <s>I'm interested in to learn</s> → <b>I'm interested in learning</b>։</div>`,
    e: [
      "enjoy + V-ing։",
      "decide + to V։",
      "mind + V-ing։",
      "Նախդիրից (at) հետո միշտ -ing է։",
      "remember to do — չմոռանալ ինչ-որ բան անել ապագայում։",
      "forget/remember + -ing — անցյալի հիշողության մասին։",
      "promise + to V. ժխտականը՝ not to be։",
      "stop to do — կանգ առնել՝ ինչ-որ բան անելու համար։",
      "want + to V։"
    ]
  },
  "relative-clauses": {
    sub: "Որոշիչ երկրորդական նախադասություններ. who / which / that / where",
    html: `<p>Հարաբերական երկրորդական նախադասությունները գոյականի մասին լրացուցիչ տեղեկություն են տալիս — ինչպես հայերեն «որը», «ով», «որտեղ», «որի»։ Դրանք օգնում են երկու կարճ նախադասություն միացնել մեկի մեջ։</p>
<table class="g"><tr><th>Բառ</th><th>Ինչի համար</th></tr>
<tr><td><b>who</b></td><td>մարդիկ</td></tr>
<tr><td><b>which</b></td><td>իրեր, կենդանիներ</td></tr>
<tr><td><b>that</b></td><td>մարդիկ և իրեր (ոչ պաշտոնական, միայն սահմանափակող նախադասություններում)</td></tr>
<tr><td><b>where</b></td><td>տեղ</td></tr>
<tr><td><b>whose</b></td><td>որի, ում (պատկանելություն)</td></tr>
<tr><td><b>when</b></td><td>ժամանակ</td></tr></table>
<div class="rule">noun + <b>who / which / that / where / whose</b> + clause</div>
<div class="eg"><b>The woman who lives next door is a doctor.</b><span>Կինը, որն ապրում է հարևանությամբ, բժիշկ է։</span></div>
<div class="eg"><b>This is the phone that I bought yesterday.</b><span>Սա այն հեռախոսն է, որը երեկ եմ գնել։</span></div>
<div class="eg"><b>Gyumri is the city where my grandparents live.</b><span>Գյումրին այն քաղաքն է, որտեղ ապրում են տատիկս ու պապիկս։</span></div>
<div class="eg"><b>I know a man whose son plays for the national team.</b><span>Ես ճանաչում եմ մի մարդու, որի տղան հավաքականում է խաղում։</span></div>
<h3>Սահմանափակող և ոչ սահմանափակող</h3>
<p><b>Սահմանափակողները</b> (առանց ստորակետի) ցույց են տալիս, թե կոնկրետ ում կամ ինչի մասին է խոսքը։ <b>Ոչ սահմանափակողները</b> (ստորակետերով) ավելացնում են լրացուցիչ, «բոնուսային» տեղեկություն — դրանցում <b>that</b> չի կարելի օգտագործել։</p>
<div class="eg"><b>My brother, who lives in Moscow, is an engineer.</b><span>Եղբայրս, որն ապրում է Մոսկվայում, ինժեներ է։</span></div>
<p>Եթե who/which/that-ը խնդիր է (նրանից հետո գալիս է ենթական), այն կարելի է բաց թողնել.</p>
<div class="eg"><b>The film (that) we watched was boring.</b><span>Ֆիլմը, որը դիտեցինք, ձանձրալի էր։</span></div>
<div class="tip">⚠️ Մի կրկնեք դերանունը՝ <s>The book which I read it was great</s> → <b>The book which I read was great</b>։</div>
<div class="tip">⚠️ <b>that</b>-ը ստորակետից հետո չի դրվում՝ <s>Yerevan, that is the capital, …</s> → <b>Yerevan, which is the capital, …</b></div>`,
    e: [
      "Մարդկանց համար՝ who։",
      "Տեղ (այնտեղ, որտեղ)՝ where։",
      "Իրերի համար սահմանափակող նախադասությունում՝ that/which։",
      "Պատկանելություն (որի եղբայրը)՝ whose։",
      "Ստորակետից հետո (ոչ սահմանափակող)՝ which, ոչ թե that։",
      "Խնդիր-դերանունը կարելի է բաց թողնել. it-ը չենք կրկնում. what-ն այստեղ չի կարելի։",
      "Ժամանակ՝ when։",
      "Մարդիկ՝ who։",
      "Մարդիկ՝ who (կամ that)։"
    ]
  },
  "used-to-would": {
    sub: "Անցյալի սովորություններ և «սովոր լինել»",
    html: `<p>Այս երեք կառույցները արտաքուստ շատ նման են, բայց տարբեր բաներ են նշանակում։ Դրանք հաճախ շփոթում են — եկեք ամեն ինչ դասավորենք։</p>
<h3>1. used to + V — նախկինում (իսկ հիմա՝ ոչ)</h3>
<div class="rule">subject + <b>used to + V</b> &nbsp;|&nbsp; didn't <b>use to</b> + V &nbsp;|&nbsp; Did you <b>use to</b> + V?</div>
<div class="eg"><b>I used to live in Vanadzor.</b><span>Նախկինում ես Վանաձորում էի ապրում։</span></div>
<div class="eg"><b>She didn't use to drink coffee.</b><span>Նախկինում նա սուրճ չէր խմում։</span></div>
<h3>2. would + V — անցյալում կրկնվող գործողություններ</h3>
<p>Ինչպես used to-ն, բայց <b>միայն գործողությունների համար</b>, ոչ թե վիճակների (live, have, like, be)։</p>
<div class="eg"><b>Every summer we would go to the village.</b><span>Ամեն ամառ գյուղ էինք գնում (այդպես էր ընդունված)։</span></div>
<div class="eg"><b>My grandmother would tell us stories.</b><span>Տատիկս մեզ պատմություններ էր պատմում։</span></div>
<h3>3. be / get used to + V-ing — սովոր լինել, սովորել</h3>
<div class="rule">be used to + <b>noun / V-ing</b> (սովոր եմ) &nbsp;|&nbsp; get used to + <b>noun / V-ing</b> (սովորում եմ, ընտելանում եմ)</div>
<div class="eg"><b>I'm used to getting up early.</b><span>Ես սովոր եմ վաղ արթնանալ։</span></div>
<div class="eg"><b>He can't get used to the cold weather.</b><span>Նա չի կարողանում սովորել ցուրտ եղանակին։</span></div>
<table class="g"><tr><th>Ձև</th><th>Իմաստ</th></tr>
<tr><td>used to do</td><td>նախկինում անում էի</td></tr>
<tr><td>would do</td><td>անում էի (կրկնվող գործողություն)</td></tr>
<tr><td>be used to doing</td><td>սովոր եմ անել</td></tr>
<tr><td>get used to doing</td><td>սովորում եմ / սովորեցի (գործընթաց)</td></tr></table>
<div class="tip">⚠️ be used to-ից հետո <b>-ing</b> է, քանի որ to-ն այստեղ նախդիր է՝ <s>I'm used to work at night</s> → <b>I'm used to working at night</b>։</div>
<div class="tip">⚠️ would-ը վիճակների հետ չի աշխատում՝ <s>I would have long hair</s> → <b>I used to have long hair</b>։</div>`,
    e: [
      "Անցյալի սովորություն՝ used to + V։",
      "have-ը վիճակ է, would չի կարելի. միայն used to։",
      "get used to + V-ing։",
      "Հարցում did-ից հետո՝ use to (առանց d-ի)։",
      "be used to doing — սովոր էր։",
      "Անցյալում կրկնվող գործողություն՝ would (կամ used to)։",
      "be used to + V-ing։",
      "Անցյալի վիճակ (there was)՝ used to։",
      "get used to — սովորելու, ընտելանալու գործընթաց։"
    ]
  },
  "passive-voice": {
    sub: "Կրավորական սեռ",
    html: `<p>Կրավորականն օգտագործում են, երբ կարևոր է <b>գործողությունը կամ արդյունքը</b>, այլ ոչ թե այն կատարողը. կատարողն անհայտ է, ակնհայտ է կամ կարևոր չէ։ Կրավորականը շատ հաճախ է հանդիպում լուրերում, գիտության մեջ, հրահանգներում և պաշտոնական տեքստերում։</p>
<div class="rule">subject + <b>be</b> (անհրաժեշտ ժամանակով) + <b>V3</b> (+ by …)</div>
<table class="g"><tr><th>Ժամանակ</th><th>Կրավորական</th></tr>
<tr><td>Present Simple</td><td>is/are made</td></tr>
<tr><td>Present Continuous</td><td>is/are being made</td></tr>
<tr><td>Past Simple</td><td>was/were made</td></tr>
<tr><td>Present Perfect</td><td>has/have been made</td></tr>
<tr><td>Future</td><td>will be made</td></tr>
<tr><td>Եղանակավորող բայեր</td><td>can/must/should be made</td></tr></table>
<div class="eg"><b>The house was built in 1900.</b><span>Տունը կառուցվել է 1900 թվականին։</span></div>
<div class="eg"><b>English is spoken all over the world.</b><span>Անգլերենով խոսում են ամբողջ աշխարհում։</span></div>
<div class="eg"><b>The road is being repaired.</b><span>Ճանապարհը հիմա վերանորոգվում է։</span></div>
<div class="eg"><b>My bike has been stolen!</b><span>Հեծանիվս գողացել են։</span></div>
<div class="eg"><b>The results will be announced tomorrow.</b><span>Արդյունքները կհայտարարվեն վաղը։</span></div>
<div class="eg"><b>Guernica was painted by Picasso.</b><span>«Գեռնիկան» նկարել է Պիկասոն։</span></div>
<p>Հայերենում կրավորականը կազմվում է <b>-վ-</b> ածանցով (կառուցվել է, հայտարարվեց), իսկ անորոշ դեմքով արտահայտությունները («ասում են», «ինձ հրավիրեցին») անգլերեն հաճախ թարգմանվում են կրավորականով՝ <b>I was invited</b>, <b>It is said that…</b></p>
<div class="tip">⚠️ Մի մոռացեք <b>be</b>-ն՝ <s>The letter sent yesterday</s> → <b>The letter was sent yesterday</b>։</div>
<div class="tip">⚠️ Պետք է հենց 3-րդ ձևը՝ <s>The car was wash</s> → <b>The car was washed</b>; <s>was builded</s> → <b>was built</b>։</div>`,
    e: [
      "Կրավորական անցյալում՝ was/were + V3։",
      "Ընդհանուր փաստ՝ Present Simple Passive. is + V3։",
      "Գործընթաց հիմա՝ is being + V3։",
      "Արդյունք ներկա պահին՝ has been + V3։",
      "Ապառնի կրավորականում՝ will be + V3։",
      "Եղանակավորող բայ + be + V3։",
      "be + V3 (steal — stole — stolen)։",
      "Կրավորականում կատարողը՝ by-ով։",
      "Ինձ չհրավիրեցին՝ wasn't invited։"
    ]
  },
  "present-perfect-continuous": {
    sub: "Մինչև ներկա պահը տևող գործողություն",
    html: `<p>Present Perfect Continuous-ը նկարագրում է գործողություն, որը <b>սկսվել է անցյալում և շարունակվում է մինչ օրս</b> (կամ նոր է ավարտվել, և դրա հետքերը երևում են)։ Գլխավոր շեշտը <b>տևողության և գործընթացի</b> վրա է։</p>
<div class="rule">subject + <b>have/has been + V-ing</b></div>
<div class="eg"><b>I have been learning English for three years.</b><span>Ես արդեն երեք տարի է՝ անգլերեն եմ սովորում։</span></div>
<div class="eg"><b>She has been working here since 2020.</b><span>Նա այստեղ աշխատում է 2020 թվականից։</span></div>
<div class="eg"><b>How long have you been waiting?</b><span>Որքա՞ն ժամանակ է՝ սպասում ես։</span></div>
<div class="eg"><b>Your eyes are red. Have you been crying?</b><span>Աչքերդ կարմիր են։ Լացե՞լ ես։</span></div>
<div class="eg"><b>It has been raining all day.</b><span>Ամբողջ օրը անձրև է գալիս։</span></div>
<h3>Continuous, թե՞ Simple</h3>
<table class="g"><tr><th>Perfect Continuous</th><th>Perfect Simple</th></tr>
<tr><td>գործընթաց, որքան ժամանակ</td><td>արդյունք, որքան (քանակ)</td></tr>
<tr><td>I've been reading this book for a week.</td><td>I've read 100 pages.</td></tr>
<tr><td>She's been painting the room (դեռ չի ավարտել / ներկոտված է)։</td><td>She's painted the room (պատրաստ է)։</td></tr></table>
<p>Վիճակի բայերը (know, like, believe, own, want) Continuous-ում չեն օգտագործվում՝ <b>I've known him for years</b>։</p>
<p>Բանալի բառեր՝ <b>for</b> (ընթացքում), <b>since</b> (որ պահից), <b>how long</b>, <b>all day</b>, <b>lately</b>։</p>
<div class="tip">⚠️ Հայերեն «ես այստեղ ապրում եմ 5 տարի» նախադասությունը ներկա ժամանակով է, բայց անգլերենում Present Simple չէ՝ <s>I live here for 5 years</s> → <b>I have been living here for 5 years</b>։</div>
<div class="tip">⚠️ for + ժամանակահատված, since + կետ (պահ)՝ <s>since two hours</s> → <b>for two hours</b>, <b>since 3 o'clock</b>։</div>`,
    e: [
      "Տևում է մինչ օրս + for՝ Present Perfect Continuous։",
      "Հաշվարկի սկիզբ (պահ)՝ since։",
      "Երևում են վերջերս տևած գործողության հետքերը։",
      "know-ը վիճակի բայ է, միայն Perfect Simple։",
      "Քանակ (որքան է արված)՝ Present Perfect Simple։",
      "How long + մինչև հիմա տևող գործողություն։",
      "Տևողություն (all morning) + հետքեր՝ Perfect Continuous։",
      "Գործողությունը շարունակվում է մինչ օրս + for՝ have been + V-ing։"
    ]
  },
  "past-perfect": {
    sub: "Անցյալ վաղակատար (նախանցյալ) ժամանակ",
    html: `<p>Past Perfect-ը ցույց է տալիս, որ մի գործողությունը տեղի է ունեցել <b>անցյալի մեկ այլ գործողությունից առաջ</b>։ Սա «անցյալի անցյալն» է։ Այն օգտագործում են, որպեսզի ընթերցողը հասկանա իրադարձությունների հերթականությունը։</p>
<div class="rule">subject + <b>had + V3</b></div>
<div class="eg"><b>When I arrived, the train had already left.</b><span>Երբ ես հասա, գնացքն արդեն մեկնել էր։</span></div>
<div class="eg"><b>She had never seen snow before she moved to Canada.</b><span>Նա երբեք ձյուն չէր տեսել մինչև Կանադա տեղափոխվելը։</span></div>
<div class="eg"><b>I didn't go to the cinema because I had seen the film.</b><span>Ես կինո չգնացի, որովհետև արդեն տեսել էի այդ ֆիլմը։</span></div>
<div class="eg"><b>By the time we got there, everyone had gone home.</b><span>Մինչ մենք կհասնեինք, բոլորն արդեն տուն էին գնացել։</span></div>
<div class="eg"><b>Had you met him before the party?</b><span>Մինչև երեկույթը նրա հետ ծանո՞թ էիր։</span></div>
<h3>Համեմատեք</h3>
<table class="g"><tr><th>Past Simple</th><th>Past Perfect</th></tr>
<tr><td>When I arrived, the film started.</td><td>When I arrived, the film had started.</td></tr>
<tr><td>Ես եկա, և ֆիլմը սկսվեց (մեկը մյուսից հետո)։</td><td>Ես եկա, ֆիլմն արդեն սկսվել էր։</td></tr></table>
<p>Բանալի բառեր՝ <b>already, by the time, before, after, never … before, just</b>։ Past Perfect-ը պետք է նաև անուղղակի խոսքում և երրորդ տիպի պայմանականում։</p>
<p>Կա նաև <b>Past Perfect Continuous</b> (had been + V-ing)՝ անցյալի որևէ պահից առաջ տևողության համար՝ <b>I had been waiting for an hour when he called.</b></p>
<div class="tip">⚠️ Հայերենում կա համարժեք ձև՝ «-ել էր» («կերել էին», «գնացել էր»), բայց խոսքում հաճախ պարզ անցյալ ենք ասում, և Past Perfect-ը բաց է թողնվում՝ <s>When we came, they already ate</s> → <b>When we came, they had already eaten</b> (= արդեն կերել էին)։</div>
<div class="tip">⚠️ Եթե իրադարձությունները պարզապես հաջորդում են իրար, Past Perfect պետք չէ՝ <b>I got up, had breakfast and left.</b></div>`,
    e: [
      "Գնացքը մեկնել էր մեր հասնելուց առաջ՝ had + V3։",
      "Անցյալի մեկ այլ իրադարձությունից առաջ՝ Past Perfect։",
      "By the time + անցյալ՝ Past Perfect։",
      "Փորձ անցյալի որևէ պահից առաջ՝ had + V3։",
      "Տևողություն մինչև անցյալի որևէ պահ՝ Past Perfect Continuous։",
      "after + ավելի վաղ գործողություն՝ had written։",
      "Գործողությունների պարզ հաջորդականություն՝ Past Simple։",
      "Մինչև անցյալի որևէ պահ՝ Had you been…?"
    ]
  }
});

Object.assign(window.GRAMMAR_HY = window.GRAMMAR_HY || {}, {
  "third-mixed-conditionals": { sub: "Երրորդ և խառը տիպի պայմանական նախադասություններ", html: `<p>Երրորդ տիպի պայմանականը ափսոսանք կամ դատողություն է <b>անցյալի մասին, որն այլևս հնարավոր չէ փոխել</b>՝ «եթե այն ժամանակ…, ապա…»։</p>
<div class="rule">If + <b>had + V3</b>, … <b>would have + V3</b></div>
<div class="eg"><b>If I had studied harder, I would have passed the exam.</b><span>Եթե ավելի շատ պարապեի, քննությունը կհանձնեի։</span></div>
<div class="eg"><b>If we had left earlier, we wouldn't have missed the plane.</b><span>Եթե ավելի շուտ դուրս գայինք, ինքնաթիռից չէինք ուշանա։</span></div>
<div class="eg"><b>She could have won if she hadn't fallen.</b><span>Նա կարող էր հաղթել, եթե չընկներ։</span></div>
<h3>Խառը պայմանականներ</h3>
<p>Երբ պայմանը և արդյունքը վերաբերում են <b>տարբեր ժամանակների</b>։</p>
<table class="g"><tr><th>Տիպ</th><th>Ձև</th><th>Օրինակ</th></tr>
<tr><td>անցյալ → ներկա</td><td>If + had V3, … would + V</td><td>If I had taken that job, I would be rich now.</td></tr>
<tr><td>ներկա → անցյալ</td><td>If + Past Simple, … would have V3</td><td>If I spoke French, I would have understood him.</td></tr></table>
<div class="eg"><b>If I hadn't met you, I wouldn't be so happy now.</b><span>Եթե քեզ չհանդիպեի, հիմա այսքան երջանիկ չէի լինի։</span></div>
<div class="eg"><b>If he weren't so lazy, he would have finished it yesterday.</b><span>Եթե նա այդքան ծույլ չլիներ, դա երեկ կավարտեր։</span></div>
<p>would-ի փոխարեն կարելի է օգտագործել <b>could have / might have</b>՝ հնարավորություն արտահայտելու համար։</p>
<div class="tip">⚠️ if-ով մասում would չի դրվում. <s>If I would have known</s> → <b>If I had known</b>, I would have helped.</div>
<div class="tip">⚠️ Մի՛ կորցրեք have-ը. <s>I would helped you</s> → <b>I would have helped you</b>.</div>`, e: ["Երրորդ տիպ՝ If + had + V3։", "Արդյունքն անցյալում է՝ would have + V3։", "Խառը՝ անցյալի պայման → ներկա արդյունք (now)։", "Խառը՝ մշտական հատկանիշ հիմա → արդյունք անցյալում։", "could have + V3՝ հնարավորություն անցյալում։", "If + had V3, would have V3։", "would have + V3։", "Խառը՝ անցյալ (թողել եմ) → ներկա (could call now)։"] },

  "reported-speech": { sub: "Անուղղակի խոսք", html: `<p>Անուղղակի խոսքը փոխանցում է ուրիշի խոսքերը առանց մեջբերման։ Եթե ներածական բայը անցյալ ժամանակով է (<b>said, told, asked</b>), երկրորդական նախադասության ժամանակը սովորաբար <b>«հետ է տեղաշարժվում»</b>։ Հայերենում նման տեղաշարժ չկա (ասում ենք՝ «Ասաց, որ հոգնած է»), այստեղից էլ հիմնական սխալները։</p>
<table class="g"><tr><th>Ուղղակի խոսք</th><th>Անուղղակի խոսք</th></tr>
<tr><td>Present Simple: "I work."</td><td>Past Simple: he said he worked</td></tr>
<tr><td>Present Continuous: "I'm working."</td><td>Past Continuous: he was working</td></tr>
<tr><td>Past Simple / Present Perfect</td><td>Past Perfect: he had worked</td></tr>
<tr><td>will</td><td>would</td></tr>
<tr><td>can / may</td><td>could / might</td></tr></table>
<p>Փոխվում են նաև տեղի և ժամանակի բառերը՝ now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there։</p>
<div class="eg"><b>She said she was tired.</b><span>Նա ասաց, որ հոգնած է։ ("I'm tired.")</span></div>
<div class="eg"><b>He told me he would call the next day.</b><span>Նա ինձ ասաց, որ հաջորդ օրը կզանգի։</span></div>
<div class="eg"><b>They said they had already eaten.</b><span>Նրանք ասացին, որ արդեն կերել են։</span></div>
<h3>Հարցեր և խնդրանքներ</h3>
<div class="rule">asked + <b>if/whether</b> / wh-word + <b>ենթակա + բայ</b> (ուղիղ շարադասություն)</div>
<div class="eg"><b>She asked me where I lived.</b><span>Նա հարցրեց, թե որտեղ եմ ապրում։</span></div>
<div class="eg"><b>He asked if I liked jazz.</b><span>Նա հարցրեց, թե արդյոք ջազ սիրում եմ։</span></div>
<div class="eg"><b>The doctor told me to stay in bed.</b><span>Բժիշկն ասաց, որ անկողնում մնամ։</span></div>
<div class="eg"><b>Mum asked me not to be late.</b><span>Մայրիկը խնդրեց, որ չուշանամ։</span></div>
<div class="tip">⚠️ Անուղղակի հարցում չկա շրջուն շարադասություն և do. <s>She asked where did I live</s> → <b>She asked where I lived</b>.</div>
<div class="tip">⚠️ <b>tell</b>-ը պահանջում է նշել, թե ում. <s>He said me</s> → <b>He told me</b> / <b>He said to me</b>.</div>`, e: ["Present Simple → Past Simple։", "will → would։", "Անուղղակի հարց՝ ուղիղ շարադասություն, առանց did-ի։", "told + ում (me)։", "Present Perfect → Past Perfect։", "Ընդհանուր հարց → if/whether։", "Ժխտական խնդրանք/հրաման → not to + V։", "tomorrow → the next day։", "can → could։"] },

  "modals-of-deduction": { sub: "Ենթադրության մոդալ բայեր՝ must / might / can't (have done)", html: `<p>Այս մոդալ բայերն արտահայտում են <b>վստահության աստիճանը</b>՝ որքանով ենք վստահ, որ ինչ-որ բան ճիշտ է։ Սրանք տրամաբանական եզրահանգումներ են, ոչ թե պարտավորություններ։</p>
<table class="g"><tr><th>Վստահություն</th><th>Ներկա</th><th>Անցյալ</th></tr>
<tr><td>գրեթե 100% «այո»</td><td>must be</td><td>must have been</td></tr>
<tr><td>հնարավոր է (50%)</td><td>might / may / could be</td><td>might / may / could have been</td></tr>
<tr><td>գրեթե 100% «ոչ»</td><td>can't / couldn't be</td><td>can't / couldn't have been</td></tr></table>
<div class="rule">ներկա՝ modal + <b>V</b> / <b>be V-ing</b> &nbsp;|&nbsp; անցյալ՝ modal + <b>have + V3</b></div>
<div class="eg"><b>She must be at home — the lights are on.</b><span>Նա հավանաբար տանն է — լույսերը վառված են։</span></div>
<div class="eg"><b>He might be stuck in traffic.</b><span>Միգուցե նա խցանման մեջ է ընկել։</span></div>
<div class="eg"><b>That can't be Anna — she's in Paris.</b><span>Դա չի կարող Աննան լինել — նա Փարիզում է։</span></div>
<div class="eg"><b>You must have been tired after the flight.</b><span>Դու երևի հոգնած էիր թռիչքից հետո։</span></div>
<div class="eg"><b>I can't find my wallet. I might have left it in the café.</b><span>Չեմ գտնում դրամապանակս։ Միգուցե սրճարանում եմ թողել։</span></div>
<div class="eg"><b>He can't have seen us — he didn't say hello.</b><span>Նա չէր կարող մեզ տեսած լինել — չբարևեց։</span></div>
<div class="tip">⚠️ must-ի (եզրահանգման) հակադիրը <b>can't</b>-ն է, ոչ թե mustn't-ը. <s>He mustn't be at work, it's Sunday</s> → <b>He can't be at work</b>.</div>
<div class="tip">⚠️ Անցյալի համար՝ have + V3. <s>She must was ill</s> → <b>She must have been ill</b>.</div>`, e: ["Վստահ եզրահանգում «այո»՝ must։", "Վստահ եզրահանգում «ոչ»՝ can't։", "Եզրահանգում անցյալի մասին՝ must have + V3։", "Անվստահություն՝ might be։", "Անհնար է անցյալում՝ can't have + V3։", "must have + V3 (forgotten)։", "Հնարավորություն (վստահ չեմ)՝ may/might have։", "Եզրահանգում «ոչ» ներկայում ընթացող գործողության մասին՝ can't be V-ing։"] },

  "wish-if-only": { sub: "Ափսոսանքներ և ցանկություններ", html: `<p><b>Wish</b>-ը և <b>if only</b>-ն (ավելի հուզական) արտահայտում են ափսոսանք, որ իրականությունն այնպիսին չէ, ինչպիսին կուզեինք։ Գլխավորը՝ wish-ից հետո ժամանակը <b>հետ է տեղաշարժվում</b>։</p>
<table class="g"><tr><th>Ափսոսանքը վերաբերում է…</th><th>Ձև</th><th>Օրինակ</th></tr>
<tr><td>ներկային</td><td>wish + <b>Past Simple</b></td><td>I wish I had more time.</td></tr>
<tr><td>անցյալին</td><td>wish + <b>Past Perfect</b></td><td>I wish I had studied medicine.</td></tr>
<tr><td>ուրիշների նյարդայնացնող վարքին</td><td>wish + <b>would + V</b></td><td>I wish you would stop talking.</td></tr>
<tr><td>կարողությանը</td><td>wish + <b>could + V</b></td><td>I wish I could fly.</td></tr></table>
<div class="eg"><b>I wish I lived closer to the sea.</b><span>Ափսոս, որ ծովին ավելի մոտ չեմ ապրում։</span></div>
<div class="eg"><b>If only I knew the answer!</b><span>Երանի՜ պատասխանն իմանայի։</span></div>
<div class="eg"><b>I wish I hadn't said that.</b><span>Ափսոս, որ դա ասացի։</span></div>
<div class="eg"><b>If only we had booked the tickets earlier.</b><span>Երանի՜ տոմսերն ավելի շուտ պատվիրած լինեինք։</span></div>
<div class="eg"><b>I wish it would stop raining.</b><span>Երանի՜ անձրևը դադարեր։</span></div>
<div class="eg"><b>She wishes she could speak Italian.</b><span>Նա կցանկանար իտալերեն խոսել։</span></div>
<p>be-ի հետ պաշտոնական խոսքում բոլոր դեմքերի համար օգտագործում են <b>were</b>՝ <b>I wish I were taller.</b></p>
<div class="tip">⚠️ Հայերեն «ափսոս, որ չգիտեմ»-ը ներկա ժամանակով է, բայց անգլերենում Present չի դրվում. <s>I wish I know</s> → <b>I wish I knew</b>. Համեմատեք՝ «երանի իմանայի»։</div>
<div class="tip">⚠️ Ձեր մասին would մի՛ օգտագործեք. <s>I wish I would be rich</s> → <b>I wish I were rich</b>.</div>`, e: ["Ափսոսանք ներկայի մասին՝ wish + Past Simple։", "Ափսոսանք անցյալի մասին՝ wish + Past Perfect։", "Նյարդայնացում ուրիշի վարքից՝ wish + would։", "Կարողություն՝ wish/if only + could։", "Անցյալ՝ hadn't been։", "Ներկա՝ wish + were/was։", "Ներկա՝ if only + Past (weren't)։", "Ափսոսանք անցյալի գործողության մասին՝ hadn't + V3։"] },

  "inversion": { sub: "Շրջուն շարադասություն շեշտադրման համար՝ Never have I…, Not only… but also", html: `<p>Ինվերսիան (շրջուն շարադասությունը) <b>հարցական շարադասությունն է հաստատական նախադասության մեջ</b>։ Այն հայտնվում է նախադասության սկզբում դրված ժխտական կամ սահմանափակող մակբայներից հետո և խոսքը դարձնում է ավելի շեշտված ու պաշտոնական։ Բնորոշ է գրավոր խոսքին, ելույթներին, շարադրություններին։</p>
<div class="rule">Negative adverbial + <b>auxiliary + subject</b> + main verb</div>
<table class="g"><tr><th>Սկիզբ</th><th>Օրինակ</th></tr>
<tr><td>Never / Rarely / Seldom</td><td>Never have I seen such a mess.</td></tr>
<tr><td>Not only … but also</td><td>Not only is she smart, but she is also kind.</td></tr>
<tr><td>Hardly … when / No sooner … than</td><td>No sooner had we arrived than it started to rain.</td></tr>
<tr><td>Not until</td><td>Not until I got home did I notice the mistake.</td></tr>
<tr><td>Only then / Only after / Only when</td><td>Only then did I understand.</td></tr>
<tr><td>Under no circumstances / On no account</td><td>Under no circumstances should you open this door.</td></tr>
<tr><td>Little</td><td>Little did he know what was waiting for him.</td></tr></table>
<div class="eg"><b>Never have I tasted such delicious dolma.</b><span>Երբեք այսքան համեղ տոլմա չէի փորձել։</span></div>
<div class="eg"><b>Not only did he lose his job, but he also lost his house.</b><span>Նա ոչ միայն կորցրեց աշխատանքը, այլև զրկվեց տնից։</span></div>
<div class="eg"><b>Hardly had I closed my eyes when the phone rang.</b><span>Հազիվ էի աչքերս փակել, երբ հեռախոսը զանգեց։</span></div>
<div class="eg"><b>Little did they know that the police were watching.</b><span>Նրանք պատկերացում անգամ չունեին, որ ոստիկանությունն իրենց հետևում է։</span></div>
<h3>Ինվերսիա պայմանականներում (առանց if-ի)</h3>
<div class="eg"><b>Had I known, I would have come.</b><span>Եթե իմանայի, կգայի։ (= If I had known)</span></div>
<div class="eg"><b>Should you need help, call me.</b><span>Եթե օգնության կարիք լինի, զանգահարեք։ (= If you should need)</span></div>
<div class="tip">⚠️ Անհրաժեշտ է օժանդակ բայ, ինչպես հարցում. <s>Never I have seen</s> → <b>Never have I seen</b>; <s>Not only he lost</s> → <b>Not only did he lose</b>.</div>
<div class="tip">⚠️ Զույգերը կայուն են՝ <b>No sooner … than</b>, <b>Hardly/Scarcely … when</b>։ Ոչ թե <s>No sooner … when</s>։</div>`, e: ["Սկզբում Never-ից հետո՝ ինվերսիա. have I seen։", "Not only + ինվերսիա՝ was he։", "Կայուն զույգ՝ No sooner … than։", "Hardly + had + ենթակա + V3 … when։", "Only when + նախադասություն, հետո ինվերսիա՝ did I realise։", "Under no circumstances + ինվերսիա (should candidates)։", "Պայմանական ինվերսիա՝ Had I known = If I had known։", "Little + did + ենթակա + V։", "Rarely + do + ենթակա + V։"] },

  "cleft-sentences": { sub: "Տրոհված նախադասություններ՝ It was… that, What I need is…", html: `<p>Cleft sentences-ը («տրոհված նախադասություններ») առանձնացնում են նախադասության մի մասը՝ դրա վրա դնելով <b>տրամաբանական շեշտ</b>։ Հայերենում դրա համար օգտագործում ենք հնչերանգը, բառերի դասավորությունը (շեշտված բառը դնում ենք բայից անմիջապես առաջ՝ «քույրս է կոտրել») կամ «հենց», «հատկապես», «ահա թե ինչ» բառերը, իսկ անգլերենում փոխում են նախադասության կառուցվածքը։</p>
<h3>1. It-cleft</h3>
<div class="rule"><b>It is / It was</b> + առանձնացվող մաս + <b>that / who</b> + մնացածը</div>
<div class="eg"><b>It was my sister who broke the vase, not me.</b><span>Ծաղկամանը քույրս կոտրեց, ոչ թե ես։</span></div>
<div class="eg"><b>It's the price that worries me.</b><span>Ինձ հենց գինն է անհանգստացնում։</span></div>
<div class="eg"><b>It was in Yerevan that they first met.</b><span>Հենց Երևանում նրանք առաջին անգամ հանդիպեցին։</span></div>
<div class="eg"><b>It wasn't until midnight that he came home.</b><span>Նա տուն եկավ միայն կեսգիշերին։</span></div>
<h3>2. What-cleft (pseudo-cleft)</h3>
<div class="rule"><b>What</b> + subject + verb + <b>is / was</b> + առանձնացվող մաս</div>
<div class="eg"><b>What I need is a long holiday.</b><span>Ինչ ինձ պետք է, դա երկար արձակուրդն է։</span></div>
<div class="eg"><b>What surprised me was his calm.</b><span>Ինչն ինձ զարմացրեց, դա նրա հանգստությունն էր։</span></div>
<div class="eg"><b>What we did was (to) call the police.</b><span>Ինչ արեցինք՝ ոստիկանություն կանչեցինք։</span></div>
<h3>Այլ տարբերակներ</h3>
<p><b>All I want is…</b> (այն ամենը, ինչ ուզում եմ…), <b>The reason why… is that…</b>, <b>The thing that… is…</b>, <b>The place where…</b></p>
<div class="eg"><b>All I want is some peace and quiet.</b><span>Այն ամենը, ինչ ուզում եմ, մի քիչ խաղաղություն ու անդորր է։</span></div>
<div class="tip">⚠️ Սկզբում մի՛ շփոթեք what-ը և that-ը. <s>That I need is rest</s> → <b>What I need is rest</b>.</div>
<div class="tip">⚠️ It-cleft-ում be բայը համաձայնվում է it-ի, ոչ թե առանձնացված բառի հետ. <s>It were the children who…</s> → <b>It was the children who…</b></div>`, e: ["What-cleft՝ What + նախադասություն + is …", "It-cleft մարդու մասին՝ who (կամ that)։", "It wasn't until … that …՝ միայն այն ժամանակ։", "What-ով նախադասությունը եզակի թվով է՝ is։", "All I want is …", "It-cleft՝ It was + ժամանակ + that։", "It was X that …՝ առանձնացնում է X-ը։", "What + ենթակա + բայ՝ որպես ենթակա։"] },

  "advanced-linking-words": { sub: "Կապակցող բառեր՝ despite / whereas / nevertheless / provided that", html: `<p>Բարձր մակարդակի կապակցող բառերը խոսքը դարձնում են տրամաբանական ու «հասուն»՝ հատկապես շարադրություններում, նամակներում և աշխատանքային հարցազրույցներում։ Գլխավոր դժվարությունը՝ <b>ինչ քերականություն է գալիս կապակցող բառից հետո</b>՝ գոյական, -ing ձև, թե ամբողջական նախադասություն։</p>
<table class="g"><tr><th>Իմաստ</th><th>+ noun / V-ing</th><th>+ clause</th><th>առանձին նախադասություն</th></tr>
<tr><td>զիջում (չնայած)</td><td>despite, in spite of</td><td>although, even though</td><td>nevertheless, however, nonetheless</td></tr>
<tr><td>հակադրություն</td><td>unlike</td><td>whereas, while</td><td>on the other hand, in contrast</td></tr>
<tr><td>պայման</td><td>in case of</td><td>provided (that), as long as, unless</td><td>otherwise</td></tr>
<tr><td>պատճառ/հետևանք</td><td>due to, owing to, because of</td><td>since, as</td><td>therefore, consequently, hence</td></tr></table>
<div class="rule"><b>Despite</b> + noun / V-ing &nbsp;|&nbsp; <b>Although</b> + subject + verb</div>
<div class="eg"><b>Despite the rain, we went hiking.</b><span>Չնայած անձրևին՝ գնացինք արշավի։</span></div>
<div class="eg"><b>In spite of feeling ill, she went to work.</b><span>Չնայած վատ ինքնազգացողությանը՝ նա գնաց աշխատանքի։</span></div>
<div class="eg"><b>The plan is risky. Nevertheless, we should try.</b><span>Ծրագիրը ռիսկային է։ Այնուամենայնիվ, արժե փորձել։</span></div>
<div class="eg"><b>My brother loves cities, whereas I prefer the countryside.</b><span>Եղբայրս սիրում է քաղաքները, մինչդեռ ես նախընտրում եմ գյուղը։</span></div>
<div class="eg"><b>You can borrow my car provided that you drive carefully.</b><span>Կարող ես վերցնել մեքենաս՝ պայմանով, որ զգույշ վարես։</span></div>
<div class="eg"><b>The flight was delayed due to fog.</b><span>Չվերթը հետաձգվեց մառախուղի պատճառով։</span></div>
<div class="eg"><b>Sales fell; consequently, the company cut costs.</b><span>Վաճառքը նվազեց, հետևաբար ընկերությունը կրճատեց ծախսերը։</span></div>
<div class="tip">⚠️ despite-ից հետո չի լինում ո՛չ of, ո՛չ նախադասություն. <s>Despite of the rain</s>, <s>Despite it was raining</s> → <b>Despite the rain</b> / <b>Despite the fact that it was raining</b>.</div>
<div class="tip">⚠️ Nevertheless/however-ը երկու նախադասություն ստորակետով չեն միացնում. <s>It was cold, nevertheless we swam</s> → <b>It was cold. Nevertheless, we swam.</b></div>`, e: ["Գոյականից առաջ՝ despite։", "Նախադասությունից առաջ (subject + verb)՝ although։", "Հակադրություն արտահայտող առանձին նախադասություն՝ Nevertheless։", "Երկու մասերի հակադրություն՝ whereas։", "Պայման՝ provided that։", "In spite of + V-ing։", "Պատճառ + գոյական՝ due to։", "Despite + noun, առանց of-ի։", "unless = if not՝ եթե օգնություն չստանանք։"] }
});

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

window.PLACEMENT = [
  // A1
  { lvl: "A1", q: "___ you from Armenia?", o: ["Is","Are","Am","Be"], a: 1 },
  { lvl: "A1", q: "My sister ___ two children.", o: ["has","are","have","is"], a: 0 },
  { lvl: "A1", q: "I ___ coffee every morning.", o: ["drinks","drinking","am drink","drink"], a: 3 },
  { lvl: "A1", q: "She ___ like fish.", o: ["isn't","not","doesn't","don't"], a: 2 },
  { lvl: "A1", q: "There ___ three apples on the table.", o: ["is","are","be","has"], a: 1 },
  { lvl: "A1", q: "This is ___ umbrella.", o: ["an","the a","some","a"], a: 0 },
  { lvl: "A1", q: "Look! The children ___ in the garden.", o: ["is playing","play","plays","are playing"], a: 3 },
  { lvl: "A1", q: "___ is your birthday? — In May.", o: ["Who","What time","When","Where"], a: 2 },
  { lvl: "A1", q: "I get up early and have ___ at 7 o'clock.", o: ["lunch","breakfast","supper","dinner"], a: 1 },
  { lvl: "A1", q: "My mother's brother is my ___.", o: ["uncle","cousin","nephew","grandfather"], a: 0 },
  { lvl: "A1", q: "It's cold. Please ___ the window.", o: ["turn","put","open","close"], a: 3 },
  { lvl: "A1", q: "I usually go to work ___ bus.", o: ["with","in","by","on the"], a: 2 },
  // A2
  { lvl: "A2", q: "We ___ to Sevan last weekend.", o: ["go","went","have gone","were go"], a: 1 },
  { lvl: "A2", q: "What ___ you doing when I called you?", o: ["were","have","did","are"], a: 0 },
  { lvl: "A2", q: "This bag is ___ than that one.", o: ["cheapest","the cheaper","more cheap","cheaper"], a: 3 },
  { lvl: "A2", q: "Have you ever ___ sushi?", o: ["eat","eating","eaten","ate"], a: 2 },
  { lvl: "A2", q: "I'm tired. I think I ___ go to bed early tonight.", o: ["was","will","am","did"], a: 1 },
  { lvl: "A2", q: "You ___ smoke here. It's not allowed.", o: ["mustn't","needn't","must","don't have to"], a: 0 },
  { lvl: "A2", q: "How ___ sugar do you want in your tea?", o: ["lot","few","many","much"], a: 3 },
  { lvl: "A2", q: "We're ___ to visit my grandparents on Sunday.", o: ["will","gone","going","go"], a: 2 },
  { lvl: "A2", q: "Can you ___ me a favour?", o: ["give","do","take","make"], a: 1 },
  { lvl: "A2", q: "Please ___ your shoes before you come in.", o: ["take off","put on","take up","get off"], a: 0 },
  { lvl: "A2", q: "I'm looking ___ my keys. Have you seen them?", o: ["up","at","after","for"], a: 3 },
  { lvl: "A2", q: "It was a very ___ film. I almost fell asleep.", o: ["bored","interested","boring","exciting"], a: 2 },
  // B1
  { lvl: "B1", q: "I've lived in Yerevan ___ 2018.", o: ["for","since","from","during"], a: 1 },
  { lvl: "B1", q: "If it rains tomorrow, we ___ at home.", o: ["will stay","would stay","stay will","stayed"], a: 0 },
  { lvl: "B1", q: "If I ___ a lot of money, I would travel around the world.", o: ["would have","have","will have","had"], a: 3 },
  { lvl: "B1", q: "I enjoy ___ in the mountains.", o: ["walk","walked","walking","to walk"], a: 2 },
  { lvl: "B1", q: "That's the man ___ car was stolen.", o: ["which","whose","that","who"], a: 1 },
  { lvl: "B1", q: "When I was a child, I ___ climb trees all the time.", o: ["used to","am used to","use to","was used to"], a: 0 },
  { lvl: "B1", q: "This church ___ in the 7th century.", o: ["has built","is building","built","was built"], a: 3 },
  { lvl: "B1", q: "You ___ see a doctor about that cough.", o: ["had","would","should","ought"], a: 2 },
  { lvl: "B1", q: "Could you ___ the music down? I'm trying to sleep.", o: ["put","turn","take","set"], a: 1 },
  { lvl: "B1", q: "I need to ___ a decision by Friday.", o: ["make","get","do","take up"], a: 0 },
  { lvl: "B1", q: "Our meeting has been ___ until next week.", o: ["put out","called on","taken off","put off"], a: 3 },
  { lvl: "B1", q: "She's very ___ — she always tells the truth.", o: ["polite","lazy","honest","generous"], a: 2 },
  // B2
  { lvl: "B2", q: "By the time we arrived, the concert ___.", o: ["has already started","had already started","was already start","already started"], a: 1 },
  { lvl: "B2", q: "If I had known you were ill, I ___ you.", o: ["would have visited","had visited","will visit","would visit"], a: 0 },
  { lvl: "B2", q: "She asked me where ___.", o: ["do I work","I did work","did I work","I worked"], a: 3 },
  { lvl: "B2", q: "He's not answering. He ___ asleep already.", o: ["can't fall","should fall","must have fallen","must fall"], a: 2 },
  { lvl: "B2", q: "I wish I ___ so much yesterday. I feel terrible.", o: ["haven't eaten","hadn't eaten","didn't eat","wouldn't eat"], a: 1 },
  { lvl: "B2", q: "I ___ for two hours, and I still haven't finished the report.", o: ["have been working","worked","am working","had worked"], a: 0 },
  { lvl: "B2", q: "The documents need ___ by Monday.", o: ["to sign","sign","signed","signing"], a: 3 },
  { lvl: "B2", q: "I'd rather you ___ tell anyone about this.", o: ["not","don't","didn't","won't"], a: 2 },
  { lvl: "B2", q: "I can't ___ up with his rudeness any longer.", o: ["keep","put","make","get"], a: 1 },
  { lvl: "B2", q: "The company had to ___ 200 workers because of the crisis.", o: ["lay off","lay down","set off","take over"], a: 0 },
  { lvl: "B2", q: "It's ___ raining. Let's go for a walk now.", o: ["still","already","yet","no longer"], a: 3 },
  { lvl: "B2", q: "He has a good ___ of humour.", o: ["mood","feeling","sense","taste"], a: 2 },
  // C1
  { lvl: "C1", q: "Never ___ such an impressive performance.", o: ["I have seen","have I seen","I saw","did I saw"], a: 1 },
  { lvl: "C1", q: "Not until the results were published ___ how serious the problem was.", o: ["did we realise","had realised we","we realised","we did realise"], a: 0 },
  { lvl: "C1", q: "___ I known about the delay, I would have taken a later flight.", o: ["Should","Were","If","Had"], a: 3 },
  { lvl: "C1", q: "No sooner had she left ___ the phone rang.", o: ["that","when","than","then"], a: 2 },
  { lvl: "C1", q: "___ the bad weather, the event was a great success.", o: ["Although","Despite","Whereas","However"], a: 1 },
  { lvl: "C1", q: "What I find most irritating ___ his constant complaining.", o: ["is","that","are","it is"], a: 0 },
  { lvl: "C1", q: "It's high time the government ___ action on pollution.", o: ["takes","will take","has taken","took"], a: 3 },
  { lvl: "C1", q: "She is said ___ a fortune when she was young.", o: ["having made","that she made","to have made","to make"], a: 2 },
  { lvl: "C1", q: "New measures were introduced to ___ the effects of the drought.", o: ["provoke","mitigate","aggravate","commit"], a: 1 },
  { lvl: "C1", q: "Smartphones have become ___ — you see them literally everywhere.", o: ["ubiquitous","scarce","tentative","obsolete"], a: 0 },
  { lvl: "C1", q: "Everyone knew who would win — the election result was a foregone ___.", o: ["decision","outcome","result","conclusion"], a: 3 },
  { lvl: "C1", q: "Her argument doesn't ___ water — there's no evidence to support it.", o: ["keep","carry","hold","bear"], a: 2 }
];

window.GRAMMAR=[...(window.GRAMMAR1||[]),...(window.GRAMMAR2||[])];
