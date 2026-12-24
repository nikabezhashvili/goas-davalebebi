# 1)
def flatten_and_sort(array):
    full_list = []
    for i in array:
        for j in i:
            full_list.append(j)
    full_list.sort()
    return full_list

# 2)
def is_isogram(string):
    s = string.lower()
    for i in s:
        if s.count(i) > 1: 
            return False
    return True

# 3)
def find_multiples(integer, limit):
    a = []
    for i in range(integer,limit+1,integer):
        a.append(i)
    return a

# 4)
def move_zeros(lst):
    a = []
    b = []
    for i in lst:
        if i == 0:
            b.append(i)
        else:
            a.append(i)
    return a + b

# 5)
def merge_arrays(first, second): 
    c = []
    for i in first:
        if i not in c:
            c.append(i)
    for j in second:
        if j not in c:
            c.append(j)
    c.sort()
    return c
