import textract

# Читаем .doc файл
text = textract.process('c:/Users/Timur/Desktop/Dark_market/реестр рисков проекта(7)(3)(1) (2)(1).doc')

print("Содержимое файла:")
print("=" * 80)
print(text.decode('utf-8'))
print("=" * 80)