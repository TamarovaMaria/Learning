string=input("Строка: ").split(" ")
nums =[]
for i in string:
    nums.append(int(i))
print(f"Минимум: {max(nums)}")
print(f"Максимум: {min(nums)}")
print(f"Сумма: {sum(nums)}")
print(f"Cреднее: {sum(nums)/len(nums)}")