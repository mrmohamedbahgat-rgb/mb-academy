from django.http import JsonResponse
def ping(request): return JsonResponse({'ping':'pong'})
def courses(request):
    data = [
        {'id':1,'title':'Intro to Python','title_ar':'مقدمة في بايثون','price':0}
    ]
    return JsonResponse(data, safe=False)
