from app.schemas.process import ProcessCreate, Process

# Simulación de base de datos en memoria
process_db = []
current_id = 1


def create_process(data: ProcessCreate):
    global current_id

    new_process = Process(
        id=current_id,
        **data.dict()
    )

    process_db.append(new_process)
    current_id += 1

    return new_process


def get_processes():
    return process_db


def get_process_by_id(process_id: int):
    for process in process_db:
        if process.id == process_id:
            return process
    return None