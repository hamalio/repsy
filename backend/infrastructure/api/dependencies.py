import logging
from typing import Annotated

from aiogram.utils.web_app import WebAppUser
from fastapi import Depends, Header, HTTPException

from infrastructure.api.utils import config, session_pool, validate_telegram_auth_data
from infrastructure.database.repo.requests import RequestsRepo


async def get_repo() -> RequestsRepo:
    async with session_pool() as session:
        yield RequestsRepo(session)


async def get_current_user_id(
    authorization: str | None = Header(default=None),
) -> int:
    return validate_telegram_auth_data(authorization).id


async def get_current_telegram_user(
    authorization: str | None = Header(default=None),
) -> WebAppUser:
    return validate_telegram_auth_data(authorization)


async def get_admin_user_id(
    authorization: str | None = Header(default=None),
) -> int:
    user_id = validate_telegram_auth_data(authorization).id

    if user_id not in config.tg_bot.admin_ids:
        logging.error("User is not an admin")
        raise HTTPException(
            status_code=403,
            detail="admin access required",
        )

    return user_id


RepoDep = Annotated[RequestsRepo, Depends(get_repo)]
CurrentUserIdDep = Annotated[int, Depends(get_current_user_id)]
CurrentTelegramUserDep = Annotated[WebAppUser, Depends(get_current_telegram_user)]
AdminUserIdDep = Annotated[int, Depends(get_admin_user_id)]
