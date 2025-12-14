# print("Check the number even or not")


# num = input("Enter a number:" )

# num = int(num)


# def check_even_or_odd(num):
#     if num % 2 == 0:
#         print(f"{num} is even")
#     else:
#         print(f"{num} is odd")

# check_even_or_odd(num)



marks = int(input('Enter your marks: '))


if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = 'B'
elif marks >=  50:
    grade = 'C'
else:
    grade = 'F'

print(f"your grade is {grade}")  
