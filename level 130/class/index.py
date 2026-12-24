# 1

try:
    num1 = int(input('enter your num1: '))
    num2 = int(input('enter your num2: ')) 
    num1 / num2
except ZeroDivisionError:
    print("ნულზე გაყოფა არ შეიძლება!")
except ValueError:
    print("გთხოვთ, შეიყვანოთ მხოლოდ რიცხვი!")


# 2

try:
    fruits = ["ვაშლი", "ბანანი", "ატამი"]
    user_index = int(input('enter index: '))
    print(fruits[user_index])
except IndexError:
    print('ეგ ინდექსი არ არსებობს ამ სიაში')
except ValueError:
    print("გთხოვთ, შეიყვანოთ მხოლოდ რიცხვი!")


# 3
myltiply = lambda num: num *2

print(myltiply(4))

