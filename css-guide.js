// ===== CSS-GUIDE.JS =====
const cssData = [
    // A
    { name: 'align-content', desc: 'Выравнивание строк во flex-контейнере' },
    { name: 'align-items', desc: 'Выравнивание элементов во flex-контейнере' },
    { name: 'align-self', desc: 'Выравнивание отдельного flex-элемента' },
    { name: 'animation', desc: 'Анимация (сокращение)' },
    { name: 'animation-delay', desc: 'Задержка анимации' },
    { name: 'animation-direction', desc: 'Направление анимации' },
    { name: 'animation-duration', desc: 'Длительность анимации' },
    { name: 'animation-fill-mode', desc: 'Как применяются стили до/после анимации' },
    { name: 'animation-iteration-count', desc: 'Количество повторений анимации' },
    { name: 'animation-name', desc: 'Название анимации' },
    { name: 'animation-play-state', desc: 'Запущена/приостановлена анимация' },
    { name: 'animation-timing-function', desc: 'Скорость изменения анимации' },

    // B
    { name: 'backface-visibility', desc: 'Видимость задней грани при 3D-вращении' },
    { name: 'background', desc: 'Фон (сокращение)' },
    { name: 'background-attachment', desc: 'Прокрутка фона' },
    { name: 'background-clip', desc: 'Область отображения фона' },
    { name: 'background-color', desc: 'Цвет фона' },
    { name: 'background-image', desc: 'Изображение фона' },
    { name: 'background-origin', desc: 'Начало позиционирования фона' },
    { name: 'background-position', desc: 'Позиция фона' },
    { name: 'background-repeat', desc: 'Повторение фона' },
    { name: 'background-size', desc: 'Размер фона' },
    { name: 'border', desc: 'Граница (сокращение)' },
    { name: 'border-bottom', desc: 'Нижняя граница' },
    { name: 'border-bottom-color', desc: 'Цвет нижней границы' },
    { name: 'border-bottom-left-radius', desc: 'Скругление левого нижнего угла' },
    { name: 'border-bottom-right-radius', desc: 'Скругление правого нижнего угла' },
    { name: 'border-bottom-style', desc: 'Стиль нижней границы' },
    { name: 'border-bottom-width', desc: 'Толщина нижней границы' },
    { name: 'border-collapse', desc: 'Схема границ таблицы' },
    { name: 'border-color', desc: 'Цвет границы (сокращение)' },
    { name: 'border-image', desc: 'Граница-изображение' },
    { name: 'border-left', desc: 'Левая граница' },
    { name: 'border-left-color', desc: 'Цвет левой границы' },
    { name: 'border-left-style', desc: 'Стиль левой границы' },
    { name: 'border-left-width', desc: 'Толщина левой границы' },
    { name: 'border-radius', desc: 'Скругление углов' },
    { name: 'border-right', desc: 'Правая граница' },
    { name: 'border-right-color', desc: 'Цвет правой границы' },
    { name: 'border-right-style', desc: 'Стиль правой границы' },
    { name: 'border-right-width', desc: 'Толщина правой границы' },
    { name: 'border-spacing', desc: 'Расстояние между ячейками таблицы' },
    { name: 'border-style', desc: 'Стиль границы' },
    { name: 'border-top', desc: 'Верхняя граница' },
    { name: 'border-top-color', desc: 'Цвет верхней границы' },
    { name: 'border-top-left-radius', desc: 'Скругление левого верхнего угла' },
    { name: 'border-top-right-radius', desc: 'Скругление правого верхнего угла' },
    { name: 'border-top-style', desc: 'Стиль верхней границы' },
    { name: 'border-top-width', desc: 'Толщина верхней границы' },
    { name: 'border-width', desc: 'Толщина границы' },
    { name: 'bottom', desc: 'Отступ снизу' },

    // C
    { name: 'box-shadow', desc: 'Тень блока' },
    { name: 'box-sizing', desc: 'Расчёт ширины/высоты блока' },

    // D
    { name: 'display', desc: 'Тип отображения элемента' },

    // F
    { name: 'flex', desc: 'Flex-свойства (сокращение)' },
    { name: 'flex-basis', desc: 'Базовый размер flex-элемента' },
    { name: 'flex-direction', desc: 'Направление flex-элементов' },
    { name: 'flex-flow', desc: 'flex-direction + flex-wrap' },
    { name: 'flex-grow', desc: 'Коэффициент растяжения' },
    { name: 'flex-shrink', desc: 'Коэффициент сжатия' },
    { name: 'flex-wrap', desc: 'Перенос flex-элементов' },
    { name: 'float', desc: 'Обтекание элемента' },

    // G
    { name: 'gap', desc: 'Расстояние между элементами' },
    { name: 'grid', desc: 'Свойства сетки (сокращение)' },
    { name: 'grid-area', desc: 'Имя или область сетки' },
    { name: 'grid-auto-columns', desc: 'Размер автоматических колонок' },
    { name: 'grid-auto-flow', desc: 'Направление автоматической сетки' },
    { name: 'grid-auto-rows', desc: 'Размер автоматических строк' },
    { name: 'grid-column', desc: 'Начало и конец колонки' },
    { name: 'grid-column-end', desc: 'Конец колонки' },
    { name: 'grid-column-gap', desc: 'Расстояние между колонками' },
    { name: 'grid-column-start', desc: 'Начало колонки' },
    { name: 'grid-gap', desc: 'Расстояние между ячейками' },
    { name: 'grid-row', desc: 'Начало и конец строки' },
    { name: 'grid-row-end', desc: 'Конец строки' },
    { name: 'grid-row-gap', desc: 'Расстояние между строками' },
    { name: 'grid-row-start', desc: 'Начало строки' },
    { name: 'grid-template', desc: 'Шаблон сетки' },
    { name: 'grid-template-areas', desc: 'Имена областей сетки' },
    { name: 'grid-template-columns', desc: 'Шаблон колонок' },
    { name: 'grid-template-rows', desc: 'Шаблон строк' },

    // H
    { name: 'height', desc: 'Высота элемента' },

    // J
    { name: 'justify-content', desc: 'Выравнивание по главной оси' },
    { name: 'justify-items', desc: 'Выравнивание по горизонтали' },
    { name: 'justify-self', desc: 'Выравнивание отдельного элемента' },

    // L
    { name: 'left', desc: 'Отступ слева' },

    // M
    { name: 'margin', desc: 'Внешние отступы' },
    { name: 'margin-bottom', desc: 'Отступ снизу' },
    { name: 'margin-left', desc: 'Отступ слева' },
    { name: 'margin-right', desc: 'Отступ справа' },
    { name: 'margin-top', desc: 'Отступ сверху' },
    { name: 'max-height', desc: 'Максимальная высота' },
    { name: 'max-width', desc: 'Максимальная ширина' },
    { name: 'min-height', desc: 'Минимальная высота' },
    { name: 'min-width', desc: 'Минимальная ширина' },

    // O
    { name: 'opacity', desc: 'Прозрачность элемента' },
    { name: 'order', desc: 'Порядок flex-элемента' },
    { name: 'outline', desc: 'Внешняя граница' },
    { name: 'overflow', desc: 'Поведение при переполнении' },

    // P
    { name: 'padding', desc: 'Внутренние отступы' },
    { name: 'padding-bottom', desc: 'Отступ снизу внутри' },
    { name: 'padding-left', desc: 'Отступ слева внутри' },
    { name: 'padding-right', desc: 'Отступ справа внутри' },
    { name: 'padding-top', desc: 'Отступ сверху внутри' },
    { name: 'position', desc: 'Тип позиционирования' },

    // R
    { name: 'right', desc: 'Отступ справа' },

    // T
    { name: 'text-align', desc: 'Выравнивание текста' },
    { name: 'text-decoration', desc: 'Оформление текста' },
    { name: 'text-indent', desc: 'Отступ первой строки' },
    { name: 'text-shadow', desc: 'Тень текста' },
    { name: 'text-transform', desc: 'Преобразование текста' },
    { name: 'top', desc: 'Отступ сверху' },

    // W
    { name: 'width', desc: 'Ширина элемента' },

    // Z
    { name: 'z-index', desc: 'Порядок перекрытия' }
];

// ===== АЛФАВИТ =====
function getAlphabet() {
    const letters = ['A', 'B', 'C', 'D', 'F', 'G', 'H', 'J', 'L', 'M', 'O', 'P', 'R', 'T', 'W', 'Z'];
    const map = {
        'A': ['align-content', 'align-items', 'align-self', 'animation', 'animation-delay', 'animation-direction', 'animation-duration', 'animation-fill-mode', 'animation-iteration-count', 'animation-name', 'animation-play-state', 'animation-timing-function'],
        'B': ['backface-visibility', 'background', 'background-attachment', 'background-clip', 'background-color', 'background-image', 'background-origin', 'background-position', 'background-repeat', 'background-size', 'border', 'border-bottom', 'border-bottom-color', 'border-bottom-left-radius', 'border-bottom-right-radius', 'border-bottom-style', 'border-bottom-width', 'border-collapse', 'border-color', 'border-image', 'border-left', 'border-left-color', 'border-left-style', 'border-left-width', 'border-radius', 'border-right', 'border-right-color', 'border-right-style', 'border-right-width', 'border-spacing', 'border-style', 'border-top', 'border-top-color', 'border-top-left-radius', 'border-top-right-radius', 'border-top-style', 'border-top-width', 'border-width', 'bottom', 'box-shadow', 'box-sizing'],
        'C': ['color'],
        'D': ['display'],
        'F': ['flex', 'flex-basis', 'flex-direction', 'flex-flow', 'flex-grow', 'flex-shrink', 'flex-wrap', 'float'],
        'G': ['gap', 'grid', 'grid-area', 'grid-auto-columns', 'grid-auto-flow', 'grid-auto-rows', 'grid-column', 'grid-column-end', 'grid-column-gap', 'grid-column-start', 'grid-gap', 'grid-row', 'grid-row-end', 'grid-row-gap', 'grid-row-start', 'grid-template', 'grid-template-areas', 'grid-template-columns', 'grid-template-rows'],
        'H': ['height'],
        'J': ['justify-content', 'justify-items', 'justify-self'],
        'L': ['left'],
        'M': ['margin', 'margin-bottom', 'margin-left', 'margin-right', 'margin-top', 'max-height', 'max-width', 'min-height', 'min-width'],
        'O': ['opacity', 'order', 'outline', 'overflow'],
        'P': ['padding', 'padding-bottom', 'padding-left', 'padding-right', 'padding-top', 'position'],
        'R': ['right'],
        'T': ['text-align', 'text-decoration', 'text-indent', 'text-shadow', 'text-transform', 'top'],
        'W': ['width'],
        'Z': ['z-index']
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
        const propNames = map[letter] || [];
        const sectionTags = cssData.filter(prop => propNames.includes(prop.name));

        const filtered = filter 
            ? sectionTags.filter(prop => 
                prop.name.toLowerCase().includes(filter.toLowerCase()) ||
                prop.desc.toLowerCase().includes(filter.toLowerCase())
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

        filtered.forEach(prop => {
            const row = document.createElement('div');
            row.className = 'tag-row';

            const name = document.createElement('span');
            name.className = 'tag-name css-prop';
            name.textContent = prop.name;

            const desc = document.createElement('span');
            desc.className = 'tag-desc';
            desc.textContent = prop.desc;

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
                <p>Свойство не найдено</p>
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
console.log('CSS-справочник загружен! Всего свойств: ' + cssData.length);