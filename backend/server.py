from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File, Form, Query, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import jwt
from passlib.context import CryptContext
import io
import csv
from PIL import Image
import shutil
from enum import Enum

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
SECRET_KEY = os.environ.get('SECRET_KEY', 'saau-secret-key-change-in-production')
ALGORITHM = "HS256"

# Create uploads directory
UPLOADS_DIR = ROOT_DIR / "uploads"
UPLOADS_DIR.mkdir(exist_ok=True)

# Enums
class UserRole(str, Enum):
    ADMIN = "admin"
    USER = "usuario"
    VET = "veterinario"
    ADOPTER = "adotante"

class AnimalSpecies(str, Enum):
    DOG = "cao"
    CAT = "gato"

class AnimalSize(str, Enum):
    SMALL = "pequeno"
    MEDIUM = "medio"
    LARGE = "grande"

class AnimalAge(str, Enum):
    PUPPY = "filhote"
    ADULT = "adulto"
    SENIOR = "idoso"

class AnimalStatus(str, Enum):
    AVAILABLE = "disponivel"
    IN_PROCESS = "em_processo"
    ADOPTED = "adotado"

class RaffleStatus(str, Enum):
    ACTIVE = "ativa"
    PAUSED = "pausada"
    FINISHED = "encerrada"

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    role: UserRole
    active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: UserRole = UserRole.ADOPTER

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Animal(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    species: AnimalSpecies
    age: AnimalAge
    size: AnimalSize
    sex: str  # macho/femea
    status: AnimalStatus = AnimalStatus.AVAILABLE
    castrated: bool = False
    vaccinated: bool = False
    dewormed: bool = False
    special_needs: bool = False
    description: str
    health_notes: Optional[str] = None
    photos: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AnimalCreate(BaseModel):
    name: str
    species: AnimalSpecies
    age: AnimalAge
    size: AnimalSize
    sex: str
    castrated: bool = False
    vaccinated: bool = False
    dewormed: bool = False
    special_needs: bool = False
    description: str
    health_notes: Optional[str] = None

class AnimalUpdate(BaseModel):
    name: Optional[str] = None
    species: Optional[AnimalSpecies] = None
    age: Optional[AnimalAge] = None
    size: Optional[AnimalSize] = None
    sex: Optional[str] = None
    status: Optional[AnimalStatus] = None
    castrated: Optional[bool] = None
    vaccinated: Optional[bool] = None
    dewormed: Optional[bool] = None
    special_needs: Optional[bool] = None
    description: Optional[str] = None
    health_notes: Optional[str] = None

class Vaccine(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    animal_id: str
    vaccine_type: str
    application_date: datetime
    next_dose_date: Optional[datetime] = None
    notes: Optional[str] = None
    created_by: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class VaccineCreate(BaseModel):
    animal_id: str
    vaccine_type: str
    application_date: datetime
    next_dose_date: Optional[datetime] = None
    notes: Optional[str] = None

class Raffle(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    prize_image: Optional[str] = None
    ticket_price: float
    total_tickets: Optional[int] = None
    draw_date: datetime
    status: RaffleStatus = RaffleStatus.ACTIVE
    external_link: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class RaffleCreate(BaseModel):
    title: str
    description: str
    ticket_price: float
    total_tickets: Optional[int] = None
    draw_date: datetime
    external_link: Optional[str] = None

class Event(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    event_date: datetime
    location: str
    external_link: Optional[str] = None
    active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EventCreate(BaseModel):
    title: str
    description: str
    event_date: datetime
    location: str
    external_link: Optional[str] = None

class AdoptionStory(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    pet_name: str
    adopter_name: str
    story: str
    photos: List[str] = []
    approved: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AdoptionStoryCreate(BaseModel):
    pet_name: str
    adopter_name: str
    story: str

class Donation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    date: datetime
    amount: float
    donation_type: str  # vakinha, pix, evento, rifa, doador_direto
    donor_name: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class DonationCreate(BaseModel):
    date: datetime
    amount: float
    donation_type: str
    donor_name: Optional[str] = None
    notes: Optional[str] = None

class AdoptionRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    animal_id: str
    full_name: str
    email: EmailStr
    phone: str
    city_state: str
    housing_type: str
    had_pets: str
    message: Optional[str] = None
    status: str = "pendente"  # pendente, em_analise, aprovado, rejeitado
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AdoptionRequestCreate(BaseModel):
    animal_id: str
    full_name: str
    email: EmailStr
    phone: str
    city_state: str
    housing_type: str
    had_pets: str
    message: Optional[str] = None

# Helper functions
def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: timedelta = timedelta(days=7)):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + expires_delta
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Token inválido")
        
        user = await db.users.find_one({"id": user_id}, {"_id": 0})
        if user is None:
            raise HTTPException(status_code=401, detail="Usuário não encontrado")
        
        return User(**user)
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expirado")
    except Exception:
        raise HTTPException(status_code=401, detail="Não autorizado")

async def require_role(allowed_roles: List[UserRole]):
    async def role_checker(current_user: User = Depends(get_current_user)):
        if current_user.role not in allowed_roles:
            raise HTTPException(status_code=403, detail="Acesso negado")
        return current_user
    return role_checker

# Create the main app
app = FastAPI(title="SAAU API")
api_router = APIRouter(prefix="/api")

# Public routes
@api_router.get("/")
async def root():
    return {"message": "SAAU API - Sociedade de Amparo aos Animais de Umuarama"}

# Auth routes - Public (Adopter)
@api_router.post("/auth/register")
async def register_adopter(user_data: UserCreate):
    # Check if email exists
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email já cadastrado")
    
    user_dict = user_data.model_dump()
    user_dict["password"] = hash_password(user_dict["password"])
    user_dict["role"] = UserRole.ADOPTER
    user_obj = User(**user_dict)
    
    doc = user_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.users.insert_one(doc)
    
    token = create_access_token({"sub": user_obj.id, "role": user_obj.role})
    return {"token": token, "user": user_obj}

@api_router.post("/auth/login")
async def login_adopter(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Email ou senha inválidos")
    
    if user["role"] != UserRole.ADOPTER:
        raise HTTPException(status_code=403, detail="Use o painel administrativo para fazer login")
    
    user_obj = User(**user)
    token = create_access_token({"sub": user_obj.id, "role": user_obj.role})
    return {"token": token, "user": user_obj}

# Auth routes - Admin Panel
@api_router.post("/admin/auth/login")
async def login_admin(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Email ou senha inválidos")
    
    if user["role"] == UserRole.ADOPTER:
        raise HTTPException(status_code=403, detail="Acesso ao painel não autorizado")
    
    user_obj = User(**user)
    token = create_access_token({"sub": user_obj.id, "role": user_obj.role})
    return {"token": token, "user": user_obj}

# Animals - Public
@api_router.get("/animals", response_model=List[Animal])
async def get_animals(
    species: Optional[AnimalSpecies] = None,
    age: Optional[AnimalAge] = None,
    size: Optional[AnimalSize] = None,
    sex: Optional[str] = None,
    special_needs: Optional[bool] = None,
    limit: int = Query(default=50, le=100)
):
    query = {"status": AnimalStatus.AVAILABLE}
    
    if species:
        query["species"] = species
    if age:
        query["age"] = age
    if size:
        query["size"] = size
    if sex:
        query["sex"] = sex
    if special_needs is not None:
        query["special_needs"] = special_needs
    
    animals = await db.animals.find(query, {"_id": 0}).to_list(limit)
    
    for animal in animals:
        if isinstance(animal.get('created_at'), str):
            animal['created_at'] = datetime.fromisoformat(animal['created_at'])
        if isinstance(animal.get('updated_at'), str):
            animal['updated_at'] = datetime.fromisoformat(animal['updated_at'])
    
    return animals

@api_router.get("/animals/{animal_id}", response_model=Animal)
async def get_animal(animal_id: str):
    animal = await db.animals.find_one({"id": animal_id}, {"_id": 0})
    if not animal:
        raise HTTPException(status_code=404, detail="Animal não encontrado")
    
    if isinstance(animal.get('created_at'), str):
        animal['created_at'] = datetime.fromisoformat(animal['created_at'])
    if isinstance(animal.get('updated_at'), str):
        animal['updated_at'] = datetime.fromisoformat(animal['updated_at'])
    
    return Animal(**animal)

# Adoption requests
@api_router.post("/adoption-requests")
async def create_adoption_request(request: AdoptionRequestCreate):
    # Verify animal exists
    animal = await db.animals.find_one({"id": request.animal_id})
    if not animal:
        raise HTTPException(status_code=404, detail="Animal não encontrado")
    
    request_obj = AdoptionRequest(**request.model_dump())
    doc = request_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.adoption_requests.insert_one(doc)
    return {"message": "Pedido de adoção enviado com sucesso! Entraremos em contato em breve.", "request": request_obj}

# Raffles - Public
@api_router.get("/raffles", response_model=List[Raffle])
async def get_raffles(status: Optional[RaffleStatus] = None):
    query = {}
    if status:
        query["status"] = status
    
    raffles = await db.raffles.find(query, {"_id": 0}).to_list(100)
    
    for raffle in raffles:
        if isinstance(raffle.get('created_at'), str):
            raffle['created_at'] = datetime.fromisoformat(raffle['created_at'])
        if isinstance(raffle.get('draw_date'), str):
            raffle['draw_date'] = datetime.fromisoformat(raffle['draw_date'])
    
    return raffles

@api_router.get("/raffles/{raffle_id}", response_model=Raffle)
async def get_raffle(raffle_id: str):
    raffle = await db.raffles.find_one({"id": raffle_id}, {"_id": 0})
    if not raffle:
        raise HTTPException(status_code=404, detail="Rifa não encontrada")
    
    if isinstance(raffle.get('created_at'), str):
        raffle['created_at'] = datetime.fromisoformat(raffle['created_at'])
    if isinstance(raffle.get('draw_date'), str):
        raffle['draw_date'] = datetime.fromisoformat(raffle['draw_date'])
    
    return Raffle(**raffle)

# Events - Public
@api_router.get("/events", response_model=List[Event])
async def get_events(active_only: bool = True):
    query = {}
    if active_only:
        query["active"] = True
    
    events = await db.events.find(query, {"_id": 0}).to_list(100)
    
    for event in events:
        if isinstance(event.get('created_at'), str):
            event['created_at'] = datetime.fromisoformat(event['created_at'])
        if isinstance(event.get('event_date'), str):
            event['event_date'] = datetime.fromisoformat(event['event_date'])
    
    return events

@api_router.get("/events/{event_id}", response_model=Event)
async def get_event(event_id: str):
    event = await db.events.find_one({"id": event_id}, {"_id": 0})
    if not event:
        raise HTTPException(status_code=404, detail="Evento não encontrado")
    
    if isinstance(event.get('created_at'), str):
        event['created_at'] = datetime.fromisoformat(event['created_at'])
    if isinstance(event.get('event_date'), str):
        event['event_date'] = datetime.fromisoformat(event['event_date'])
    
    return Event(**event)

# Adoption stories - Public
@api_router.get("/stories", response_model=List[AdoptionStory])
async def get_stories():
    stories = await db.adoption_stories.find({"approved": True}, {"_id": 0}).to_list(100)
    
    for story in stories:
        if isinstance(story.get('created_at'), str):
            story['created_at'] = datetime.fromisoformat(story['created_at'])
    
    return stories

@api_router.post("/stories")
async def submit_story(story: AdoptionStoryCreate):
    story_obj = AdoptionStory(**story.model_dump())
    doc = story_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.adoption_stories.insert_one(doc)
    return {"message": "História enviada com sucesso! Será analisada pela equipe.", "story": story_obj}

# ADMIN ROUTES

# Admin - Users management
@api_router.get("/admin/users", response_model=List[User])
async def get_users(current_user: User = Depends(require_role([UserRole.ADMIN]))):
    users = await db.users.find({}, {"_id": 0, "password": 0}).to_list(1000)
    
    for user in users:
        if isinstance(user.get('created_at'), str):
            user['created_at'] = datetime.fromisoformat(user['created_at'])
    
    return users

@api_router.post("/admin/users")
async def create_user(user_data: UserCreate, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email já cadastrado")
    
    user_dict = user_data.model_dump()
    user_dict["password"] = hash_password(user_dict["password"])
    user_obj = User(**user_dict)
    
    doc = user_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['password'] = user_dict["password"]
    
    await db.users.insert_one(doc)
    return user_obj

@api_router.delete("/admin/users/{user_id}")
async def delete_user(user_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.users.delete_one({"id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Usuário não encontrado")
    return {"message": "Usuário removido com sucesso"}

# Admin - Animals management
@api_router.get("/admin/animals", response_model=List[Animal])
async def admin_get_animals(current_user: User = Depends(get_current_user)):
    animals = await db.animals.find({}, {"_id": 0}).to_list(1000)
    
    for animal in animals:
        if isinstance(animal.get('created_at'), str):
            animal['created_at'] = datetime.fromisoformat(animal['created_at'])
        if isinstance(animal.get('updated_at'), str):
            animal['updated_at'] = datetime.fromisoformat(animal['updated_at'])
    
    return animals

@api_router.post("/admin/animals")
async def create_animal(animal: AnimalCreate, current_user: User = Depends(require_role([UserRole.ADMIN, UserRole.USER]))):
    animal_obj = Animal(**animal.model_dump())
    doc = animal_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    
    await db.animals.insert_one(doc)
    return animal_obj

@api_router.put("/admin/animals/{animal_id}")
async def update_animal(animal_id: str, animal_update: AnimalUpdate, current_user: User = Depends(require_role([UserRole.ADMIN, UserRole.USER]))):
    update_data = {k: v for k, v in animal_update.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="Nenhum campo para atualizar")
    
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    result = await db.animals.update_one({"id": animal_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Animal não encontrado")
    
    animal = await db.animals.find_one({"id": animal_id}, {"_id": 0})
    if isinstance(animal.get('created_at'), str):
        animal['created_at'] = datetime.fromisoformat(animal['created_at'])
    if isinstance(animal.get('updated_at'), str):
        animal['updated_at'] = datetime.fromisoformat(animal['updated_at'])
    
    return Animal(**animal)

@api_router.post("/admin/animals/{animal_id}/photos")
async def upload_animal_photo(animal_id: str, file: UploadFile = File(...), current_user: User = Depends(require_role([UserRole.ADMIN, UserRole.USER]))):
    # Verify animal exists
    animal = await db.animals.find_one({"id": animal_id})
    if not animal:
        raise HTTPException(status_code=404, detail="Animal não encontrado")
    
    # Save file
    file_ext = file.filename.split('.')[-1]
    filename = f"{uuid.uuid4()}.{file_ext}"
    file_path = UPLOADS_DIR / filename
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Resize image
    try:
        img = Image.open(file_path)
        img.thumbnail((800, 800))
        img.save(file_path)
    except Exception:
        pass
    
    # Update animal photos
    photo_url = f"/uploads/{filename}"
    await db.animals.update_one(
        {"id": animal_id},
        {"$push": {"photos": photo_url}}
    )
    
    return {"photo_url": photo_url}

@api_router.delete("/admin/animals/{animal_id}")
async def delete_animal(animal_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.animals.delete_one({"id": animal_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Animal não encontrado")
    return {"message": "Animal removido com sucesso"}

# Admin - Vaccines
@api_router.get("/admin/vaccines", response_model=List[Vaccine])
async def get_vaccines(animal_id: Optional[str] = None, current_user: User = Depends(get_current_user)):
    query = {}
    if animal_id:
        query["animal_id"] = animal_id
    
    vaccines = await db.vaccines.find(query, {"_id": 0}).to_list(1000)
    
    for vaccine in vaccines:
        if isinstance(vaccine.get('created_at'), str):
            vaccine['created_at'] = datetime.fromisoformat(vaccine['created_at'])
        if isinstance(vaccine.get('application_date'), str):
            vaccine['application_date'] = datetime.fromisoformat(vaccine['application_date'])
        if vaccine.get('next_dose_date') and isinstance(vaccine['next_dose_date'], str):
            vaccine['next_dose_date'] = datetime.fromisoformat(vaccine['next_dose_date'])
    
    return vaccines

@api_router.post("/admin/vaccines")
async def create_vaccine(vaccine: VaccineCreate, current_user: User = Depends(require_role([UserRole.ADMIN, UserRole.VET]))):
    vaccine_obj = Vaccine(**vaccine.model_dump(), created_by=current_user.id)
    doc = vaccine_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['application_date'] = doc['application_date'].isoformat()
    if doc.get('next_dose_date'):
        doc['next_dose_date'] = doc['next_dose_date'].isoformat()
    
    await db.vaccines.insert_one(doc)
    
    # Update animal vaccinated status
    await db.animals.update_one({"id": vaccine.animal_id}, {"$set": {"vaccinated": True}})
    
    return vaccine_obj

@api_router.delete("/admin/vaccines/{vaccine_id}")
async def delete_vaccine(vaccine_id: str, current_user: User = Depends(require_role([UserRole.ADMIN, UserRole.VET]))):
    result = await db.vaccines.delete_one({"id": vaccine_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Vacina não encontrada")
    return {"message": "Vacina removida com sucesso"}

# Admin - Raffles
@api_router.get("/admin/raffles", response_model=List[Raffle])
async def admin_get_raffles(current_user: User = Depends(get_current_user)):
    raffles = await db.raffles.find({}, {"_id": 0}).to_list(1000)
    
    for raffle in raffles:
        if isinstance(raffle.get('created_at'), str):
            raffle['created_at'] = datetime.fromisoformat(raffle['created_at'])
        if isinstance(raffle.get('draw_date'), str):
            raffle['draw_date'] = datetime.fromisoformat(raffle['draw_date'])
    
    return raffles

@api_router.post("/admin/raffles")
async def create_raffle(raffle: RaffleCreate, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    raffle_obj = Raffle(**raffle.model_dump())
    doc = raffle_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['draw_date'] = doc['draw_date'].isoformat()
    
    await db.raffles.insert_one(doc)
    return raffle_obj

@api_router.put("/admin/raffles/{raffle_id}")
async def update_raffle(raffle_id: str, raffle_update: dict, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    if not raffle_update:
        raise HTTPException(status_code=400, detail="Nenhum campo para atualizar")
    
    result = await db.raffles.update_one({"id": raffle_id}, {"$set": raffle_update})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Rifa não encontrada")
    
    raffle = await db.raffles.find_one({"id": raffle_id}, {"_id": 0})
    if isinstance(raffle.get('created_at'), str):
        raffle['created_at'] = datetime.fromisoformat(raffle['created_at'])
    if isinstance(raffle.get('draw_date'), str):
        raffle['draw_date'] = datetime.fromisoformat(raffle['draw_date'])
    
    return Raffle(**raffle)

@api_router.delete("/admin/raffles/{raffle_id}")
async def delete_raffle(raffle_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.raffles.delete_one({"id": raffle_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Rifa não encontrada")
    return {"message": "Rifa removida com sucesso"}

# Admin - Events
@api_router.get("/admin/events", response_model=List[Event])
async def admin_get_events(current_user: User = Depends(get_current_user)):
    events = await db.events.find({}, {"_id": 0}).to_list(1000)
    
    for event in events:
        if isinstance(event.get('created_at'), str):
            event['created_at'] = datetime.fromisoformat(event['created_at'])
        if isinstance(event.get('event_date'), str):
            event['event_date'] = datetime.fromisoformat(event['event_date'])
    
    return events

@api_router.post("/admin/events")
async def create_event(event: EventCreate, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    event_obj = Event(**event.model_dump())
    doc = event_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['event_date'] = doc['event_date'].isoformat()
    
    await db.events.insert_one(doc)
    return event_obj

@api_router.put("/admin/events/{event_id}")
async def update_event(event_id: str, event_update: dict, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    if not event_update:
        raise HTTPException(status_code=400, detail="Nenhum campo para atualizar")
    
    result = await db.events.update_one({"id": event_id}, {"$set": event_update})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Evento não encontrado")
    
    event = await db.events.find_one({"id": event_id}, {"_id": 0})
    if isinstance(event.get('created_at'), str):
        event['created_at'] = datetime.fromisoformat(event['created_at'])
    if isinstance(event.get('event_date'), str):
        event['event_date'] = datetime.fromisoformat(event['event_date'])
    
    return Event(**event)

@api_router.delete("/admin/events/{event_id}")
async def delete_event(event_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.events.delete_one({"id": event_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Evento não encontrado")
    return {"message": "Evento removido com sucesso"}

# Admin - Adoption Stories
@api_router.get("/admin/stories", response_model=List[AdoptionStory])
async def admin_get_stories(current_user: User = Depends(require_role([UserRole.ADMIN]))):
    stories = await db.adoption_stories.find({}, {"_id": 0}).to_list(1000)
    
    for story in stories:
        if isinstance(story.get('created_at'), str):
            story['created_at'] = datetime.fromisoformat(story['created_at'])
    
    return stories

@api_router.put("/admin/stories/{story_id}/approve")
async def approve_story(story_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.adoption_stories.update_one({"id": story_id}, {"$set": {"approved": True}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="História não encontrada")
    return {"message": "História aprovada com sucesso"}

@api_router.delete("/admin/stories/{story_id}")
async def delete_story(story_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.adoption_stories.delete_one({"id": story_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="História não encontrada")
    return {"message": "História removida com sucesso"}

# Admin - Donations
@api_router.get("/admin/donations", response_model=List[Donation])
async def get_donations(current_user: User = Depends(require_role([UserRole.ADMIN]))):
    donations = await db.donations.find({}, {"_id": 0}).to_list(1000)
    
    for donation in donations:
        if isinstance(donation.get('created_at'), str):
            donation['created_at'] = datetime.fromisoformat(donation['created_at'])
        if isinstance(donation.get('date'), str):
            donation['date'] = datetime.fromisoformat(donation['date'])
    
    return donations

@api_router.post("/admin/donations")
async def create_donation(donation: DonationCreate, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    donation_obj = Donation(**donation.model_dump())
    doc = donation_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['date'] = doc['date'].isoformat()
    
    await db.donations.insert_one(doc)
    return donation_obj

@api_router.delete("/admin/donations/{donation_id}")
async def delete_donation(donation_id: str, current_user: User = Depends(require_role([UserRole.ADMIN]))):
    result = await db.donations.delete_one({"id": donation_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Doação não encontrada")
    return {"message": "Doação removida com sucesso"}

# Admin - Adoption Requests
@api_router.get("/admin/adoption-requests", response_model=List[AdoptionRequest])
async def admin_get_adoption_requests(current_user: User = Depends(get_current_user)):
    requests = await db.adoption_requests.find({}, {"_id": 0}).to_list(1000)
    
    for req in requests:
        if isinstance(req.get('created_at'), str):
            req['created_at'] = datetime.fromisoformat(req['created_at'])
    
    return requests

# Admin - Reports
@api_router.get("/admin/reports/animals")
async def report_animals(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    current_user: User = Depends(require_role([UserRole.ADMIN]))
):
    query = {}
    if start_date and end_date:
        query["created_at"] = {
            "$gte": start_date,
            "$lte": end_date
        }
    
    animals = await db.animals.find(query, {"_id": 0}).to_list(10000)
    
    # Create CSV
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=['id', 'name', 'species', 'age', 'size', 'sex', 'status', 'created_at'])
    writer.writeheader()
    
    for animal in animals:
        writer.writerow({
            'id': animal['id'],
            'name': animal['name'],
            'species': animal['species'],
            'age': animal['age'],
            'size': animal['size'],
            'sex': animal['sex'],
            'status': animal['status'],
            'created_at': animal['created_at']
        })
    
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=relatorio_animais.csv"}
    )

@api_router.get("/admin/reports/donations")
async def report_donations(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    current_user: User = Depends(require_role([UserRole.ADMIN]))
):
    query = {}
    if start_date and end_date:
        query["date"] = {
            "$gte": start_date,
            "$lte": end_date
        }
    
    donations = await db.donations.find(query, {"_id": 0}).to_list(10000)
    
    # Create CSV
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=['id', 'date', 'amount', 'donation_type', 'donor_name', 'notes'])
    writer.writeheader()
    
    for donation in donations:
        writer.writerow({
            'id': donation['id'],
            'date': donation['date'],
            'amount': donation['amount'],
            'donation_type': donation['donation_type'],
            'donor_name': donation.get('donor_name', ''),
            'notes': donation.get('notes', '')
        })
    
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=relatorio_doacoes.csv"}
    )

@api_router.get("/admin/reports/vaccines")
async def report_vaccines(
    animal_id: Optional[str] = None,
    current_user: User = Depends(require_role([UserRole.ADMIN]))
):
    query = {}
    if animal_id:
        query["animal_id"] = animal_id
    
    vaccines = await db.vaccines.find(query, {"_id": 0}).to_list(10000)
    
    # Create CSV
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=['id', 'animal_id', 'vaccine_type', 'application_date', 'next_dose_date', 'notes'])
    writer.writeheader()
    
    for vaccine in vaccines:
        writer.writerow({
            'id': vaccine['id'],
            'animal_id': vaccine['animal_id'],
            'vaccine_type': vaccine['vaccine_type'],
            'application_date': vaccine['application_date'],
            'next_dose_date': vaccine.get('next_dose_date', ''),
            'notes': vaccine.get('notes', '')
        })
    
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=relatorio_vacinas.csv"}
    )

# Stats endpoint
@api_router.get("/admin/stats")
async def get_stats(current_user: User = Depends(require_role([UserRole.ADMIN]))):
    total_animals = await db.animals.count_documents({})
    available_animals = await db.animals.count_documents({"status": AnimalStatus.AVAILABLE})
    adopted_animals = await db.animals.count_documents({"status": AnimalStatus.ADOPTED})
    pending_requests = await db.adoption_requests.count_documents({"status": "pendente"})
    total_donations = await db.donations.count_documents({})
    
    # Sum donations
    donations_cursor = db.donations.find({}, {"amount": 1})
    total_donated = 0
    async for donation in donations_cursor:
        total_donated += donation.get('amount', 0)
    
    return {
        "total_animals": total_animals,
        "available_animals": available_animals,
        "adopted_animals": adopted_animals,
        "pending_requests": pending_requests,
        "total_donations": total_donations,
        "total_donated": total_donated
    }

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# Seed data on startup
@app.on_event("startup")
async def seed_data():
    # Check if already seeded
    existing_user = await db.users.find_one({"email": "admin@saau.com"})
    if existing_user:
        return
    
    logger.info("Seeding initial data...")
    
    # Create admin user
    admin = User(
        name="Administrador SAAU",
        email="admin@saau.com",
        role=UserRole.ADMIN
    )
    admin_doc = admin.model_dump()
    admin_doc['password'] = hash_password("admin123")
    admin_doc['created_at'] = admin_doc['created_at'].isoformat()
    await db.users.insert_one(admin_doc)
    
    # Create veterinarian
    vet = User(
        name="Dr. Carlos Veterinário",
        email="vet@saau.com",
        role=UserRole.VET
    )
    vet_doc = vet.model_dump()
    vet_doc['password'] = hash_password("vet123")
    vet_doc['created_at'] = vet_doc['created_at'].isoformat()
    await db.users.insert_one(vet_doc)
    
    # Create regular user
    user = User(
        name="Voluntário SAAU",
        email="usuario@saau.com",
        role=UserRole.USER
    )
    user_doc = user.model_dump()
    user_doc['password'] = hash_password("user123")
    user_doc['created_at'] = user_doc['created_at'].isoformat()
    await db.users.insert_one(user_doc)
    
    # Create sample animals
    animals = [
        Animal(
            name="Rex",
            species=AnimalSpecies.DOG,
            age=AnimalAge.ADULT,
            size=AnimalSize.LARGE,
            sex="macho",
            castrated=True,
            vaccinated=True,
            dewormed=True,
            description="Rex é um cachorro dócil e carinhoso. Adora brincar e é ótimo com crianças. Foi resgatado das ruas e agora busca um lar amoroso.",
            photos=[]
        ),
        Animal(
            name="Luna",
            species=AnimalSpecies.CAT,
            age=AnimalAge.PUPPY,
            size=AnimalSize.SMALL,
            sex="femea",
            castrated=False,
            vaccinated=True,
            dewormed=True,
            description="Luna é uma gatinha brincalhona e cheia de energia. Adora carinho e é muito curiosa. Perfeita para quem busca um companheiro animado.",
            photos=[]
        ),
        Animal(
            name="Bob",
            species=AnimalSpecies.DOG,
            age=AnimalAge.SENIOR,
            size=AnimalSize.MEDIUM,
            sex="macho",
            castrated=True,
            vaccinated=True,
            dewormed=True,
            special_needs=True,
            description="Bob é um senhor tranquilo que adora um carinho. Apesar da idade avançada, ainda gosta de passeios leves. Precisa de cuidados especiais devido à artrite.",
            health_notes="Artrite nos membros posteriores. Necessita medicação diária.",
            photos=[]
        ),
        Animal(
            name="Mimi",
            species=AnimalSpecies.CAT,
            age=AnimalAge.ADULT,
            size=AnimalSize.SMALL,
            sex="femea",
            castrated=True,
            vaccinated=True,
            dewormed=True,
            description="Mimi é uma gata calma e independente. Gosta de carinho mas também aprecia seus momentos de tranquilidade. Ideal para apartamentos.",
            photos=[]
        ),
        Animal(
            name="Thor",
            species=AnimalSpecies.DOG,
            age=AnimalAge.PUPPY,
            size=AnimalSize.LARGE,
            sex="macho",
            castrated=False,
            vaccinated=True,
            dewormed=True,
            description="Thor é um filhotão cheio de energia! Adora brincar e aprender truques novos. Precisa de espaço para gastar energia e muito amor.",
            photos=[]
        ),
        Animal(
            name="Pandora",
            species=AnimalSpecies.CAT,
            age=AnimalAge.ADULT,
            size=AnimalSize.SMALL,
            sex="femea",
            castrated=True,
            vaccinated=True,
            dewormed=True,
            description="Pandora é uma gata elegante e afetuosa. Adora ficar no colo e ronronar. É sociável com outros gatos e se adapta bem a ambientes internos.",
            photos=[]
        )
    ]
    
    for animal in animals:
        doc = animal.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.animals.insert_one(doc)
    
    # Create sample raffle
    raffle = Raffle(
        title="Rifa Solidária - Cesta de Natal",
        description="Concorra a uma cesta de Natal recheada! Toda a renda será revertida para os cuidados dos animais resgatados pela SAAU.",
        ticket_price=10.0,
        total_tickets=100,
        draw_date=datetime(2025, 12, 20, 20, 0, 0, tzinfo=timezone.utc),
        external_link="https://exemplo.com/rifa"
    )
    raffle_doc = raffle.model_dump()
    raffle_doc['created_at'] = raffle_doc['created_at'].isoformat()
    raffle_doc['draw_date'] = raffle_doc['draw_date'].isoformat()
    await db.raffles.insert_one(raffle_doc)
    
    # Create sample event
    event = Event(
        title="Feira de Adoção - Shopping Umuarama",
        description="Venha nos visitar na feira de adoção! Conheça nossos animais disponíveis e saiba mais sobre adoção responsável.",
        event_date=datetime(2025, 11, 25, 14, 0, 0, tzinfo=timezone.utc),
        location="Shopping Umuarama - Praça de Alimentação",
        external_link="https://facebook.com/saau"
    )
    event_doc = event.model_dump()
    event_doc['created_at'] = event_doc['created_at'].isoformat()
    event_doc['event_date'] = event_doc['event_date'].isoformat()
    await db.events.insert_one(event_doc)
    
    # Create sample adoption story
    story = AdoptionStory(
        pet_name="Mel",
        adopter_name="Maria Silva",
        story="Adotei a Mel há 6 meses e minha vida mudou completamente! Ela trouxe tanta alegria para nossa casa. É carinhosa, brincalhona e se adaptou perfeitamente à família. Agradeço muito à SAAU por todo o trabalho que fazem!",
        approved=True
    )
    story_doc = story.model_dump()
    story_doc['created_at'] = story_doc['created_at'].isoformat()
    await db.adoption_stories.insert_one(story_doc)
    
    logger.info("Seed data created successfully!")
    logger.info("Admin login: admin@saau.com / admin123")
    logger.info("Vet login: vet@saau.com / vet123")
    logger.info("User login: usuario@saau.com / user123")