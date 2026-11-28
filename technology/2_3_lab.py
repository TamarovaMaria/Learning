num = int(input("Число: "))
if num>1:
    sum=0
    for i in range(num+1):
        sum+=i
    print(sum)
else:
    print("Ошибка")