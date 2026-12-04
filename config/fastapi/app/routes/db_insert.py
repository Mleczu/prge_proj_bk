from fastapi import APIRouter
from pydantic import BaseModel
from sqlalchemy import text
from app.config import db_connection

router_insert_user = APIRouter()

class UserData(BaseModel):
    name: str
    posts: int
    location: str

@router_insert_user.post("/insert_user")
async def insert_user(user: UserData):
    try:
        params = {"name": user.name, "posts": user.posts, "location": user.location}

        sql_query = text('''
            INSERT INTO users (name, posts, location)
                VALUES (:name, :posts, :location)
        ''')

        with db_connection.connect() as connection:
            result = connection.execute(sql_query, params)
            connection.commit()
            print(result)
            return {"status": "ok"}

    except Exception as e:
        return {'Error': str(e)}