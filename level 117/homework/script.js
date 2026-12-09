/* py
1)

def delete_nth(order,max_e):
    res = []
    for i in order:
        if res.count(i) < max_e:
            res.append(i)
    return res


3)
def sum_digits(n : int) -> int:
    n = str(n)
    a = 0
    for i in n:
        if i in '1234567890':
            a+= int(i)
    return a



4)
def is_monotone(heights):
    for i in range(len(heights) - 1):
        if heights[i] > heights[i + 1]:
            return False
    return True



5)
def how_many_dalmatians(n):
    dogs = ["Hardly any", "More than a handful!", "Woah that's a lot of dogs!", "101 DALMATIONS!!!"];
    if n <= 10:
        return dogs[0]       
    elif n <= 50:
        return dogs[1]
    elif n == 101:
        return dogs[3]
    else:
        return dogs[2]
*/

// 2)
function sortEmotions(arr, order) {
    const obj = {
        "T_T":0,
        ":(":1,
        ":|":2,
        ":)":3,
        ":D":4,
    }
    if (order) {
        return arr.sort((a, b) => obj[b] - obj[a]);
    } else {
        return arr.sort((a, b) => obj[a] - obj[b]);
    }
}