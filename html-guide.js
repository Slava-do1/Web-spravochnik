// ===== HTML-GUIDE.JS =====
const tagsData = [
    // A
    { name: '!DOCTYPE', desc: 'Указывает тип текущего документа' },
    { name: '!-- --', desc: 'Комментарий в коде документа' },
    { name: 'a', desc: 'Создаёт гиперссылки' },
    { name: 'abbr', desc: 'Указывает, что текст — аббревиатура' },
    { name: 'address', desc: 'Контактная информация автора' },
    { name: 'area', desc: 'Активные области для карт-изображений' },
    { name: 'article', desc: 'Самостоятельный раздел (новость, статья)' },
    { name: 'aside', desc: 'Боковая панель, косвенно связанная с контентом' },
    { name: 'audio', desc: 'Воспроизводит аудиофайлы' },

    // B
    { name: 'b', desc: 'Жирное начертание текста' },
    { name: 'base', desc: 'Базовый адрес для всех относительных ссылок' },
    { name: 'bdi', desc: 'Изолирует текст от изменения направления' },
    { name: 'bdo', desc: 'Задаёт направление вывода текста' },
    { name: 'blockquote', desc: 'Длинная цитата' },
    { name: 'body', desc: 'Основное содержимое страницы' },
    { name: 'br', desc: 'Перенос строки' },
    { name: 'button', desc: 'Создаёт кнопку' },

    // C
    { name: 'canvas', desc: 'Область для рисования через JavaScript' },
    { name: 'caption', desc: 'Заголовок таблицы' },
    { name: 'cite', desc: 'Название произведения (книги, фильма)' },
    { name: 'code', desc: 'Отображает программный код' },
    { name: 'col', desc: 'Задаёт параметры колонки таблицы' },
    { name: 'colgroup', desc: 'Группирует колонки таблицы' },

    // D
    { name: 'data', desc: 'Машиночитаемое содержимое' },
    { name: 'datalist', desc: 'Список вариантов для ввода' },
    { name: 'dd', desc: 'Описание термина в списке' },
    { name: 'del', desc: 'Удалённый текст' },
    { name: 'details', desc: 'Скрываемый/показываемый блок' },
    { name: 'dfn', desc: 'Выделяет термин' },
    { name: 'dialog', desc: 'Диалоговое окно' },
    { name: 'div', desc: 'Универсальный блочный контейнер' },
    { name: 'dl', desc: 'Список описаний' },
    { name: 'dt', desc: 'Термин в списке описаний' },

    // E
    { name: 'em', desc: 'Эмоциональное выделение текста' },
    { name: 'embed', desc: 'Встраивает внешний объект' },

    // F
    { name: 'fieldset', desc: 'Группирует элементы формы' },
    { name: 'figcaption', desc: 'Подпись к figure' },
    { name: 'figure', desc: 'Группирует изображения с подписью' },
    { name: 'footer', desc: 'Нижний колонтитул (подвал)' },
    { name: 'form', desc: 'Создаёт форму' },

    // H
    { name: 'h1', desc: 'Заголовок первого уровня' },
    { name: 'h2', desc: 'Заголовок второго уровня' },
    { name: 'h3', desc: 'Заголовок третьего уровня' },
    { name: 'h4', desc: 'Заголовок четвёртого уровня' },
    { name: 'h5', desc: 'Заголовок пятого уровня' },
    { name: 'h6', desc: 'Заголовок шестого уровня' },
    { name: 'head', desc: 'Метаданные документа' },
    { name: 'header', desc: 'Верхний колонтитул (шапка)' },
    { name: 'hgroup', desc: 'Группирует заголовки' },
    { name: 'hr', desc: 'Горизонтальная линия' },
    { name: 'html', desc: 'Корневой элемент документа' },

    // I
    { name: 'i', desc: 'Курсивное начертание' },
    { name: 'iframe', desc: 'Встроенный фрейм' },
    { name: 'img', desc: 'Выводит изображение' },
    { name: 'input', desc: 'Поле ввода' },
    { name: 'ins', desc: 'Добавленный текст' },

    // K
    { name: 'kbd', desc: 'Клавиши с клавиатуры' },

    // L
    { name: 'label', desc: 'Метка для элемента формы' },
    { name: 'legend', desc: 'Заголовок группы элементов формы' },
    { name: 'li', desc: 'Элемент списка' },
    { name: 'link', desc: 'Связь с внешним ресурсом' },

    // M
    { name: 'main', desc: 'Основное содержимое страницы' },
    { name: 'map', desc: 'Карта-изображение' },
    { name: 'mark', desc: 'Выделенный текст' },
    { name: 'menu', desc: 'Список меню' },
    { name: 'meta', desc: 'Метаданные документа' },
    { name: 'meter', desc: 'Индикатор значения в диапазоне' },

    // N
    { name: 'nav', desc: 'Навигация по сайту' },
    { name: 'noscript', desc: 'Запасной контент при отключённых скриптах' },

    // O
    { name: 'object', desc: 'Встраивает объекты' },
    { name: 'ol', desc: 'Нумерованный список' },
    { name: 'optgroup', desc: 'Группирует option' },
    { name: 'option', desc: 'Пункт выпадающего списка' },
    { name: 'output', desc: 'Вывод результата скрипта' },

    // P
    { name: 'p', desc: 'Абзац текста' },
    { name: 'picture', desc: 'Контейнер для нескольких изображений' },
    { name: 'pre', desc: 'Предварительно форматированный текст' },
    { name: 'progress', desc: 'Индикатор прогресса' },

    // Q
    { name: 'q', desc: 'Короткая цитата' },

    // R
    { name: 'rp', desc: 'Запасной текст для ruby' },
    { name: 'rt', desc: 'Аннотация к тексту' },
    { name: 'rtc', desc: 'Аннотация для иероглифов' },
    { name: 'ruby', desc: 'Встроенная аннотация' },

    // S
    { name: 's', desc: 'Перечёркнутый текст (неактуальный)' },
    { name: 'samp', desc: 'Вывод программы' },
    { name: 'script', desc: 'Подключает скрипты' },
    { name: 'section', desc: 'Раздел документа' },
    { name: 'select', desc: 'Выпадающий список' },
    { name: 'slot', desc: 'Место вставки в веб-компоненте' },
    { name: 'small', desc: 'Мелкий текст (сноски)' },
    { name: 'source', desc: 'Медиафайл для video/audio/picture' },
    { name: 'span', desc: 'Универсальный строчный контейнер' },
    { name: 'strong', desc: 'Важный текст' },
    { name: 'style', desc: 'Определяет CSS-стили' },
    { name: 'sub', desc: 'Нижний индекс' },
    { name: 'summary', desc: 'Заголовок для details' },
    { name: 'sup', desc: 'Верхний индекс' },

    // T
    { name: 'table', desc: 'Таблица' },
    { name: 'tbody', desc: 'Тело таблицы' },
    { name: 'td', desc: 'Ячейка таблицы' },
    { name: 'template', desc: 'Шаблон для клонирования' },
    { name: 'textarea', desc: 'Многострочное текстовое поле' },
    { name: 'tfoot', desc: 'Нижний колонтитул таблицы' },
    { name: 'th', desc: 'Заголовочная ячейка таблицы' },
    { name: 'thead', desc: 'Верхний колонтитул таблицы' },
    { name: 'time', desc: 'Дата и время' },
    { name: 'title', desc: 'Заголовок документа' },
    { name: 'tr', desc: 'Строка таблицы' },
    { name: 'track', desc: 'Текстовая дорожка' },

    // U
    { name: 'u', desc: 'Подчёркнутый текст' },
    { name: 'ul', desc: 'Маркированный список' },

    // V
    { name: 'var', desc: 'Переменная в программе' },
    { name: 'video', desc: 'Воспроизводит видео' },

    // W
    { name: 'wbr', desc: 'Место возможного переноса строки' }
];

// ===== АЛФАВИТ =====
function getAlphabet() {
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W'];
    const map = {
        'A': ['!DOCTYPE', '!-- --', 'a', 'abbr', 'address', 'area', 'article', 'aside', 'audio'],
        'B': ['b', 'base', 'bdi', 'bdo', 'blockquote', 'body', 'br', 'button'],
        'C': ['canvas', 'caption', 'cite', 'code', 'col', 'colgroup'],
        'D': ['data', 'datalist', 'dd', 'del', 'details', 'dfn', 'dialog', 'div', 'dl', 'dt'],
        'E': ['em', 'embed'],
        'F': ['fieldset', 'figcaption', 'figure', 'footer', 'form'],
        'H': ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header', 'hgroup', 'hr', 'html'],
        'I': ['i', 'iframe', 'img', 'input', 'ins'],
        'K': ['kbd'],
        'L': ['label', 'legend', 'li', 'link'],
        'M': ['main', 'map', 'mark', 'menu', 'meta', 'meter'],
        'N': ['nav', 'noscript'],
        'O': ['object', 'ol', 'optgroup', 'option', 'output'],
        'P': ['p', 'picture', 'pre', 'progress'],
        'Q': ['q'],
        'R': ['rp', 'rt', 'rtc', 'ruby'],
        'S': ['s', 'samp', 'script', 'section', 'select', 'slot', 'small', 'source', 'span', 'strong', 'style', 'sub', 'summary', 'sup'],
        'T': ['table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'time', 'title', 'tr', 'track'],
        'U': ['u', 'ul'],
        'V': ['var', 'video'],
        'W': ['wbr']
    };
    return { letters, map };
}

// ===== РЕНДЕР =====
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
        const tagNames = map[letter] || [];
        const sectionTags = tagsData.filter(tag => tagNames.includes(tag.name));

        const filtered = filter 
            ? sectionTags.filter(tag => 
                tag.name.toLowerCase().includes(filter.toLowerCase()) ||
                tag.desc.toLowerCase().includes(filter.toLowerCase())
            )
            : sectionTags;

        if (filtered.length === 0) return;

        totalVisible += filtered.length;

        const section = document.createElement('div');
        section.className = 'tag-section';
        section.id = `letter-${letter}`;

        const title = document.createElement('div');
        title.className = 'tag-section-title';
        title.innerHTML = `${letter} <span class="count">(${filtered.length})</span>`;
        section.appendChild(title);

        filtered.forEach(tag => {
            const row = document.createElement('div');
            row.className = 'tag-row';

            const name = document.createElement('span');
            name.className = 'tag-name html-tag';
            name.textContent = `<${tag.name}>`;

            const desc = document.createElement('span');
            desc.className = 'tag-desc';
            desc.textContent = tag.desc;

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
                <p>Тег не найден</p>
            </div>
        `;
    }
}

// ===== ПОИСК =====
let searchTimeout;
searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        renderTags(this.value);
    }, 300);
});

renderTags();
console.log('HTML-справочник загружен! Всего тегов: ' + tagsData.length);