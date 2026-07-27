from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    Configuración global de la aplicación.
    """

    # ==========================
    # FastAPI
    # ==========================

    APP_NAME: str
    APP_VERSION: str
    DEBUG: bool

    # ==========================
    # Base de datos
    # ==========================

    DATABASE_HOST: str
    DATABASE_PORT: int
    DATABASE_NAME: str
    DATABASE_USER: str
    DATABASE_PASSWORD: str

    # ==========================
    # Seguridad (JWT)
    # ==========================

    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # ==========================
    # CORS
    # ==========================

    BACKEND_CORS_ORIGINS: list[str] = [
        "http://localhost:5173"
    ]

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()