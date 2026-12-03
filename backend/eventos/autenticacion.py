from django.conf import settings
from django.contrib.auth import get_user_model
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from rest_framework import authentication, exceptions

_peticion = google_requests.Request()


class FirebaseAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        cabecera = request.headers.get("Authorization", "")
        if not cabecera:
            return None  # visitante: lo decide el permiso, no la autenticación

        partes = cabecera.split()
        if len(partes) != 2 or partes[0].lower() != "bearer":
            raise exceptions.AuthenticationFailed("Encabezado Authorization inválido.")

        proyecto = settings.FIREBASE_PROJECT_ID
        try:
            datos = id_token.verify_firebase_token(
                partes[1], _peticion, audience=proyecto
            )
        except Exception:
            raise exceptions.AuthenticationFailed("Token inválido o vencido.")

        if (
            not datos
            or datos.get("iss") != f"https://securetoken.google.com/{proyecto}"
            or not datos.get("sub")
            or not datos.get("email")
        ):
            raise exceptions.AuthenticationFailed("Token inválido.")

        # El usuario se crea solo DESPUÉS de verificar el token
        User = get_user_model()
        usuario, creado = User.objects.get_or_create(
            username=datos["sub"],
            defaults={
                "email": datos["email"],
                "first_name": (datos.get("name") or "")[:150],
            },
        )
        if creado:
            usuario.set_unusable_password()  # nunca habrá contraseña
            usuario.save(update_fields=["password"])

        return (usuario, None)

    def authenticate_header(self, request):
        # Sin esto, DRF responde 403 en lugar de 401 cuando falta la sesión
        return "Bearer"