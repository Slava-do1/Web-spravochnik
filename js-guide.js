// ===== JS-GUIDE.JS =====
const jsData = [
    // ===== МЕТОДЫ МАССИВОВ =====
    { name: 'Array.push()', desc: 'Добавляет элемент в конец массива' },
    { name: 'Array.pop()', desc: 'Удаляет последний элемент массива' },
    { name: 'Array.shift()', desc: 'Удаляет первый элемент массива' },
    { name: 'Array.unshift()', desc: 'Добавляет элемент в начало массива' },
    { name: 'Array.map()', desc: 'Создаёт новый массив, преобразуя каждый элемент' },
    { name: 'Array.filter()', desc: 'Создаёт массив из элементов, прошедших проверку' },
    { name: 'Array.reduce()', desc: 'Сворачивает массив в одно значение' },
    { name: 'Array.forEach()', desc: 'Выполняет функцию для каждого элемента' },
    { name: 'Array.find()', desc: 'Находит первый подходящий элемент' },
    { name: 'Array.findIndex()', desc: 'Находит индекс первого подходящего элемента' },
    { name: 'Array.includes()', desc: 'Проверяет, есть ли элемент в массиве' },
    { name: 'Array.indexOf()', desc: 'Находит индекс элемента' },
    { name: 'Array.join()', desc: 'Объединяет массив в строку' },
    { name: 'Array.slice()', desc: 'Возвращает часть массива' },
    { name: 'Array.splice()', desc: 'Добавляет/удаляет элементы' },
    { name: 'Array.sort()', desc: 'Сортирует массив' },
    { name: 'Array.reverse()', desc: 'Разворачивает массив' },
    { name: 'Array.every()', desc: 'Проверяет, все ли элементы проходят проверку' },
    { name: 'Array.some()', desc: 'Проверяет, есть ли элемент, проходящий проверку' },

    // ===== МЕТОДЫ СТРОК =====
    { name: 'String.length', desc: 'Длина строки' },
    { name: 'String.toUpperCase()', desc: 'Преобразует строку в верхний регистр' },
    { name: 'String.toLowerCase()', desc: 'Преобразует строку в нижний регистр' },
    { name: 'String.trim()', desc: 'Удаляет пробелы по краям' },
    { name: 'String.indexOf()', desc: 'Находит индекс подстроки' },
    { name: 'String.lastIndexOf()', desc: 'Находит последний индекс подстроки' },
    { name: 'String.includes()', desc: 'Проверяет, содержит ли строка подстроку' },
    { name: 'String.startsWith()', desc: 'Проверяет, начинается ли строка с подстроки' },
    { name: 'String.endsWith()', desc: 'Проверяет, заканчивается ли строка подстрокой' },
    { name: 'String.slice()', desc: 'Извлекает часть строки' },
    { name: 'String.substring()', desc: 'Извлекает часть строки' },
    { name: 'String.split()', desc: 'Разбивает строку на массив' },
    { name: 'String.replace()', desc: 'Заменяет подстроку' },
    { name: 'String.replaceAll()', desc: 'Заменяет все вхождения подстроки' },
    { name: 'String.repeat()', desc: 'Повторяет строку' },

    // ===== МЕТОДЫ ЧИСЕЛ =====
    { name: 'Number.parseInt()', desc: 'Преобразует строку в целое число' },
    { name: 'Number.parseFloat()', desc: 'Преобразует строку в число с плавающей точкой' },
    { name: 'Number.isNaN()', desc: 'Проверяет, является ли значение NaN' },
    { name: 'Number.isFinite()', desc: 'Проверяет, является ли значение конечным' },
    { name: 'Number.isInteger()', desc: 'Проверяет, является ли значение целым числом' },
    { name: 'Number.toFixed()', desc: 'Округляет число до указанного знака' },
    { name: 'Number.toString()', desc: 'Преобразует число в строку' },

    // ===== ОБЪЕКТЫ =====
    { name: 'Object.keys()', desc: 'Возвращает массив ключей объекта' },
    { name: 'Object.values()', desc: 'Возвращает массив значений объекта' },
    { name: 'Object.entries()', desc: 'Возвращает массив пар [ключ, значение]' },
    { name: 'Object.assign()', desc: 'Копирует свойства объекта' },
    { name: 'Object.freeze()', desc: 'Замораживает объект' },
    { name: 'Object.seal()', desc: 'Запечатывает объект' },

    // ===== МЕТОДЫ ДАТЫ =====
    { name: 'Date.now()', desc: 'Возвращает текущее время в миллисекундах' },
    { name: 'Date.getFullYear()', desc: 'Возвращает год' },
    { name: 'Date.getMonth()', desc: 'Возвращает месяц (0-11)' },
    { name: 'Date.getDate()', desc: 'Возвращает день месяца' },
    { name: 'Date.getDay()', desc: 'Возвращает день недели' },
    { name: 'Date.getHours()', desc: 'Возвращает часы' },
    { name: 'Date.getMinutes()', desc: 'Возвращает минуты' },
    { name: 'Date.getSeconds()', desc: 'Возвращает секунды' },
    { name: 'Date.toISOString()', desc: 'Возвращает дату в ISO-формате' },
    { name: 'Date.toLocaleString()', desc: 'Возвращает дату в локальном формате' },

    // ===== JSON =====
    { name: 'JSON.stringify()', desc: 'Преобразует объект в JSON-строку' },
    { name: 'JSON.parse()', desc: 'Преобразует JSON-строку в объект' },

    // ===== ОПЕРАТОРЫ =====
    { name: 'typeof', desc: 'Возвращает тип значения' },
    { name: 'instanceof', desc: 'Проверяет, является ли объект экземпляром класса' },
    { name: 'delete', desc: 'Удаляет свойство объекта' },
    { name: 'in', desc: 'Проверяет наличие свойства в объекте' },
    { name: 'new', desc: 'Создаёт экземпляр объекта' },
    { name: 'this', desc: 'Ссылка на текущий контекст' },
    { name: 'super', desc: 'Ссылка на родительский класс' },
    { name: 'class', desc: 'Объявляет класс' },
    { name: 'extends', desc: 'Наследует от родительского класса' },
    { name: 'function', desc: 'Объявляет функцию' },
    { name: 'return', desc: 'Возвращает значение из функции' },
    { name: 'if', desc: 'Условный оператор' },
    { name: 'else', desc: 'Альтернативная ветка if' },
    { name: 'switch', desc: 'Множественное условие' },
    { name: 'case', desc: 'Вариант в switch' },
    { name: 'break', desc: 'Выход из цикла или switch' },
    { name: 'continue', desc: 'Переход к следующей итерации цикла' },
    { name: 'for', desc: 'Цикл с счётчиком' },
    { name: 'for...in', desc: 'Цикл по ключам объекта' },
    { name: 'for...of', desc: 'Цикл по значениям итерируемого объекта' },
    { name: 'while', desc: 'Цикл с условием' },
    { name: 'do...while', desc: 'Цикл с пост-условием' },
    { name: 'try', desc: 'Обработка ошибок' },
    { name: 'catch', desc: 'Перехват ошибки' },
    { name: 'finally', desc: 'Блок, выполняемый всегда' },
    { name: 'throw', desc: 'Генерация ошибки' },

    // ===== ОБЪЕКТЫ БРАУЗЕРА =====
    { name: 'document', desc: 'Объект HTML-документа' },
    { name: 'window', desc: 'Объект окна браузера' },
    { name: 'console.log()', desc: 'Вывод в консоль' },
    { name: 'console.error()', desc: 'Вывод ошибки в консоль' },
    { name: 'console.warn()', desc: 'Вывод предупреждения в консоль' },
    { name: 'console.table()', desc: 'Вывод таблицы в консоль' },
    { name: 'alert()', desc: 'Показывает диалоговое окно' },
    { name: 'confirm()', desc: 'Показывает окно подтверждения' },
    { name: 'prompt()', desc: 'Запрашивает ввод данных' },
    { name: 'setTimeout()', desc: 'Выполняет функцию с задержкой' },
    { name: 'setInterval()', desc: 'Выполняет функцию с интервалом' },
    { name: 'clearTimeout()', desc: 'Отменяет setTimeout' },
    { name: 'clearInterval()', desc: 'Отменяет setInterval' },

    // ===== РАБОТА С DOM =====
    { name: 'document.getElementById()', desc: 'Находит элемент по id' },
    { name: 'document.querySelector()', desc: 'Находит первый элемент по CSS-селектору' },
    { name: 'document.querySelectorAll()', desc: 'Находит все элементы по CSS-селектору' },
    { name: 'document.createElement()', desc: 'Создаёт новый элемент' },
    { name: 'element.textContent', desc: 'Текст элемента' },
    { name: 'element.innerHTML', desc: 'HTML-содержимое элемента' },
    { name: 'element.classList', desc: 'Список классов элемента' },
    { name: 'element.classList.add()', desc: 'Добавляет класс' },
    { name: 'element.classList.remove()', desc: 'Удаляет класс' },
    { name: 'element.classList.toggle()', desc: 'Переключает класс' },
    { name: 'element.style', desc: 'Стили элемента' },
    { name: 'element.setAttribute()', desc: 'Устанавливает атрибут' },
    { name: 'element.getAttribute()', desc: 'Получает атрибут' },
    { name: 'element.removeAttribute()', desc: 'Удаляет атрибут' },
    { name: 'element.append()', desc: 'Добавляет дочерний элемент' },
    { name: 'element.remove()', desc: 'Удаляет элемент' },
    { name: 'element.addEventListener()', desc: 'Добавляет обработчик события' },
    { name: 'element.removeEventListener()', desc: 'Удаляет обработчик события' },

    // ===== СОБЫТИЯ =====
    { name: 'click', desc: 'Клик мыши' },
    { name: 'dblclick', desc: 'Двойной клик' },
    { name: 'mousedown', desc: 'Нажатие мыши' },
    { name: 'mouseup', desc: 'Отпускание мыши' },
    { name: 'mousemove', desc: 'Движение мыши' },
    { name: 'mouseenter', desc: 'Вход мыши на элемент' },
    { name: 'mouseleave', desc: 'Выход мыши с элемента' },
    { name: 'keydown', desc: 'Нажатие клавиши' },
    { name: 'keyup', desc: 'Отпускание клавиши' },
    { name: 'keypress', desc: 'Нажатие символьной клавиши' },
    { name: 'submit', desc: 'Отправка формы' },
    { name: 'change', desc: 'Изменение значения' },
    { name: 'input', desc: 'Ввод текста' },
    { name: 'focus', desc: 'Фокус на элементе' },
    { name: 'blur', desc: 'Потеря фокуса' },
    { name: 'load', desc: 'Загрузка страницы или элемента' },
    { name: 'DOMContentLoaded', desc: 'Загрузка DOM-дерева' },
    { name: 'resize', desc: 'Изменение размера окна' },
    { name: 'scroll', desc: 'Прокрутка' },

    // ===== МЕТОДЫ FETCH =====
    { name: 'fetch()', desc: 'Выполняет запрос к серверу' },
    { name: 'response.json()', desc: 'Преобразует ответ в JSON' },
    { name: 'response.text()', desc: 'Преобразует ответ в текст' },

    // ===== PROMISES =====
    { name: 'Promise', desc: 'Объект для асинхронных операций' },
    { name: 'Promise.then()', desc: 'Выполняется при успехе' },
    { name: 'Promise.catch()', desc: 'Выполняется при ошибке' },
    { name: 'Promise.finally()', desc: 'Выполняется всегда' },
    { name: 'Promise.all()', desc: 'Ждёт выполнения всех промисов' },
    { name: 'Promise.race()', desc: 'Ждёт первого выполненного промиса' },
    { name: 'async', desc: 'Объявляет асинхронную функцию' },
    { name: 'await', desc: 'Ожидает выполнения промиса' },
];

// ===== АЛФАВИТ =====
function getAlphabet() {
    const letters = ['A', 'C', 'D', 'F', 'I', 'J', 'K', 'N', 'O', 'P', 'R', 'S', 'T', 'W'];
    const map = {
        'A': ['alert()', 'Array.filter()', 'Array.find()', 'Array.findIndex()', 'Array.forEach()', 'Array.includes()', 'Array.indexOf()', 'Array.join()', 'Array.map()', 'Array.pop()', 'Array.push()', 'Array.reduce()', 'Array.reverse()', 'Array.shift()', 'Array.slice()', 'Array.some()', 'Array.sort()', 'Array.splice()', 'Array.unshift()', 'Array.every()', 'async'],
        'C': ['case', 'catch', 'class', 'clearInterval()', 'clearTimeout()', 'click', 'confirm()', 'console.error()', 'console.log()', 'console.table()', 'console.warn()', 'continue'],
        'D': ['dblclick', 'Date.getDate()', 'Date.getDay()', 'Date.getFullYear()', 'Date.getHours()', 'Date.getMinutes()', 'Date.getMonth()', 'Date.getSeconds()', 'Date.now()', 'Date.toISOString()', 'Date.toLocaleString()', 'delete', 'do...while', 'document', 'document.createElement()', 'document.getElementById()', 'document.querySelector()', 'document.querySelectorAll()', 'DOMContentLoaded'],
        'F': ['fetch()', 'finally', 'for', 'for...in', 'for...of', 'function'],
        'I': ['if', 'in', 'instanceof', 'input'],
        'J': ['JSON.parse()', 'JSON.stringify()'],
        'K': ['keydown', 'keypress', 'keyup'],
        'N': ['new', 'Number.isFinite()', 'Number.isInteger()', 'Number.isNaN()', 'Number.parseFloat()', 'Number.parseInt()', 'Number.toFixed()', 'Number.toString()'],
        'O': ['Object.assign()', 'Object.entries()', 'Object.freeze()', 'Object.keys()', 'Object.seal()', 'Object.values()'],
        'P': ['Promise', 'Promise.all()', 'Promise.catch()', 'Promise.finally()', 'Promise.race()', 'Promise.then()', 'prompt()'],
        'R': ['return'],
        'S': ['setInterval()', 'setTimeout()', 'String.includes()', 'String.indexOf()', 'String.lastIndexOf()', 'String.length', 'String.repeat()', 'String.replace()', 'String.replaceAll()', 'String.slice()', 'String.split()', 'String.startsWith()', 'String.substring()', 'String.toLowerCase()', 'String.toUpperCase()', 'String.trim()', 'String.endsWith()', 'submit', 'super', 'switch'],
        'T': ['this', 'throw', 'try', 'typeof'],
        'W': ['while', 'window']
    };
    return { letters, map };
}

const tagsList = document.getElementById('tagsList');
const searchInput = document.getElementById('searchInput');
const searchCount = document.getElementById('searchCount');
const alphaContainer = document.getElementById('alphaButtons');

const { letters, map } = getAlphabet();

letters.forEach(letter => {
    const btn = document.createElement('a');
    btn.href = `#letter-${letter}`;
    btn.className = 'alpha-btn';
    btn.textContent = letter;
    alphaContainer.appendChild(btn);
});

function renderTags(filter = '') {
    tagsList.innerHTML = '';
    let totalVisible = 0;

    letters.forEach(letter => {
        const itemNames = map[letter] || [];
        const sectionItems = jsData.filter(item => itemNames.includes(item.name));

        const filtered = filter 
            ? sectionItems.filter(item => 
                item.name.toLowerCase().includes(filter.toLowerCase()) ||
                item.desc.toLowerCase().includes(filter.toLowerCase())
            )
            : sectionItems;

        if (filtered.length === 0) return;

        totalVisible += filtered.length;

        const section = document.createElement('div');
        section.className = 'tag-section';
        section.id = `letter-${letter}`;

        const title = document.createElement('div');
        title.className = 'tag-section-title';
        title.innerHTML = `${letter} <span class="count">(${filtered.length})</span>`;
        section.appendChild(title);

        filtered.forEach(item => {
            const row = document.createElement('div');
            row.className = 'tag-row';

            const name = document.createElement('span');
            name.className = 'tag-name js-item';
            name.textContent = item.name;

            const desc = document.createElement('span');
            desc.className = 'tag-desc';
            desc.textContent = item.desc;

            row.appendChild(name);
            row.appendChild(desc);
            section.appendChild(row);
        });

        tagsList.appendChild(section);
    });

    searchCount.textContent = `Всего: ${totalVisible}`;

    if (totalVisible === 0) {
        tagsList.innerHTML = `
            <div class="no-results">
                <p>Ничего не найдено</p>
            </div>
        `;
    }
}

let searchTimeout;
searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        renderTags(this.value);
    }, 300);
});

renderTags();
console.log('JS-справочник загружен! Всего элементов: ' + jsData.length);