# INTERVIEW.md — как помочь человеку рассказать о своём опыте

[Русский](#русский) · [English](#english)

Многие уверены, что «ничего особенного не делали», и рассказывают о себе в одну строку. Задача
агента — достать настоящий опыт: что человек сделал, для кого и что изменилось. **Ничего не
придумывая и не раздувая.** Результат разговора — поля `x.cases` в `data/data.json`
(ситуация → решение → почему так → результат, плюс для кого это было).

## Русский

### Правила честности — до первого вопроса

1. **Ни одной выдуманной цифры.** Цифра — только со слов человека или из документа.
2. **Оценка помечается.** Если человек говорит «примерно», пишем `≈ 20 %` или диапазон
   «15–25 %»; без цифры — словами («заметно меньше жалоб»).
3. **Имена — с разрешения.** Работодателей, клиентов, коллег на странице называем, только
   если человек сказал «можно». Иначе обобщаем: «федеральная сеть аптек», «крупный банк».
4. **NDA соблюдаем.** Если проект под соглашением — убираем названия и точные суммы, оставляем
   суть («сократили расходы на логистику примерно на треть»).
5. **Свои слова человека** важнее красивых. Перефразируем только для ясности.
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

Если человек называет только отвергнутые варианты, довод (`why.argument`) — это одно
предложение «почему выбранный путь лучше», собранное из его же слов. Проверьте его у человека.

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

## English

### Honesty rules, before the first question

1. **No invented numbers.** A number comes from the person or a document.
2. **Mark estimates.** "About" becomes `≈ 20 %` or a range "15–25 %"; with no number, say it in
   words ("noticeably fewer complaints").
3. **Names need permission.** Employers, clients and colleagues are named only if the person
   says so; otherwise generalise ("a national pharmacy chain").
4. **Respect NDAs.** Drop names and exact sums, keep the substance.
5. **The person's own words** over polished ones.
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

### 9. Worked example

A backend developer says "I mostly fixed bugs in payments". Asking what broke most often, how
often, what *he* did versus the team, what else was considered and what changed afterwards
turns it into: *"A payment is charged once"* — duplicate charges on network glitches (≈ 30–40
complaints a month, each handled by hand) → he proposed and built an idempotency key per payment
→ chosen over disabling the button because duplicates also came from the mobile app's retries →
no known duplicate charges in six months, complaints gone. The company stays unnamed (NDA), the
estimate keeps its `≈`, and the title reads for a non-engineer. The full JSON is in the Russian
section above.
