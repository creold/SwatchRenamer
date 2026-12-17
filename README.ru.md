<img
  align="left"
  height="130"
  width="130"
  src="images/logo.gif"
  alt="Color Names Logo"
/>


# SwatchRenamer

[![GitHub stars](https://img.shields.io/github/stars/creold/SwatchRenamer.svg)](https://github.com/creold/SwatchRenamer) [![Telegram](https://img.shields.io/badge/Telegram%20канал-%40aiscripts-0088CC.svg)](https://t.me/aiscripts) [![Yotube](https://img.shields.io/badge/Youtube-%40SergOsokinArt-FF0000.svg)](https://www.youtube.com/c/SergOsokinArt/videos)

![Cover](images/cover.jpg)

*Инструкция на других языках: [English](README.md)*

## Описание

В Адоб Иллюстратор образцы цвета (swatch) можно переименовывать только по одному за раз и самим придумывать имя. Расширение SwatchRenamer позволяет легко переименовывать цвета документа, используя онлайн-базу из более 32000 имен.   

Расширение автоматически конвертирует данные о выбранных цветах в HEX формат и подбирает по полученным HEX-кодам подходящие имена из базы.  

Во вкладке Color Finder можно искать цвета по имени, подбирать ближайшее имя к выбранному в пикере цвету, копировать значения и добавлять один или несколько найденных цветов в панель Swatches.

## Функциональность

* **Автоматический подбор имен:**  подключается к публичной базе данных и предлагает ближайшие имена для выбранных цветов в панели Swatches по их HEX-коду.
* **Массовое переименование:**  позволяет применять префиксы, суффиксы, автонумерацию и выполнять поиск и замену в именах для нескольких свотчей одновременно.
* **Локальный кеш:** поддерживает работу без подключения к интернету, используя локальную копию базу данных.
* **Фильтрация:** позволяет фильтровать список по вводимому имени в поле поиска и с помощью регулярных выражений.
* **Поиск цветов:** во вкладке Color Finder ищет имена по части названия или регулярному выражению и подбирает ближайшее имя к цвету, выбранному в цветовом пикере.
* **Массовое добавление цветов:** позволяет выбрать несколько найденных цветов и добавить их в Swatches как обычные, глобальные или плашечные цвета.
* **Копирование информации:** копирует имя, HEX, RGB и CMYK для одного или нескольких выбранных в поиске цветов одним списком.

> [!NOTE]   
> Локальная копия базы имен (`colornames.json`) для работы расширения без подключения к интернету сохраняется в папке документов пользователя:   
> **Виндовс:** `C:\Users\<username>\Documents\SwatchRenamer`   
> **Мак:** `/Users/<username>/Documents/SwatchRenamer`
>
> При перезапуске Иллюстратора или нажатии иконки Reload panel внизу панели расширение проверяет версию онлайн-базы и скачивает в папку, если доступна новая версия.

## Требования

* Адоб Иллюстратор CC 2018 v22 или новее.
* ОС: Виндовс или Мак.
* Подключение к интернету не обязательно, но при подключении используется актуальная онлайн-база.

## Установка

Существует два способа установки расширения:

**1. Установка ZXP-файла:**

1. Скачайте и установите [Anastasiy’s Extension Manager](https://install.anastasiy.com/)
2. Скачайте последнюю версию SwatchRenamer из [раздела релизов](https://github.com/creold/SwatchRenamer/releases).
2. Найдите файл `.zxp`.
3. Двойным кликом запустите установку `.zxp` файла или перетащите его на окно Anastasiy’s Extension Manager.
4. Перезапустите Иллюстратор и перейдите в `Window > Extensions > Swatch Renamer`.

**2. Ручная установка (ZIP):**

1. Скачайте последнюю версию SwatchRenamer из [раздела релизов](https://github.com/creold/SwatchRenamer/releases).
2. Распакуйте архив `SwatchRenamer_v1.0.0.zip`.
3. Скопируйте эту папку в папку расширений Иллюстратора. Расположение папки расширений зависит от вашей операционной системы:
    * **Виндовс (x86):** `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions`
    * **Виндовс (x64):** `C:\Program Files\Common Files\Adobe\CEP\extensions`
    * **Виндовс (для пользователя):** `C:\Users\<username>\AppData\Roaming\Adobe\CEP\extensions`
    * **Мак:** `/Library/Application Support/Adobe/CEP/extensions`
4. Перезапустите Иллюстратор и перейдите в `Window > Extensions > Swatch Renamer`.

## Проблемы с отображением интерфейса

Если после установки окно расширения в Иллюстраторе пустое, возможно, потребуется включить режим отладки (Debug Mode).

**Виндовс:**

1. Скачайте `ZXP_PlayerDebugMode_Windows.reg` из репозитория.
2. Двойным кликом запустите файл.
3. Подтвердите добавление ключей в реестр для режима отладки расширений.
4. Перезапустите Иллюстратор.

**Мак:**

1. Скачайте `ZXP_PlayerDebugMode_macOS` из репозитория.
2. Двойным кликом запустите файл.
3. Перезапустите Иллюстратор.

Или вручную

1. Откройте приложение Terminal.
2. Введите следующий список команд и нажмите Enter. Версия CEP зависит от версии Иллюстратора:
```bash
defaults write com.adobe.CSXS.5 PlayerDebugMode 1
defaults write com.adobe.CSXS.6 PlayerDebugMode 1
defaults write com.adobe.CSXS.7 PlayerDebugMode 1
defaults write com.adobe.CSXS.8 PlayerDebugMode 1
defaults write com.adobe.CSXS.9 PlayerDebugMode 1
defaults write com.adobe.CSXS.10 PlayerDebugMode 1
defaults write com.adobe.CSXS.11 PlayerDebugMode 1
defaults write com.adobe.CSXS.12 PlayerDebugMode 1
defaults write com.adobe.CSXS.13 PlayerDebugMode 1
```
3. Перезапустите Иллюстратор.

## Как пользоваться

**Подбор имен**

1. Выберите в панели Swatches образцы цветов и нажмите Get. Если ничего не выбрано, то загрузится список всех образцов документа.
2. Нажмите Suggest, чтобы подобрать автоматические имена из базы, или введите собственные имена.
3. Нажмите Rename, чтобы переименовать выбранные образцы.

> [!WARNING]   
> Не сбрасывайте выбор образцов в панели Swatches до нажатия кнопки Rename. Кроме того, если вы собираетесь продолжить работу с ними же, оставьте их выбранными даже после переименования. Расширение всегда применяет имена к текущим выбранным образцам.

![Get-swatches](images/get-suggest.gif)

**Фильтрация**

Если вы выбрали большой список цветов и сложно найти нужный, то можно использовать фильтрацию по исходным именам. После фильтрации можно применять массовые действия из выпадающего списка Batch Tools только к найденному списку, но при нажатии Rename обработаются имена из полного списка.

1. В верхнем поле введите символы, по которым хотите отфильтровать список Current Name.
2. Нажмите галочку RegEx, чтобы использовать поиск с регулярными выражениями.

![Filter](images/filter.gif)

**Массовое переименование**

Позволяет одновременно применять префиксы, суффиксы, автонумерацию с помощью плейсхолдера `{n}`, выполнять поиск и замену в именах и менять регистр имен.

![Affix](images/prefix-suffix.gif)

Подсказка: с помощью регулярного выражения `.+` можно заменить имя свотчей на общее.

![Numbers](images/replace-autonumbers.gif)

Операции в Batch Tools выполняются последовательно и их можно отменить кнопкой Undo Last Action, которая хранит 20 последних действий. Когда нажмете Rename, финальные имена применятся и история действий очистится.

![Replace](images/find-replace.gif)

**Color Finder**

Вкладка Color Finder помогает найти цвета из базы по имени и добавить их в документ.   

Чтобы подобрать имя к своему цвету, нажмите на цветовой квадрат слева от поиска и выберите цвет в пикере. Расширение подставит ближайшее имя из базы.

![Find](images/color-finder.gif)

Copy Info копирует каждый цвет отдельным блоком Name / HEX / RGB / CMYK в порядке списка. 

![Info](images/copy-info.gif)

Add to Swatches добавляет все выбранные цвета с типом, указанным в переключателе: Normal Color, Global или Spot. Если имя уже занято, расширение добавляет числовой суффикс.

![Swatch](images/add-swatch.gif)

> [!NOTE]   
> Обычный клик выбирает один цвет. Ctrl/Cmd + клик добавляет или убирает цвет из выделения, Shift + клик выделяет диапазон. Счетчик справа от RegEx показывает количество выбранных цветов.

## Технологии и данные

* База [meodai/color-names](https://github.com/meodai/color-names/)
* JavaScript
* ExtendScript
* CEP

## Поддержка автора
Многие мои проекты для Иллюстратора бесплатны для скачивания благодаря поддержке пользователей. Помогите продолжать разработку, поддержав любой суммой через [Buymeacoffee] `USD`, [CloudTips] `RUB`, [ЮMoney] `RUB`, [Т-Банк] `RUB`, [Donatty] `RUB`, [DonatePay] `RUB`. Спасибо.   

[Buymeacoffee]: https://www.buymeacoffee.com/aiscripts
[ЮMoney]: https://yoomoney.ru/to/410011149615582
[CloudTips]: https://pay.cloudtips.ru/p/b81d370e
[T-Bank]: https://www.tinkoff.ru/rm/osokin.sergey127/SN67U9405
[Donatty]: https://donatty.com/sergosokin
[DonatePay]: https://new.donatepay.ru/@osokin

<a href="https://www.buymeacoffee.com/aiscripts">
  <img width="111" height="40" src="https://i.ibb.co/0ssTJQ1/bmc-badge.png">
</a>

<a href="https://pay.cloudtips.ru/p/b81d370e">
  <img width="111" height="40" src="https://i.ibb.co/qLznXkNG/cloudtips-badge.png">
</a>

<a href="https://www.tinkoff.ru/rm/osokin.sergey127/SN67U9405">
  <img width="111" height="40" src="https://i.ibb.co/hRsbYnM/tinkoff-badge.png">
</a>

<a href="https://yoomoney.ru/to/410011149615582">
  <img width="111" height="40" src="https://i.ibb.co/wwrYWJ5/yoomoney-badge.png">
</a>

<a href="https://donatty.com/sergosokin">
  <img width="111" height="40" src="https://i.ibb.co/s61FGCn/donatty-badge.png">
</a>

<a href="https://new.donatepay.ru/@osokin">
  <img width="111" height="40" src="https://i.ibb.co/0KJ94ND/donatepay-badge.png">
</a>

## Поддержка

Нашли ошибку? [Создайте запрос](https://github.com/creold/SwatchRenamer/issues) на Гитхаб или напишите мне на почту.

## Контакты
Эл. почта: <hi@sergosokin.ru>  
Телеграм: [@sergosokin](https://t.me/sergosokin)

## Лицензия

SwatchRenamer распространяется по лицензии [**MIT License**](./LICENSE).   

Вы можете свободно использовать, изменять и распространять это программное обеспечение, в том числе в коммерческих целях, при условии сохранения уведомления об авторских правах и лицензии.

## Изменения

#### 1.0.0 (01-12-2026)

* Первый релиз