from django.http import JsonResponse
from django.contrib.auth import get_user_model, authenticate, login
from django.core.mail import send_mail
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.decorators import login_required
from django.conf import settings
import uuid

User = get_user_model()

# Temporary token storage
verification_tokens = {}


# ✅ REGISTER API
@csrf_exempt
def register(request):

    if request.method == "POST":

        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')

        # 🔒 Validation
        if not username or not email or not password:
            return JsonResponse({
                "error": "All fields required"
            }, status=400)

        if User.objects.filter(username=username).exists():
            return JsonResponse({
                "error": "Username already exists"
            }, status=400)

        if User.objects.filter(email=email).exists():
            return JsonResponse({
                "error": "Email already exists"
            }, status=400)

        try:

            # 👤 Create user
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                is_active=False
            )

            # 🔑 Generate token
            token = str(uuid.uuid4())

            # Save token temporarily
            verification_tokens[token] = user.id

            # 🔗 Verification link
            link = f"http://127.0.0.1:8000/verify/{token}/"

            print("\n===== EMAIL VERIFICATION LINK =====")
            print(link)
            print("===================================\n")

            # 📧 Send real email
            send_mail(
                'Verify your account',
                f'Click this link to verify your account:\n{link}',
                settings.EMAIL_HOST_USER,
                [email],
                fail_silently=False
            )

            return JsonResponse({
                "message": "Registered successfully. Check your email to verify account."
            }, status=201)

        except Exception as e:

            return JsonResponse({
                "error": str(e)
            }, status=500)

    return JsonResponse({
        "error": "Invalid request method"
    }, status=405)


# ✅ VERIFY EMAIL
def verify_email(request, token):

    try:

        if token not in verification_tokens:

            return JsonResponse({
                "error": "Invalid or expired token"
            }, status=400)

        user_id = verification_tokens[token]

        user = User.objects.get(id=user_id)

        # ✅ Activate account
        user.is_active = True
        user.save()

        # 🗑 Remove token
        del verification_tokens[token]

        return JsonResponse({
            "message": "Account verified successfully ✅"
        })

    except Exception as e:

        return JsonResponse({
            "error": str(e)
        }, status=500)


# ✅ LOGIN API
@csrf_exempt
def user_login(request):

    if request.method == "POST":

        username = request.POST.get('username')
        password = request.POST.get('password')

        if not username or not password:

            return JsonResponse({
                "error": "Username & password required"
            }, status=400)

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user:

            # 🔒 Email verification check
            if not user.is_active:

                return JsonResponse({
                    "error": "Please verify your email first"
                }, status=403)

            login(request, user)

            return JsonResponse({
                "message": "Login successful ✅"
            })

        return JsonResponse({
            "error": "Invalid username or password"
        }, status=400)

    return JsonResponse({
        "error": "Invalid request method"
    }, status=405)


# ✅ PROTECTED DASHBOARD
@login_required
def dashboard(request):

    return JsonResponse({
        "message": f"Welcome {request.user.username} 🎉"
    })