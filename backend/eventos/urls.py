from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import EventoViewSet, AsistenteViewSet, InscripcionViewSet, yo

router = DefaultRouter()
router.register("eventos", EventoViewSet)
router.register("asistentes", AsistenteViewSet)
router.register("inscripciones", InscripcionViewSet)

urlpatterns = [
    path("yo/", yo),
    path("", include(router.urls)),
]