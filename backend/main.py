from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# -------------------------- SOLUCION TEMPORAL ------------------------------------
# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"], # Tu frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ---------------------------------------------------------------------------------

class ResourceCreate(BaseModel):
    name: str
    description: str
    access: str

class Resource(ResourceCreate):
    id: int

temp_resources = [
    Resource(id=1, name="Curso JS", description="Curso de 12 horas de Bro Code", access="https://youtube.com"),
    Resource(id=2, name="Imagen de casa", description="Casa lujosa en el Poblado", access="https://imgs.com"),
    Resource(id=3, name="Libro Calculo", description="Libro Stewart Calculo", access="https://advancedCalculus.com"),
    Resource(id=4, name="Tienda Supercell", description="Online Supercell store", access="https://supercell.store.com")
    ]

@app.get("/resources")
def resources():
    return temp_resources

@app.get("/resources/{resource_id}")
def resource(resource_id: int):
    for res in temp_resources:
        if res.id == resource_id:
            return res
    raise HTTPException(status_code=404, detail="Resource not found")

@app.post("/resources", response_model=Resource)
def create_resource(res: ResourceCreate):
    new_id = max([r.id for r in temp_resources], default = 0) + 1
    new_resource = Resource(id=new_id, **res.model_dump())
    temp_resources.append(new_resource)
    return new_resource

@app.put("/resources/{resource_id}")
def edit_resource(resource_id: int, updated_resource: Resource):
    for res in temp_resources:
        if res.id == resource_id:
            res.name = updated_resource.name
            res.description = updated_resource.description
            res.access = updated_resource.access
            return res
    raise HTTPException(status_code=404, detail="Resource not found")

@app.delete("/resources/{resource_id}")
def delete_resource(resource_id: int):
    for index, res in enumerate(temp_resources):
        if res.id == resource_id:
            return temp_resources.pop(index)
    raise HTTPException(status_code=404, detail="Resource not found")
