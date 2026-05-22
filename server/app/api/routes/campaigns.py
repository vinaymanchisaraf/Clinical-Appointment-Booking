from fastapi import APIRouter

router = APIRouter(prefix='/campaigns', tags=['Campaigns'])

@router.get('')
def campaigns():
    return {
        'campaigns': []
    }