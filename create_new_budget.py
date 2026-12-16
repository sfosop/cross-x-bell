from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = Document()

# Заголовок
title = doc.add_heading('БЮДЖЕТ ПРОЕКТА', level=1)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_paragraph('Проект: Запуск MVP - Производство и продажа полезной еды (аналог Huel)')
doc.add_paragraph('Команда: Муфаззалов, Низямов, Ахмадуллин')
doc.add_paragraph()

# Источники финансирования
doc.add_heading('Источники финансирования', level=2)
doc.add_paragraph('(личные средства, кредитно-заемные средства, краудфандинг, инвестиции, гранты, спонсорство, благотворительность и др)')

table_sources = doc.add_table(rows=7, cols=3)
table_sources.style = 'Table Grid'

# Заголовок таблицы источников
header_cells = table_sources.rows[0].cells
header_cells[0].text = '№'
header_cells[1].text = 'Источник финансирования'
header_cells[2].text = 'Процент в бюджете'

# Данные источников (все из личных средств)
sources_data = [
    ['1', 'Личные средства', '100'],
    ['2', '', ''],
    ['3', '', ''],
    ['4', '', ''],
    ['5', '', '']
]

for i, row_data in enumerate(sources_data, 1):
    row_cells = table_sources.rows[i].cells
    for j, cell_data in enumerate(row_data):
        row_cells[j].text = cell_data

# Итого строка
total_cells = table_sources.rows[6].cells
total_cells[1].text = 'Итого'
total_cells[2].text = '100'

doc.add_paragraph()

# Смета расходов
doc.add_heading('Смета расходов', level=2)
doc.add_paragraph('(наименование расходов – обязательно, детализация в рублях - факультативно)')

table_budget = doc.add_table(rows=22, cols=5)
table_budget.style = 'Table Grid'

# Заголовок таблицы расходов
hdr = table_budget.rows[0].cells
hdr[0].text = '№'
hdr[1].text = 'Наименование расходов'
hdr[2].text = 'Стоимость (ед.), руб'
hdr[3].text = 'Кол-во единиц'
hdr[4].text = 'Общая стоимость, руб'

# 1. Оплата труда
row = 1
cells = table_budget.rows[row].cells
cells[0].text = '1'
cells[1].text = 'Оплата труда (мес.)'
cells[2].text = 'Оплата труда (мес.)'
cells[3].text = 'Оплата труда (мес.)'
cells[4].text = 'Оплата труда (мес.)'

row = 2
cells = table_budget.rows[row].cells
cells[0].text = '1.1'
cells[1].text = 'Муфаззалов (рецептуры, брендинг, маркетинг)'
cells[2].text = '80 000'
cells[3].text = '1'
cells[4].text = '80 000'

row = 3
cells = table_budget.rows[row].cells
cells[0].text = '1.2'
cells[1].text = 'Низямов (регистрация, сертификация, сайт)'
cells[2].text = '70 000'
cells[3].text = '1'
cells[4].text = '70 000'

row = 4
cells = table_budget.rows[row].cells
cells[0].text = '1.3'
cells[1].text = 'Ахмадуллин (производство, маркетплейсы)'
cells[2].text = '75 000'
cells[3].text = '1'
cells[4].text = '75 000'

row = 5
cells = table_budget.rows[row].cells
cells[1].text = 'Всего оплата труда'
cells[4].text = '225 000'

row = 6
cells = table_budget.rows[row].cells
cells[1].text = 'Страховые взносы (+27,1% к размеру оплаты труда)'
cells[4].text = '60 975'

row = 7
cells = table_budget.rows[row].cells
cells[1].text = 'Фонд заработной платы'
cells[4].text = '285 975'

# 2. Расходы на оборудование и материалы
row = 8
cells = table_budget.rows[row].cells
cells[0].text = '2'
cells[1].text = 'Расходы на оборудование и материалы'
cells[2].text = 'Расходы на оборудование и материалы'
cells[3].text = 'Расходы на оборудование и материалы'
cells[4].text = 'Расходы на оборудование и материалы'

row = 9
cells = table_budget.rows[row].cells
cells[0].text = '2.1'
cells[1].text = 'Контрактное производство (тест-партия 300 упаковок)'
cells[2].text = '60 000'
cells[3].text = '1'
cells[4].text = '60 000'

row = 10
cells = table_budget.rows[row].cells
cells[0].text = '2.2'
cells[1].text = 'Ингредиенты для разработки рецептур'
cells[2].text = '20 000'
cells[3].text = '1'
cells[4].text = '20 000'

row = 11
cells = table_budget.rows[row].cells
cells[0].text = '2.3'
cells[1].text = 'Упаковка и дизайн'
cells[2].text = '25 000'
cells[3].text = '1'
cells[4].text = '25 000'

row = 12
cells = table_budget.rows[row].cells
cells[1].text = 'Всего расходов на оборудование и материалы'
cells[4].text = '105 000'

# 3. Услуги сторонних организаций
row = 13
cells = table_budget.rows[row].cells
cells[0].text = '3'
cells[1].text = 'Услуги сторонних организаций'
cells[2].text = 'Услуги сторонних организаций'
cells[3].text = 'Услуги сторонних организаций'
cells[4].text = 'Услуги сторонних организаций'

row = 14
cells = table_budget.rows[row].cells
cells[0].text = '3.1'
cells[1].text = 'Регистрация ИП и сертификация'
cells[2].text = '15 000'
cells[3].text = '1'
cells[4].text = '15 000'

row = 15
cells = table_budget.rows[row].cells
cells[0].text = '3.2'
cells[1].text = 'Разработка сайта (Tilda) и Telegram-бот'
cells[2].text = '10 000'
cells[3].text = '1'
cells[4].text = '10 000'

row = 16
cells = table_budget.rows[row].cells
cells[1].text = 'Всего расходов на услуги сторонних организаций'
cells[4].text = '25 000'

# 4. Иные расходы
row = 17
cells = table_budget.rows[row].cells
cells[0].text = '4'
cells[1].text = 'Иные расходы'
cells[2].text = 'Иные расходы'
cells[3].text = 'Иные расходы'
cells[4].text = 'Иные расходы'

row = 18
cells = table_budget.rows[row].cells
cells[0].text = '4.1'
cells[1].text = 'Маркетинг (таргет, блогеры)'
cells[2].text = '100 000'
cells[3].text = '1'
cells[4].text = '100 000'

row = 19
cells = table_budget.rows[row].cells
cells[0].text = '4.2'
cells[1].text = 'Резерв и непредвиденные расходы'
cells[2].text = '20 000'
cells[3].text = '1'
cells[4].text = '20 000'

row = 20
cells = table_budget.rows[row].cells
cells[1].text = 'Всего иных расходов'
cells[4].text = '120 000'

# ИТОГО
row = 21
cells = table_budget.rows[row].cells
cells[0].text = '5'
cells[1].text = 'ИТОГО:'
cells[4].text = '535 975'

doc.save('risks_budget.docx')
print("Файл risks_budget.docx переделан в соответствии с шаблоном бюджета.")
