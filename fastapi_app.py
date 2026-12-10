from fastapi import FastAPI,HTTPException
#数据库连接及操作
from python_mysql_demo.db import get_db
from python_mysql_demo.student_dao import get_student_by_id,student_exists,insert_student,update_student_data,delete_student_data,get_all_students
#数据校验
from pydantic import BaseModel,Field
from fastapi.middleware.cors import CORSMiddleware
#学生类
class Student(BaseModel):
    student_id:str
    name:str = Field(min_length=1,max_length=50,description="学生姓名长度1-50")
    age:int = Field(gt=0,le=110,description="学生年龄必须大于0小于等于110")
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
#学生修改类
class StudentUpdate(BaseModel):
    name:str =Field(min_length=1,max_length=50,description="学生姓名长度1-50")
    age:int = Field(gt=0,le=110,description="学生年龄必须大于0小于等于110")


#查询所有学生接口
@app.get("/students/all")
def get_all_students_api():
    with get_db() as (cursor,conn):
        students = get_all_students(cursor)
    return [{
        "student_id":student[0],
        "name":student[1],
        "age":student[2]
    }
    for student in students
]  

#查询学生接口
@app.get("/students/{student_id}")
def get_student(student_id: str):
    with get_db() as (cursor,conn):
        student = get_student_by_id(cursor,student_id)
        if student is None:
            raise HTTPException(status_code=404, 
                                detail="没有找到该学生")

    return {"student_id":student[0],
            "name":student[1],
            "age":student[2],
            "message":"查询学生成功"}

@app.get("/students")
def filter_students(age:int):
    return {"age":age,
            "message":f"查询年龄为{age}的学生"}
#添加学生接口
@app.post("/students",status_code=201)
def add_student(student:Student):
    with get_db() as (cursor,conn):
        if student_exists(cursor,student.student_id):
            raise HTTPException(status_code=409, 
                                detail="该学生已存在")
        insert_student(cursor,student.student_id,student.name,student.age)
        conn.commit()
    return {"message":"添加学生成功"}

#修改学生信息接口
@app.put("/students/{student_id}")
def update_student(student_id:str,stu_update:StudentUpdate):
    with get_db() as (cursor,conn):
        if not student_exists(cursor,student_id):
            raise HTTPException(status_code=404, 
                                detail="没有找到该学生")
        update_student_data(cursor,student_id,stu_update.name,stu_update.age)
        conn.commit()
    return {"message":"修改学生信息成功"}

#删除学生接口
@app.delete("/students/{student_id}")
def delete_student(student_id:str):
    with get_db() as (cursor,conn):
        if not student_exists(cursor,student_id):
            raise HTTPException(status_code=404, 
                                detail="没有找到该学生")
        delete_student_data(cursor,student_id)
        conn.commit()
    return {"message":"删除学生成功"}

