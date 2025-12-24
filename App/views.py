from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
import requests

API_KEY = "4b26f4df5343070e0a06f2052adbc76c"

@api_view(['GET'])
def get_weather(request):
    city = request.GET.get('city')

    if not city:
        return Response(
            {"error": "City parameter is required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        url = "https://api.openweathermap.org/data/2.5/weather"
        params = {
            "q": city,
            "appid": API_KEY,
            "units": "metric"
        }

        response = requests.get(url, params=params, timeout=5)
        response.raise_for_status()
        data = response.json()

        return Response(
            {
                "city": city,
                "temperature": data["main"]["temp"],
                "condition": data["weather"][0]["main"]
            },
            status=status.HTTP_200_OK
        )

    except requests.exceptions.Timeout:
        return Response(
            {"error": "Weather service timeout"},
            status=status.HTTP_504_GATEWAY_TIMEOUT
        )

    except requests.exceptions.HTTPError:
        return Response(
            {"error": "Invalid city or API key"},
            status=status.HTTP_400_BAD_REQUEST
        )

    except KeyError:
        return Response(
            {"error": "Unexpected response format"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
