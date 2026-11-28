import random
n =random.randint(1, 100)
count=0
while True:
    num = int(input("Число: "))
    count+=1
    if num==n:
        print(f"Угадано за {count} попыток.")
        break
    elif num>n:
        print("Загаданное число меньше")
    elif num<n:
        print("Загаданное число больше")