num = int(input("Секунды: "))
print(f"{int(num/3600)} ч {int((num-(int(num/3600)*3600))/60)} мин {num-int(num/3600)*3600-int((num-(int(num/3600)*3600))/60)*60} с")