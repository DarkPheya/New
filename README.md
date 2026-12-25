# Пчелодерево

Вики по Bee Swarm Simulator в виде дерева, 692 страницы: ветки это разделы, соты это статьи. Под деревом корни: гайды по ульям, стикеры, новые механики, обновления и хелпер-акки.

Сайт статический, сборка не нужна. Открой `index.html` или запусти `python3 -m http.server 8080`.

- `js/data-bees.js`: пчёлы, редкости, способности
- `js/data-world.js`: поля, мобы, медведи, снаряжение, яйца, гайды и само дерево (`TREE`)
- `js/data-gear.js`: одежда, амулеты, экипировка пчёл, материалы для инструментов
- `js/data-items.js`: предметы, рецепты, плантаторы, нектар
- `js/data-places.js`: магазины, машины, автоматы, события, новые гайды и ветки
- `js/data-stickers.js`: стикеры, их группы, бонусы и где взять
- `js/data-roots.js`: страницы корней (`ROOT_PAGES`) и сами корни (`ROOTS`): механики, обновления, хелперы
- `js/roots.js`: рисует корни. Места на экране заданы в `ROOT_LAY`: `wide` (широкий экран) и `tall` (телефон); `along` кладёт соты группы по одной вдоль ветви (так лежат «Обновления»)
- `img/icons/`: картинки из игры, 128×128, имя файла совпадает с id страницы. Чтобы заменить картинку, положи новый файл с тем же именем. Маленькие копии 48×48 лежат в `img/icons/s/`: при общем плане дерево грузит только их и только для листьев на экране (`iconsCheck` в `js/app.js`), большими картинки становятся при приближении. После добавления новых иконок запусти `python3 tools/icons.py`.
- `img/places/`: скрины мест из игры, имя файла совпадает с id страницы. Новый скрин ещё нужно вписать в `SHOTS` в `js/data-places.js`. Скрин входа называется `<id>-in.webp`
- `js/lang.js`: язык и память браузера (язык, режим картинок, пройдено ли обучение)
- `js/en.js`: английский словарь «русская строка: перевод». Если поменял русский текст, поменяй и ключ здесь, иначе в английской версии останется русский
- `js/app.js`: дерево, поиск, статьи, обучение (`LESSON`). Места на экране заданы в `WIDE` (широкий экран) и `TALL` (телефон)

Темы растут пятью кронами и купой «Новичку»: список и цвета в `ZONES` (`js/data-places.js`).

Чтобы добавить статью, допиши запись в нужный файл данных, её id в `TREE` и картинку `img/icons/<id>.webp` и перевод в `js/en.js`. Для новой купы нужны координаты в `WIDE` и `TALL`. Связи («Для чего нужно», «Что продают») страницы находят сами.

Стикеры разбиты на группы `sk-*` как ряды в альбоме игры (пчёлы, медведи, мобы, вещи, листья, инструменты, Beesmas…). Новая группа: строка `#имя Рус=Eng` в `js/data-stickers.js`, её id в списке групп ветки «Стикеры» (`js/data-roots.js`) и место в `ROOT_LAY` (`js/roots.js`).

Гибридный улей описан как одна из разновидностей улья хелпера: раздел «Гибрид (смешанный)» в статье «Какой улей хелперу» (`alt-hive`). Отдельного корня у него нет. На будущее: гайд по фаззи-улью с несколькими вариантами; в красном, белом и синем столбцах пока только пустые цветные ячейки.

Чтобы добавить страницу в корни, допиши запись в `ROOT_PAGES` и её id в `ROOTS`. Гайды по ульям пока пустые: цветные соты без страниц рисует `js/roots.js`.

Данные взяты из [Bee Swarm Simulator Wiki](https://bee-swarm-simulator.fandom.com) и её [русской версии](https://bee-swarm-simulator.fandom.com/ru) (CC BY-SA). О тестовой версии игры данные с [bssmeta.org](https://bssmeta.org). Фан-проект, не связан с Onett и Roblox.

Картинки принадлежат Onett (автору игры). Скрины мест в `img/places/` и иконки этих мест сняты в игре для сайта. Взяты из открытых фан-проектов на GitHub: [bee_swarm_blitz](https://github.com/gibbles57/bee_swarm_blitz), [hiveutils](https://github.com/hiveutils/hiveutils), [Fuzzy-Macro](https://github.com/Fuzzy-Team/Fuzzy-Macro), [bee-swarm-simulator](https://github.com/jeremy-cdc/bee-swarm-simulator), [BSS-AI](https://github.com/BSS-AI/BSS-AI), [Bee-Swarm-Wiki-J](https://github.com/TheTailsE/Bee-Swarm-Wiki-J), [Bee-Swarm-Tracker](https://github.com/Antoee/Bee-Swarm-Tracker), [Project-Hivemind](https://github.com/OfficialHivemind/Project-Hivemind), [Spirit-Bears-Helper-App](https://github.com/slyazer/Spirit-Bears-Helper-App), [beedle](https://github.com/OfficiallySp/beedle).
