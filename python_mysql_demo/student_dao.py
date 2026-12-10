def student_exists(cursor,student_id):
    sql = """
    SELECT * FROM students
    WHERE student_id = %s
    """
    cursor.execute(sql, (student_id,))
    student = cursor.fetchone()

    if student:
        return True
    else:
        return False

def insert_student(cursor,student_id,name,age):
    sql = """
    INSERT INTO students (student_id, name, age)
    VALUES (%s, %s, %s)
    """
    cursor.execute(sql, (student_id, name, age))

def update_student_data(cursor,student_id,name,age):
    sql = """
    UPDATE students
    SET name = %s, age = %s
    WHERE student_id = %s
    """
    cursor.execute(sql, (name, age, student_id))
    return cursor.rowcount

def delete_student_data(cursor,student_id):
    sql = """
    DELETE FROM students
    WHERE student_id = %s
    """

    cursor.execute(sql, (student_id,))
    return cursor.rowcount

def get_student_by_id(cursor,student_id):
    sql = """
    SELECT * FROM students
    WHERE student_id = %s
    """

    cursor.execute(sql, (student_id,))    
    return cursor.fetchone()

def get_all_students(cursor):
    sql = "SELECT * FROM students"

    cursor.execute(sql)
    return cursor.fetchall()    