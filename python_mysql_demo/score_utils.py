
def get_score_level(score):

    # 检查成绩范围
    if score < 0 or score > 100:
        raise ValueError("成绩必须在0-100之间")

    if score >= 90:
        return "优秀"
    elif score >= 80:
        return "良好"
    elif score >= 60:
        return "及格"
    else:
        return "不及格"


print(get_score_level(95))
print(get_score_level(85))
print(get_score_level(70))
print(get_score_level(55))

# 捕获异常
try:
    print(get_score_level(120))
except ValueError as e:
    print(e)
