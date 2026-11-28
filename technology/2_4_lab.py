num = int(input("Число: "))
if 0<num<11:
    for i in range(1,11):
        print(f"{num} x {i} = {num*i}")
else:
    print("Ошибка")