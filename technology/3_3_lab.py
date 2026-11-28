string=input("Строка: ").split(" ")
nums =[]
for i in string:
    nums.append(int(i))
odd =[]
even =[]
for j in nums:
    if j%2==0:
        even.append(j)
    else:
        odd.append(j)
print(f"Четные: {even}")
print(f"Нечетные: {odd}")