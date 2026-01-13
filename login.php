    <?php
session_start();

// --- НАЛАШТУВАННЯ (ЗМІНИ ПІД СЕБЕ) ---
$GOOGLE_CLIENT_ID = "ТВІЙ_CLIENT_ID.apps.googleusercontent.com"; 
$db_host = 'localhost';
$db_user = 'root';      
$db_pass = '';          
$db_name = 'cyberlingo_db'; // Назва твоєї бази

// --- 1. ЛОГІКА ВХОДУ (PHP) ---
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['credential'])) {
    // Отримуємо токен від Google
    $id_token = $_POST['credential'];
    
    // Перевіряємо токен через Google API
    $url = "https://oauth2.googleapis.com/tokeninfo?id_token=" . $id_token;
    $response = file_get_contents($url);
    $payload = json_decode($response, true);

    if ($payload && isset($payload['aud']) && $payload['aud'] === $GOOGLE_CLIENT_ID) {
        // Дані валідні
        $google_id = $payload['sub'];
        $email = $payload['email'];
        $name = $payload['name'];
        $picture = $payload['picture'];

        // Підключаємося до БД
        $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
        if ($conn->connect_error) { die("Connection failed: " . $conn->connect_error); }

        // Шукаємо користувача
        $stmt = $conn->prepare("SELECT id FROM users WHERE social_id = ?");
        $stmt->bind_param("s", $google_id);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows > 0) {
            // Існує -> Логінимо
            $row = $result->fetch_assoc();
            $_SESSION['user_id'] = $row['id'];
        } else {
            // Новий -> Реєструємо
            $stmt = $conn->prepare("INSERT INTO users (email, full_name, social_id, provider, avatar_url) VALUES (?, ?, ?, 'google', ?)");
            $stmt->bind_param("ssss", $email, $name, $google_id, $picture);
            $stmt->execute();
            $_SESSION['user_id'] = $conn->insert_id;
        }

        // Записуємо дані в сесію
        $_SESSION['user_name'] = $name;
        $_SESSION['user_avatar'] = $picture;
        $_SESSION['user_level'] = 1; // Початковий рівень

        // Перенаправляємо на профіль
        header("Location: profile.php"); // Або profile.html, якщо переробиш його на php
        exit;
    }
}
?>

<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Вхід | Cyberlingo</title>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="index.css"> 
    <script src="https://accounts.google.com/gsi/client" async defer></script>
    
    <style>
        /* Специфічні стилі для сторінки входу, що доповнюють index.css */
        body {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
        }
        
        main {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 120px 20px 40px; /* Відступ зверху для фіксованого хедера */
        }

        .login-card {
            background: rgba(22, 22, 37, 0.95); /* #161625 з прозорістю */
            border: 1px solid #2a2a4e;
            padding: 50px 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 450px;
            width: 100%;
            box-shadow: 0 0 30px rgba(0, 188, 212, 0.15); /* Неонове світіння */
            backdrop-filter: blur(10px);
        }

        .login-card h1 {
            color: #ffffff;
            font-size: 32px;
            margin-bottom: 10px;
        }

        .login-card h1::after { display: none; } /* Прибираємо підкреслення з index.css */

        .login-card p {
            color: #a0a0b0;
            margin-bottom: 30px;
        }

        .login-icon {
            font-size: 50px;
            margin-bottom: 20px;
            display: block;
        }

        /* Контейнер для кнопки Google */
        .google-btn-wrapper {
            display: flex;
            justify-content: center;
            margin-top: 20px;
            margin-bottom: 20px;
        }

        .divider {
            margin: 30px 0;
            border-top: 1px solid #2a2a4e;
            position: relative;
        }
        
        .divider span {
            position: absolute;
            top: -12px;
            left: 50%;
            transform: translateX(-50%);
            background: #161625;
            padding: 0 10px;
            color: #555;
            font-size: 14px;
        }
    </style>
</head>
<body>

    <header class="fixed-header">
        <div class="header-container">
            <a href="page1.html" class="logo-text">Cyberlingo</a> 
            <div class="header-right">
                <nav class="top-nav">
                    <a href="level.html">Курси</a> 
                    <a href="team.html">Про нас</a> 
                </nav>
                <?php if(isset($_SESSION['user_id'])): ?>
                    <a href="profile.html" class="profile-btn-header">
                        <span class="icon">👤</span> ПРОФІЛЬ
                    </a>
                <?php else: ?>
                    <a href="login.php" class="profile-btn-header" style="background: #00bcd4; color: #1a1a2e;">
                        ВХІД
                    </a>
                <?php endif; ?>
            </div>
        </div>
    </header>

    <main>
        <div class="login-card">
            <div class="login-icon">🔐</div>
            <h1>Вхід у систему</h1>
            <p>Увійдіть, щоб зберігати прогрес, отримувати досягнення та сертифікати.</p>

            <div id="g_id_onload"
                 data-client_id="<?php echo $GOOGLE_CLIENT_ID; ?>"
                 data-context="signin"
                 data-ux_mode="popup"
                 data-callback="handleCredentialResponse"
                 data-auto_prompt="false">
            </div>

            <div class="google-btn-wrapper">
                <div class="g_id_signin"
                     data-type="standard"
                     data-shape="pill"
                     data-theme="filled_black"
                     data-text="signin_with"
                     data-size="large"
                     data-logo_alignment="left">
                </div>
            </div>

            <div class="divider"><span>або</span></div>

            <p style="font-size: 14px; color: #666;">
                Наразі доступний лише вхід через Google для забезпечення максимальної безпеки ваших даних.
            </p>
        </div>

        <form id="auth-form" method="POST" action="login.php" style="display: none;">
            <input type="hidden" name="credential" id="credential_input">
        </form>
    </main>

    <footer>
        <div class="container" style="background: none; border: none; box-shadow: none;">
            <p>&copy; 2026 Cyberlingo Project. Всі права захищені.</p>
        </div>
    </footer>

    <script>
        // Коли Google успішно проводить вхід
        function handleCredentialResponse(response) {
            // Записуємо токен у приховану форму і відправляємо на сервер
            document.getElementById('credential_input').value = response.credential;
            document.getElementById('auth-form').submit();
        }
    </script>
</body>
</html>