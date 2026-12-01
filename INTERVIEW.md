# INTERVIEW.md — как помочь человеку рассказать о своём опыте

[Русский](#русский) · [English](#english)

Многие уверены, что «ничего особенного не делали», и рассказывают о себе в одну строку. Задача
агента — достать настоящий опыт: что человек сделал, для кого и что изменилось. **Ничего не
придумывая и не раздувая.** Результат разговора — поля `x.cases` в `data/data.json`
(ситуация → решение → почему так → результат, плюс для кого это было).

## Русский

### Процесс — как вести разговор

**Сначала анкета.** Порядок: отправьте человеку [QUESTIONNAIRE.ru.md](QUESTIONNAIRE.ru.md) → он заполняет её сам
(15–20 минут, можно голосом) → вы читаете ответы и задаёте только уточнения по лесенке ниже —
там, где ступени пустые → пересказ и подтверждение → ворота → сборка. Если человеку удобнее
говорить, а не заполнять, ведите разговор целиком в чате, как описано ниже.

**Сохраняйте всё в `interview/answers.md`** (шаблон —
[`interview/answers.example.md`](interview/answers.example.md)), по ходу разговора, с датами:
ответы анкеты дословно, каждый уточняющий вопрос и ответ, подтверждённые кейсы с пометкой
«подтверждено» / «оценка ≈» / «не подтверждено». Только дописывайте, ничего не перезаписывайте.
`data/data.json` собирается из этого файла и только из подтверждённого. Папка `interview/` в
`.gitignore` (репозиторий на бесплатном GitHub Pages публичный); история в git — только в
приватном репозитории.

**Первое сообщение с анкетой** (своими словами, коротко):
> Привет! Я помогу собрать вашу страницу об опыте. Вот короткая анкета на 15–20 минут —
> ответьте как удобно, хоть голосом, пропуски не страшны. Потом я задам несколько уточнений.
> Если удобнее просто поговорить — скажите, будем по одному вопросу.

**Уточнения после анкеты.** Не переспрашивайте то, что уже есть. По каждой истории найдите
пустую ступень лесенки и спросите только её; «мы» — уточните, что лично человек. Правила ниже
(один вопрос за сообщение, пересказ, ворота) действуют и здесь.

**Одно сообщение — один вопрос (максимум два).** Не присылайте список (анкета — единственное
исключение). Короткий ответ — не конец темы, а повод уточнить. Пока интервью не закончено,
ничего не собираем и не правим.

**Первое сообщение, если анкету не хотят** (своими словами, коротко):
> Привет! Я помощник, который поможет собрать вашу страницу об опыте. Это займёт минут 20–30:
> я буду задавать по одному вопросу, а вы отвечайте как удобно — хоть голосом, хоть
> обрывками. Ничего не придумываю: цифры только ваши, названия компаний и людей — только
> если разрешите. Начнём: кем и где вы работаете сейчас, и что делаете в обычный день?

**Лесенка уточнений** — на каждый ответ про дело поднимайтесь по ней, пока не получится кейс:
1. Что именно вы сделали? (не «занимались», а конкретное действие)
2. Для кого? Что было не так до этого?
3. Что изменилось после?
4. Какая цифра или доказательство? («Скорее 10 или 50?»)
5. Почему именно так, а не иначе?

На каждом «мы» спрашивайте: «а что из этого лично вы?».

**Пересказ.** После каждого кейса (и не реже, чем раз в 4–5 вопросов) перескажите его
словами человека: «Правильно ли я понял: … ?» Ждите «да» или правку. Оценки помечайте вслух:
«вы сказали "примерно 30" — пишу ≈ 30». Неподтверждённое в данные не идёт.

**Проверка результата — до сборки.** В каждом кейсе есть цифра (≈ с пометкой или диапазон) либо
человек прямо подтвердил: «цифры нет». Не нашли — спросите, не молчите: сборка предупредит о
кейсе без числа, а человек так и не узнает, что его просили. Каждая благодарность или отзыв,
которые он упомянул («меня благодарил директор», «клиент написал…»), становятся записью в
`x.recommendations` (с согласием автора, см. AGENT.md, раздел 3) либо человек говорит «не
включать».

<a id="gate"></a>
**Ворота: когда можно переходить к сборке.** Все пункты:
- есть минимум 3 кейса, в каждом ситуация → решение → почему → результат (меньше — только
  если человек правда больше не вспомнил; тогда напишите в отчёте, почему);
- каждый кейс пересказан и подтверждён, проверка результата выше пройдена;
- заданы обязательные вопросы анкеты: прошлые места работы (2, в начале), за что благодарили
  (13), три вопроса про вкус (16);
- пройдена самопроверка (раздел 7), названия и контакты разрешены явно.

**Когда продолжать, а когда остановиться.** Продолжайте, пока ответ не отвечает на ступени
лесенки. Меняйте тему, если по ней два уточнения подряд ничего не дали. Предложите паузу, если
разговор идёт больше ~40 минут или человек устал: сохраните подтверждённое и договоритесь о
продолжении. Не заканчивайте, пока не пройдены ворота.

**Человек отвечает одной строкой** («ничего особенного не делал»). Не давите и не хвалите
вхолостую. Сузьте вопрос до одного дня или случая: «Вспомните последнюю неделю: что вы делали,
чего без вас не случилось бы?», «Когда вас в последний раз о чём-то спрашивали коллеги?».
Предложите варианты из раздела 2 («что ломалось», «кого учили»). Нет ответа и после двух
таких заходов — запишите в отчёте «по теме нет подтверждённого», ничего не домысливайте.

### Правила честности — до первого вопроса

1. **Ни одной выдуманной цифры.** Цифра — только со слов человека или из документа. Новых
   цифр из его цифр не вычисляем: «12 → 7» не превращаем в «−42 %», «почти вдвое» не
   превращаем в «×2».
2. **Оценка помечается.** Если человек говорит «примерно», пишем `≈ 20 %` или диапазон
   «15–25 %»; без цифры — словами («заметно меньше жалоб»).
3. **Имена — с разрешения.** Работодателей, клиентов, коллег на странице называем, только
   если человек сказал «можно». Иначе обобщаем: «федеральная сеть аптек», «крупный банк».
4. **NDA соблюдаем.** Если проект под соглашением — убираем названия и точные суммы, оставляем
   суть («сократили расходы на логистику примерно на треть»).
5. **Свои слова человека** важнее красивых. Причины и мотивы не пересказываем по смыслу
   («гости заметили бы раньше» ≠ «перекладывает на гостей»): его формулировка или уточняющий
   вопрос.
6. **«Мы» и «я» различаем.** Спрашиваем: «что из этого делали лично вы?»

### 1. Разогрев: по местам работы

Пройдите по каждому месту — от последнего к первому:

- «Что там было **до вас**? Что стало **после вас**?»
- «Чем вы занимались в обычный день? А в самый тяжёлый?»
- «Кто вас туда позвал и зачем?»

### 2. Вопросы, которые достают скрытый вклад

- «Что **ломалось** и кто это чинил?»
- «Что вы **автоматизировали или упростили**, чтобы не делать руками?»
- «С какими **вопросами к вам шли коллеги**?»
- «Что **развалилось бы**, если бы вы ушли завтра?»
- «Какой самый **неприятный случай** вы помните и что вы сделали?»
- «Что вы **убрали или упростили** — лишний шаг, отчёт, правило?»
- «Кого вы **обучили или ввели в работу**?»
- «Какое решение вы **отстояли**, хотя с вами спорили? Почему?»
- «За что вас благодарили — клиенты, руководитель, коллеги?»

### 3. Вопросы под профессию (примеры)

- **Продажи:** с какими клиентами работали, какой был план и сколько выполнили, какую сделку
  вытащили, когда все сдались?
- **Медицина:** сколько пациентов в смену, что изменили в приёме или процедуре, какой случай
  помните, что стало безопаснее?
- **Преподавание:** сколько учеников, какие результаты экзаменов или олимпиад, какой курс
  придумали, кого «вытянули»?
- **Дизайн:** какие продукты или бренды, что изменилось после вашей работы (продажи, заявки,
  жалобы), какое решение защитили перед заказчиком?
- **Логистика и производство:** сколько отгрузок, сроки, потери, что перестроили на складе
  или линии?
- **Ресторан и сервис:** сколько гостей, средний чек, себестоимость, время отдачи, что
  поменяли в меню или кухне?
- **IT:** нагрузка, сбои, скорость, сколько людей пользуется, что ускорили или удешевили?

### 4. Цифры: до и после

- «Сколько было **до** и сколько стало **после**?» — время, деньги, люди, ошибки, жалобы,
  заказы, ученики, пациенты.
- «За какой срок?» — неделя, месяц, год.
- Если человек не знает точно: «Это скорее 10 или скорее 50?» → записываем диапазон с `≈`.
- Если цифры нет совсем — пишем результат словами. Сборка покажет предупреждение — это
  нормально, выдумывать ради него нельзя.

### 5. Собираем кейс

| Поле | Вопрос |
|---|---|
| `customer` | «Для кого это делалось? Внутренний заказчик (отдел, команда) или внешний клиент?» |
| `problem` | «Что было не так до вас и во что это обходилось?» |
| `decision` | «Что вы решили сделать и что конкретно сделали?» |
| `why` | «Какие ещё были варианты? Почему не они? Какой довод всё решил?» |
| `result` | «Что изменилось? Какая цифра "после"? Кто это подтвердит?» |

Если выбора на самом деле не было (так требует протокол, так принято в профессии), не
выдумывайте альтернативы: оставьте `"alternatives": []`, а в `why.argument` запишите ответ
человека на вопрос «почему вы сделали именно так?». Своими словами довод не сочиняйте — если
ответа нет, спросите ещё раз или напишите в отчёте, что довод не подтверждён.

Не подталкивайте к геройству. Вопросы «что бы развалилось без вас» нужны, чтобы человек
вспомнил свою роль, а не чтобы рутинная работа превратилась в спасение компании. Если человек
говорит «это обычная работа, так делают все» — так и пишем, но с цифрой и результатом.

### 6. Доказательства

Спросите, что можно показать или на что сослаться: ссылка на проект, фото, отзыв клиента,
грамота, публикация, отчёт, цифры из системы. Источник пишем в `source` кейса и в
`x.sources`.

### 7. Самопроверка: «не преуменьшил ли я?»

Перед тем как закончить, пройдите с человеком:

- [ ] У каждого места работы есть хотя бы одно «после меня стало…».
- [ ] Есть кейс, где человек что-то **упростил или убрал**.
- [ ] Есть кейс про **людей**: обучил, ввёл в работу, помирил, собрал команду.
- [ ] Хотя бы в двух кейсах есть цифра или честный диапазон.
- [ ] Самое сложное, что человек сделал, есть на странице.
- [ ] Ни одна цифра не придумана, оценки помечены `≈`.
- [ ] Названия компаний и людей — только с разрешения.

### 8. Короткая версия: 10 вопросов на 15 минут

1. Где вы работали и кем — коротко, по годам?
2. Что было до вас на последнем месте и что стало после?
3. Какую проблему вы решили, которой гордитесь больше всего?
4. Для кого это было — внутри компании или для клиентов?
5. Какие ещё были варианты и почему выбрали свой?
6. Что изменилось в цифрах: до → после (можно примерно)?
7. С какими вопросами к вам чаще всего шли?
8. Что бы развалилось, если бы вы ушли?
9. Кого вы обучили или кому помогли вырасти?
10. Что из этого можно показать: ссылка, фото, отзыв, документ?

### 9. Пример: из «просто чинил баги» — в кейс

Короткий кусок настоящего по форме разговора (персонаж выдуман). Человек — бэкенд-разработчик,
о себе он сказал: «да я в основном баги в платёжке чинил».

> **Агент:** Что ломалось чаще всего, когда вы пришли?
> **Человек:** Ну, платежи иногда двоились. Клиент нажимал «оплатить», сеть моргала — и списывало два раза.
> **Агент:** Как часто? Хотя бы порядок: раз в день, раз в неделю?
> **Человек:** В поддержку приходило где-то 30–40 жалоб в месяц. Каждую разбирали вручную.
> **Агент:** Что сделали лично вы, а что команда?
> **Человек:** Я предложил ключ идемпотентности на каждый платёж и сам написал. Ревьюил тимлид.
> **Агент:** Были другие варианты?
> **Человек:** Хотели просто блокировать кнопку на фронте. Но двойные запросы шли и от ретраев мобильного клиента, кнопка бы не спасла.
> **Агент:** Что стало после?
> **Человек:** Двойных списаний за полгода не было ни одного, насколько я знаю. Жалоб по этой теме — ноль.
> **Агент:** Для кого это было? И можно ли назвать компанию?
> **Человек:** Для поддержки и для клиентов. Компанию лучше не называть, NDA.

Что агент кладёт в `data.json` — сильно, но ничего сверх сказанного:

```json
{
  "id": "double-charge",
  "title": "Платёж списывается один раз",
  "customer": { "name": "клиенты и служба поддержки", "kind": "external" },
  "org": "сервис онлайн-платежей",
  "problem": "При сбое сети платёж иногда проходил дважды: ≈ 30–40 жалоб в месяц, каждую поддержка разбирала вручную.",
  "decision": "Предложил и сделал ключ идемпотентности для каждого платежа: повторный запрос возвращает результат первого, а не списывает снова.",
  "why": {
    "alternatives": [{ "option": "Блокировать кнопку «Оплатить» на сайте", "rejected": "дубли шли и от автоматических повторов мобильного приложения" }],
    "argument": "Защита на сервере закрывает дубли из любого источника, а не только из одной кнопки."
  },
  "result": "За полгода после запуска — ни одного известного двойного списания; жалобы на дубли пропали (было ≈ 30–40 в месяц).",
  "metrics": [{ "value": "≈ 35 → 0", "label": "жалоб на двойные списания в месяц" }]
}
```

Что здесь сделано правильно: «мы» отделено от «я» (ревью — тимлида, решение и код — его);
«где-то 30–40» стало `≈ 30–40`, а не «40»; «насколько я знаю» сохранено как «известного»;
компания по NDA обобщена; заголовок понятен человеку не из IT.

### 10. Пример не из IT: «я просто веду математику»

Учительница математики, 11 лет в одной школе (персонаж выдуман).

> **Агент:** Что было в ваших классах до вас и что стало после?
> **Человек:** Да ничего особенного. Ну, раньше из 9-х на профильную математику шли человека три, а сейчас обычно восемь–десять.
> **Агент:** Что вы для этого делали — лично вы?
> **Человек:** Вела кружок по пятницам, бесплатно. Разбирали задачи из жизни: скидки, кредиты, расписание автобусов.
> **Агент:** Почему именно так, а не, скажем, дополнительные уроки по учебнику?
> **Человек:** Дети учебника и так наелись. Когда задача про их телефон или кредит родителей, они сами спрашивают «а как посчитать».
> **Агент:** Можно назвать школу?
> **Человек:** Да, можно, директор не против.

```json
{
  "id": "math-club",
  "title": "Математика, которую хочется выбрать",
  "customer": { "name": "ученики 7–9-х классов", "kind": "external" },
  "org": "школа №12",
  "problem": "Из девятых классов на профильную математику уходили ≈ 3 человека в год: предмет казался оторванным от жизни.",
  "decision": "Открыла бесплатный кружок по пятницам: задачи из жизни — скидки, кредиты, расписание автобусов.",
  "why": {
    "alternatives": [],
    "argument": "Дети устали от задач из учебника; задача про их телефон или кредит родителей заставляет самим спросить «а как посчитать»."
  },
  "result": "На профильную математику теперь обычно идут ≈ 8–10 человек в год вместо ≈ 3.",
  "metrics": [{ "value": "≈ 3 → 8–10", "label": "выбирают профильную математику" }]
}
```

Альтернатив не было — их и нет в данных; довод — слова самой учительницы; «обычно
восемь–десять» стало диапазоном с `≈`; школу назвали, потому что разрешили.

## English

### Process: how to run the conversation

**Questionnaire first.** The flow: send the person [QUESTIONNAIRE.md](QUESTIONNAIRE.md) → they fill it in on
their own (15–20 minutes, voice is fine) → you read the answers and ask only targeted follow-ups
with the ladder below, where a step is empty → playback and confirmation → the gate → build. If
the person prefers talking to filling in a form, run the whole interview in chat as below.

**Save everything to `interview/answers.md`** (template:
[`interview/answers.example.md`](interview/answers.example.md)) as you go, with dates: the
questionnaire answers verbatim, every follow-up question and answer, and each confirmed case with
facts marked `confirmed` / `estimate ≈` / `not confirmed`. Append only, never overwrite.
`data/data.json` is built from this file, and only from what was confirmed. `interview/` is
git-ignored (a free GitHub Pages repo is public); history in git needs a private repo.

**Opening message with the questionnaire** (in your own words, short):
> Hi! I will help you turn your experience into a page. Here is a short form, 15–20 minutes;
> answer however is easy, voice is fine, gaps are fine. Then I will ask a few follow-ups. If you
> would rather just talk, say so and we go one question at a time.

**Follow-ups after the questionnaire.** Do not re-ask what is already answered. For each story,
find the empty ladder step and ask only that; on every "we", ask what was theirs. The rules below
(one question per message, playback, the gate) apply here too.

**One question per message (two at most).** Never send a list (the questionnaire is the only
exception). A short answer is a reason to dig deeper, not the end of the topic. Do not build or
edit anything until the interview is done.

**Opening message if they skip the questionnaire** (in your own words, short):
> Hi! I will help you turn your experience into a page. It takes about 20–30 minutes: I ask one
> question at a time and you answer however is easy, even by voice or in fragments. I invent
> nothing: numbers are only yours, company and people names only with your permission. First:
> what do you do now, where, and what does a normal day look like?

**Follow-up ladder**, for every answer about a piece of work, until it becomes a case:
1. What exactly did you do? (a concrete action, not "I handled")
2. For whom? What was wrong before?
3. What changed afterwards?
4. What number or proof? ("Closer to 10 or 50?")
5. Why this way and not another?

On every "we", ask: "which part was you personally?"

**Playback.** After each case (and at least every 4–5 questions) restate it in the person's own
words: "Did I get it right: …?" Wait for a yes or a correction. Say estimates aloud ("you said
about 30, I write ≈ 30"). Anything unconfirmed stays out of the data.

**Result check, before building.** Every case has a number (marked `≈` or a range) or the person
has explicitly confirmed "there is no number". If neither, ask; do not stay silent: the build only
warns about a case without a number and the person never learns they were asked. Every thanks or
feedback they mentioned ("the director thanked me", "a client wrote…") becomes an
`x.recommendations` entry (with the author's consent, see AGENT.md section 3) or the person says
to leave it out.

**Gate: when building may start.** All of:
- at least 3 cases, each with situation → decision → why → result (fewer only if the person truly
  has no more; say why in the report);
- every case read back and confirmed, the result check above done;
- the required questionnaire questions asked: past jobs (2, at the start), what they were
  thanked for (13), the three taste questions (16);
- the self-check (section 7) done, names and contacts explicitly allowed or generalised.

**Continue or stop.** Continue while an answer leaves a ladder step empty. Change topic when two
follow-ups in a row add nothing. Offer a pause after ~40 minutes or when the person tires: save
what is confirmed and agree on a resume. Do not finish before the gate.

**A one-line person** ("nothing special"). No pressure, no empty praise. Narrow the question to
one day or one incident: "Think of last week: what did you do that would not have happened
without you?", "When did a colleague last ask you for help?". Offer prompts from section 2
("what broke", "whom did you train"). Still nothing after two such tries: note "no confirmed
material on this" in the report and invent nothing.

### Honesty rules, before the first question

1. **No invented numbers.** A number comes from the person or a document. Compute nothing
   new from it: "12 → 7" never becomes "−42 %", "almost twice" never becomes "×2".
2. **Mark estimates.** "About" becomes `≈ 20 %` or a range "15–25 %"; with no number, say it in
   words ("noticeably fewer complaints").
3. **Names need permission.** Employers, clients and colleagues are named only if the person
   says so; otherwise generalise ("a national pharmacy chain").
4. **Respect NDAs.** Drop names and exact sums, keep the substance.
5. **The person's own words** over polished ones. Never reword a reason or motive by its
   meaning ("guests would have noticed sooner" is not "shifts it onto guests"): their wording,
   or a clarifying question.
6. **Separate "we" from "I":** "What did you do yourself?"

### 1. Warm-up by timeline

For each job, latest first: "What was there **before you**? What was there **after you**?"
"What was a normal day like? The hardest day?"

### 2. Probes for hidden impact

What **broke** and who fixed it? What did you **automate or simplify**? What did colleagues
**come to you** for? What would **fall apart** if you left tomorrow? The worst **incident** and
what you did? What did you **remove**? Whom did you **train or onboard**? Which decision did you
**defend**, and why? What were you thanked for?

### 3. Field-specific probes

Sales (plan vs. done, the deal you saved), medicine (patients per shift, what became safer),
teaching (students, exam results, a course you built), design (what changed after your work),
logistics and manufacturing (shipments, lead times, losses), hospitality (guests, food cost,
ticket times), IT (load, outages, speed, users).

### 4. Numbers: before and after

Before → after, over what period. Unsure? "Closer to 10 or to 50?" → a range with `≈`. No
number at all → say it in words; the build warns, and that is fine.

### 5. Shaping a case

`customer` (who it was for, internal or external) → `problem` → `decision` → `why`
(alternatives and the deciding argument) → `result`. If only rejected options are given, the
argument is one sentence on why the chosen path is better, built from the person's words and
checked with them.

### 6. Evidence

Links, photos, client reviews, awards, publications, reports, numbers from a system. Record the
source in the case's `source` and in `x.sources`.

### 7. Self-check: "Did I undersell myself?"

Every job has an "after me…"; one case about simplifying or removing; one case about people;
at least two cases with a number or an honest range; the hardest thing they did is on the page;
no invented numbers, estimates marked `≈`; names only with permission.

### 8. Short version: 10 questions in 15 minutes

1. Where and as whom, by year? 2. Before and after you at the last job? 3. The problem you're
proudest of solving? 4. Who was it for? 5. Other options, and why yours? 6. What changed in
numbers (roughly is fine)? 7. What did people come to you for? 8. What would fall apart without
you? 9. Whom did you train? 10. What can be shown: a link, photo, review, document?

### 9–10. Worked examples

No real choice to make? Leave `"alternatives": []` and write the person's own answer to "why
did you do it this way?" — never an argument of your own. Do not push routine work into
heroics; "everyone does it this way" is fine, with the number and the result. Section 10 (RU)
shows a maths teacher whose after-school club tripled the students choosing advanced maths.


A backend developer says "I mostly fixed bugs in payments". Asking what broke most often, how
often, what *he* did versus the team, what else was considered and what changed afterwards
turns it into: *"A payment is charged once"* — duplicate charges on network glitches (≈ 30–40
complaints a month, each handled by hand) → he proposed and built an idempotency key per payment
→ chosen over disabling the button because duplicates also came from the mobile app's retries →
no known duplicate charges in six months, complaints gone. The company stays unnamed (NDA), the
estimate keeps its `≈`, and the title reads for a non-engineer. The full JSON is in the Russian
section above.
