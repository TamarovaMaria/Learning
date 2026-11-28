def krug():
    r = int(input("Радиус: "))
    return r*r*3.14159
def kvadr():
    a, b = int(input("Длина: ")), int(input("Ширина: "))
    return a*b
def tri():
    h, f = int(input("Высота: ")), int(input("Основание: "))
    return h*f*0.5

form = input("Фигура: ")
if form == "круг":
    print(f"Площадь: {krug()}")
elif form == "прямоугольник":
    print(f"Площадь: {kvadr()}")
elif form == "треугольник":
    print(f"Площадь: {tri()}")