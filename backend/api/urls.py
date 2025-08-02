from django.urls import path
from .views import NoteListCreateView,DeleteNoteView

urlpatterns = [
    path("notes/",NoteListCreateView.as_view(),name="notes-list"),
    path("notes/delete/<int:pk>/",DeleteNoteView.as_view(),name="delete-note")
]
