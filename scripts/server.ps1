# LIGHTWEIGHT LOCAL HTTP SERVER CHO MẠNG LAN / NỘI BỘ
# Hỗ trợ giáo viên phát web cho học sinh trong cùng mạng Wi-Fi không cần Internet

$port = 8080
$localIP = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notmatch '^127\.' -and $_.IPAddress -notmatch '^169\.254\.' } | Select-Object -First 1).IPAddress

if (-not $localIP) {
    $localIP = "localhost"
}

Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "  MÁY CHỦ WEB CHIA SẺ BÀI HỌC CHO HỌC SINH (CHINESE VOCAB MASTER)" -ForegroundColor Yellow
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Đang phục vụ tệp web tại thư mục hiện tại..." -ForegroundColor Green
Write-Host ""
Write-Host "1. Địa chỉ trên máy của Thầy/Cô: http://localhost:$port" -ForegroundColor White
Write-Host "2. Địa chỉ chia sẻ cho học sinh (cùng Wi-Fi): http://$($localIP):$port" -ForegroundColor Yellow
Write-Host ""
Write-Host ">> Nhấn Ctrl + C trong cửa sổ này để dừng chia sẻ <<" -ForegroundColor Gray
Write-Host ""

Start-Process "http://localhost:$port"

# Dùng Python nếu có, hoặc .NET HttpListener
try {
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Prefixes.Add("http://127.0.0.1:$port/")
    $listener.Start()

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $path = $request.Url.LocalPath
        if ($path -eq "/" -or $path -eq "") {
            $path = "/index.html"
        }

        $projectRoot = Split-Path -Parent $PSScriptRoot
        $filePath = Join-Path $projectRoot ($path.TrimStart('/'))

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = "text/plain"
            switch ($ext) {
                ".html" { $mime = "text/html; charset=utf-8" }
                ".css" { $mime = "text/css; charset=utf-8" }
                ".js" { $mime = "application/javascript; charset=utf-8" }
                ".json" { $mime = "application/json; charset=utf-8" }
                ".csv" { $mime = "text/csv; charset=utf-8" }
                ".png" { $mime = "image/png" }
                ".svg" { $mime = "image/svg+xml" }
            }

            $response.ContentType = $mime
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
        else {
            $response.StatusCode = 404
            $err = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.OutputStream.Write($err, 0, $err.Length)
        }
        $response.Close()
    }
}
catch {
    Write-Host "Khởi động HttpListener bị giới hạn. Vui lòng mở trực tiếp tệp index.html hoặc kéo thả thư mục lên Netlify Drop để có link online." -ForegroundColor Yellow
}
