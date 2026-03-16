from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session, select
from typing import List, Optional
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from token_utils import get_current_user, TokenData
from db import get_session
from models import Task, TaskCreate, TaskRead, TaskUpdate, TaskComplete, PriorityEnum

router = APIRouter()

@router.get("/tasks", response_model=List[TaskRead])
def get_tasks(
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session),
    status_filter: Optional[str] = Query(None, description="Filter by status: all|pending|completed"),
    sort: Optional[str] = Query(None, description="Sort by: created|title")
):
    query = select(Task).where(Task.user_id == current_user.user_id)

    # Apply status filter
    if status_filter:
        if status_filter == "pending":
            query = query.where(Task.completed == False)
        elif status_filter == "completed":
            query = query.where(Task.completed == True)

    # Apply sorting
    if sort == "title":
        query = query.order_by(Task.title)
    else:  # default or "created"
        query = query.order_by(Task.created_at.desc())

    tasks = session.exec(query).all()
    return tasks

@router.post("/tasks", response_model=TaskRead)
def create_task(
    task: TaskCreate,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    db_task = Task(
        **task.dict(),
        user_id=current_user.user_id
    )
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@router.get("/tasks/{task_id}", response_model=TaskRead)
def get_task(
    task_id: int,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    query = select(Task).where(Task.id == task_id, Task.user_id == current_user.user_id)
    task = session.exec(query).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@router.put("/tasks/{task_id}", response_model=TaskRead)
def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    query = select(Task).where(Task.id == task_id, Task.user_id == current_user.user_id)
    db_task = session.exec(query).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Update only fields that are provided
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_task, field, value)

    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@router.patch("/tasks/{task_id}/complete", response_model=TaskRead)
def complete_task(
    task_id: int,
    task_complete: TaskComplete,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    query = select(Task).where(Task.id == task_id, Task.user_id == current_user.user_id)
    db_task = session.exec(query).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    db_task.completed = task_complete.completed
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@router.delete("/tasks/{task_id}")
def delete_task(
    task_id: int,
    current_user: TokenData = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    query = select(Task).where(Task.id == task_id, Task.user_id == current_user.user_id)
    db_task = session.exec(query).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    session.delete(db_task)
    session.commit()
    return {"message": "Task deleted successfully"}