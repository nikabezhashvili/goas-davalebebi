# 1
def filter_string(st):
    a = ''
    for i in st:
        if i in '1234567890':
            a+=i
    return int(a)

# 2
def DNA_strand(dna):
    a = ''
    for i in dna:
        if i == "A":
            a += 'T'
        elif i == "T":
            a += 'A'
        elif i == "C":
            a += 'G'
        elif i == "G":
            a += 'C'
    return a

# 3
def is_isogram(string):
    s = string.lower()
    for i in s:
        if s.count(i) > 1: 
            return False
    return True

# 4
def unused_digits(*numbers):
    result = ""

    for i in "0123456789":
        found = False

        for num in numbers:
            if i in str(num):
                found = True
                break

        if not found:
            result += i

    return result

# 5
def flatten_and_sort(array):
    full_list = []
    for i in array:
        for j in i:
            full_list.append(j)
    full_list.sort()
    return full_list