# Пчелодерево

Вики по Bee Swarm Simulator в виде дерева, 382 страницы: ветки это разделы, соты это статьи.

Сайт статический, сборка не нужна. Открой `index.html` или запусти `python3 -m http.server 8080`.

- `js/data-bees.js`: пчёлы, редкости, способности
- `js/data-world.js`: поля, мобы, медведи, снаряжение, яйца, гайды и само дерево (`TREE`)
- `js/data-gear.js`: одежда, амулеты, экипировка пчёл, материалы для инструментов
- `js/data-items.js`: предметы, рецепты, плантаторы, нектар
- `js/data-places.js`: магазины, машины, автоматы, события, новые гайды и ветки
- `img/icons/`: картинки из игры, 128×128, имя файла совпадает с id страницы. Чтобы заменить картинку, положи новый файл с тем же именем
- `js/app.js`: дерево, поиск, статьи. Места куп на экране заданы в `WIDE` (широкий экран) и `TALL` (телефон)

Чтобы добавить статью, допиши запись в нужный файл данных, её id в `TREE` и картинку `img/icons/<id>.webp`. Для новой купы нужны координаты в `WIDE` и `TALL`. Связи («Для чего нужно», «Что продают») страницы находят сами.

Данные взяты из [Bee Swarm Simulator Wiki](https://bee-swarm-simulator.fandom.com) и её [русской версии](https://bee-swarm-simulator.fandom.com/ru) (CC BY-SA). Фан-проект, не связан с Onett и Roblox.

Картинки принадлежат Onett (автору игры). Взяты из открытых фан-проектов на GitHub: [bee_swarm_blitz](https://github.com/gibbles57/bee_swarm_blitz), [hiveutils](https://github.com/hiveutils/hiveutils), [Fuzzy-Macro](https://github.com/Fuzzy-Team/Fuzzy-Macro), [bee-swarm-simulator](https://github.com/jeremy-cdc/bee-swarm-simulator), [BSS-AI](https://github.com/BSS-AI/BSS-AI), [Bee-Swarm-Wiki-J](https://github.com/TheTailsE/Bee-Swarm-Wiki-J), [Bee-Swarm-Tracker](https://github.com/Antoee/Bee-Swarm-Tracker), [Project-Hivemind](https://github.com/OfficialHivemind/Project-Hivemind), [Spirit-Bears-Helper-App](https://github.com/slyazer/Spirit-Bears-Helper-App), [beedle](https://github.com/OfficiallySp/beedle).
