from fastapi import APIRouter
from sqlalchemy import text
from app.config import db_connection

router_insert_user = APIRouter()

@router_insert_user.post("/insert_user")
async def insert_user(name: str, posts: int, location: str):
    try:
        sql_query = text('''
            INSERT INTO users (name, posts, location)
                VALUES (:name, :posts, :location)
        ''')

        with db_connection.connect() as connection:
            result = connection.execute(sql_query, {"name": name, "posts": posts, "location": location})
            connection.commit()
            print(result)
            return {"status": "ok"}

    except Exception as e:
        return {'Error': str(e)}