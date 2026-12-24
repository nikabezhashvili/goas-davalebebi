# 1
def change(st):
    a = "abcdefghijklmnopqrstuvwxyz"
    res = ""

    for i in a:
        if i in st.lower():
            res += "1"
        else:
            res += "0"

    return res



# 2
def check_exam(arr1, arr2):
    score = 0
    for i in range(len(arr1)):
        if arr1[i] == arr2[i]:
            score += 4
        elif arr2[i] == '':
            score += 0
        else:
            score -= 1
    return max(score, 0)

# 3
def spin_words(s):
    a = s.split(' ')
    b = []
    for i in a:
        if len(i) >= 5:
            b.append(i[::-1])
        else:
            b.append(i)
    return " ".join(b)

# 4
def correct(s):
    a = ''
    sim = {'0':'O','1':'I','5':'S'}
    for i in s:
        if i in sim.keys():
            a += sim[i]
        else:
            a += i
    return a

# 5

def vaporcode(s):
    return s.upper().replace(' ','').replace('','  ').strip()
