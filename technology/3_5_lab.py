def add(marks):
    mark = int(input("Оценка: "))
    marks.append(mark)
    print("Оценка добавлена")
    return marks

def show(marks):
    print("Оценки: ")
    print(*marks)

def avg(marks):
    print(f"Средний балл: {sum(marks)/len(marks)}")

def max_min(marks):
    print(f"Минимум: {min(marks)}")
    print(f"Максимум: {max(marks)}")

marks =[]
while True:
    print("1 – добавить оценку\n2 – показать все оценки\n3 – показать средний балл\n4 – показать минимальную и максимальную оценки\n0 – выход")
    
    action = int(input("Введите команду: "))
    if action==1:
        add(marks)
    elif action==2:
        show(marks)
    elif action==3:
        avg(marks)
    elif action==4:
        max_min(marks)
    else:
        break