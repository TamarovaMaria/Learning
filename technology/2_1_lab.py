grade = int(input("Балл: "))
if -1<grade<50:
    print(2)
elif 49<grade<70:
    print(3)
elif -69<grade<85:
    print(4)
elif 84<grade<101:
    print(5)
else:
    print("Ошибка")