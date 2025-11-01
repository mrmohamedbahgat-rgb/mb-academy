from django.urls import path, include
from django.http import JsonResponse
def health(request): return JsonResponse({'ok':True})
urlpatterns = [path('api/', include('api.urls')), path('', health)]
