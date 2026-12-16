from docx import Document

# Читаем загруженный файл
doc = Document('c:/Users/Timur/Desktop/Dark_market/бюджет проекта(12)(2)(2).docx')

print("Содержимое файла:")
print("=" * 80)

for i, para in enumerate(doc.paragraphs):
    if para.text.strip():
        print(f"{i}: {para.text}")

print("\n" + "=" * 80)
print("Таблицы:")
for table_idx, table in enumerate(doc.tables):
    print(f"\nТаблица {table_idx}:")
    for row_idx, row in enumerate(table.rows):
        row_data = [cell.text for cell in row.cells]
        print(f"  Строка {row_idx}: {row_data}")
