
import pymysql
from contextlib import contextmanager
import os
from dotenv import load_dotenv
#加载.env文件
load_dotenv()

DB_HOST = os.getenv("DB_HOST")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_NAME = os.getenv("DB_NAME")

def get_connection():
    """获取数据库连接"""

    conn = pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
        charset="utf8mb4"
    )

    return conn

@contextmanager
def get_db():
    conn = get_connection()
    cursor = None
    try:
        cursor = conn.cursor()

        yield cursor,conn

    finally:
        if cursor is not None:
            cursor.close()
        conn.close()