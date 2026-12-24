# # 2)
# student = {
#     "name": "გიორგი", 
#     "age": 16, 
#     "grade": 10
# }

# choose = input('enter key: ')
# try:
#     student[choose]
# except KeyError:
#     print("ასეთი ინფორმაცია არ მოიძებნა!")

# # 3)
# try:
#     age = int(input('enter your age: '))
# except ValueError:
#     print('ასაკი რიცხვებში უნდა შემოიყვანო მაგ. 18 ან 20: ')
# finally:
#     print("პროგრამამ დაასრულა მუშაობა.")

# # 4)
# add_numbers = lambda a,b: a+b
# print(add_numbers(5,10))

# 5)
numbers = [12, 5, 8, 21, 30, 7]
filter_list = list(filter(lambda x: x % 2 == 0,numbers ))
print(filter_list)


# 6)
import math
num = int(input('enter num: '))
try:
    if num < 0:
        print('უარყოფითი რიცხვიდან ფესვი არ ამოდის!')
    else:
        print(math.sqrt(num))
except ValueError:
    print('!!!!ENTER NUMBER!!!!')