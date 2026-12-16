from docx import Document

doc = Document()

doc.add_heading('Риски и бюджет проекта', 0)

doc.add_heading('6. Риски проекта', level=1)
doc.add_paragraph('Ниже приведены основные риски проекта, их вероятность, влияние и меры по снижению.')

table_risks = doc.add_table(rows=6, cols=5)
table_risks.style = 'Table Grid'
hdr_cells_r = table_risks.rows[0].cells
hdr_cells_r[0].text = 'Риск'
hdr_cells_r[1].text = 'Описание'
hdr_cells_r[2].text = 'Вероятность'
hdr_cells_r[3].text = 'Влияние'
hdr_cells_r[4].text = 'Меры по снижению'

risks_data = [
    ['Технический риск', 'Проблемы с разработкой рецептуры или производством', 'Средняя', 'Высокое', 'Тестирование прототипов, консультации с экспертами'],
    ['Рыночный риск', 'Низкий спрос или сильная конкуренция', 'Высокая', 'Среднее', 'Маркетинговые исследования, уникальные вкусы'],
    ['Финансовый риск', 'Превышение бюджета на производство', 'Низкая', 'Высокое', 'Строгий контроль расходов, резервный фонд'],
    ['Операционный риск', 'Задержки в регистрации или сертификации', 'Средняя', 'Среднее', 'Параллельное выполнение задач, буферы времени'],
    ['Юридический риск', 'Проблемы с сертификацией продукта', 'Низкая', 'Высокое', 'Сотрудничество с юристами и Роспотребнадзором']
]

for i, row_data in enumerate(risks_data, 1):
    row_cells = table_risks.rows[i].cells
    for j, cell_data in enumerate(row_data):
        row_cells[j].text = cell_data

doc.add_heading('7. Бюджет проекта', level=1)
doc.add_paragraph('Общий бюджет проекта: 200 000 ₽')
doc.add_paragraph('Распределение по категориям:')

table_budget = doc.add_table(rows=8, cols=3)
table_budget.style = 'Table Grid'
hdr_cells_b = table_budget.rows[0].cells
hdr_cells_b[0].text = 'Категория'
hdr_cells_b[1].text = 'Сумма (₽)'
hdr_cells_b[2].text = 'Примечание'

budget_data = [
    ['Разработка рецептур и ТУ', '20 000', 'Ингредиенты и технологические консультации'],
    ['Регистрация и сертификация', '15 000', 'Документы и услуги Роспотребнадзора'],
    ['Контрактное производство', '60 000', 'Тест-партия 300 упаковок'],
    ['Бренд и упаковка', '25 000', 'Дизайн и макеты'],
    ['Сайт и Telegram-бот', '10 000', 'Конструктор Tilda'],
    ['Маркетинг', '100 000', 'Таргет и блогеры'],
    ['Прочие расходы', '20 000', 'Резерв и непредвиденные расходы']
]

for i, row_data in enumerate(budget_data, 1):
    row_cells = table_budget.rows[i].cells
    for j, cell_data in enumerate(row_data):
        row_cells[j].text = cell_data

doc.add_heading('8. Зарплаты участников проекта', level=1)
doc.add_paragraph('Распределение зарплат на основе компетенций и ответственности:')

table_salaries = doc.add_table(rows=5, cols=4)
table_salaries.style = 'Table Grid'
hdr_cells_s = table_salaries.rows[0].cells
hdr_cells_s[0].text = 'Участник'
hdr_cells_s[1].text = 'Компетенции'
hdr_cells_s[2].text = 'Месячная зарплата (₽)'
hdr_cells_s[3].text = 'Финансирование из бюджета'

salaries_data = [
    ['Муфаззалов', 'Рецептуры, брендинг, маркетинг, стратегия', '80 000', '80 000'],
    ['Низямов', 'Регистрация, сертификация, сайт, B2B', '70 000', '70 000'],
    ['Ахмадуллин', 'Производство, маркетплейсы, логистика', '75 000', '75 000']
]

for i, row_data in enumerate(salaries_data, 1):
    row_cells = table_salaries.rows[i].cells
    for j, cell_data in enumerate(row_data):
        row_cells[j].text = cell_data

doc.add_paragraph('Итого на зарплаты: 225 000 ₽ (за первый месяц)')
doc.add_paragraph('Примечание: Зарплаты участников финансируются из общего бюджета проекта. После первого месяца разработки зарплаты могут быть скорректированы на основе результатов.')

doc.add_heading('9. Общие затраты на проект', level=1)
doc.add_paragraph('Объединенный расчет всех затрат:')

table_total = doc.add_table(rows=4, cols=2)
table_total.style = 'Table Grid'
hdr_cells_t = table_total.rows[0].cells
hdr_cells_t[0].text = 'Статья расходов'
hdr_cells_t[1].text = 'Сумма (₽)'

total_data = [
    ['Затраты на проект (производство, маркетинг, регистрация и т.д.)', '200 000'],
    ['Зарплаты участников (1 месяц)', '225 000'],
    ['ИТОГО затрат на проект', '425 000']
]

for i, row_data in enumerate(total_data, 1):
    row_cells = table_total.rows[i].cells
    for j, cell_data in enumerate(row_data):
        row_cells[j].text = cell_data

doc.add_paragraph()
doc.add_paragraph('Детализация:')
doc.add_paragraph('• Бюджет проекта (операционные расходы): 200 000 ₽')
doc.add_paragraph('• Зарплаты команды из 3 человек на первый месяц: 225 000 ₽')
doc.add_paragraph('  - Муфаззалов (рецептуры, брендинг, маркетинг): 80 000 ₽')
doc.add_paragraph('  - Низямов (регистрация, сертификация, сайт): 70 000 ₽')
doc.add_paragraph('  - Ахмадуллин (производство, маркетплейсы): 75 000 ₽')
doc.add_paragraph()
doc.add_paragraph('ОБЩИЕ ЗАТРАТЫ НА ЗАПУСК MVP: 425 000 ₽')

doc.save('risks_budget_updated.docx')
print("Файл risks_budget_updated.docx сохранен с общими затратами.")