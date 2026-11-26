$projectDir = "D:\FPT\angular\minishop"
$serverProc = Start-Process node -ArgumentList "$projectDir\scripts\server.js" -PassThru
Start-Sleep -Seconds 2

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "$projectDir\screenshots"
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force }

$shots = @(
    @{ Name = "lab4_01_home_mobile.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/" },
    @{ Name = "lab4_02_products_list.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/products" },
    @{ Name = "lab4_03_category_slug.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/category/classic-clog" },
    @{ Name = "lab4_04_product_detail_slug.png"; W = 430; H = 1050; Url = "http://127.0.0.1:5050/product/crocs-classic-clog-cam-noi-bat" },
    @{ Name = "lab4_05_blog_list.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/bai_viet" },
    @{ Name = "lab4_06_cart_localstorage.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/cart" }
)

foreach ($s in $shots) {
    $tmpDir = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"
    $outPath = Join-Path $outDir $s.Name
    Write-Host "Capturing $($s.Name)..."
    Start-Process -FilePath $chromeExe -ArgumentList @(
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--user-data-dir=$tmpDir",
        "--screenshot=$outPath",
        "--window-size=$($s.W),$($s.H)",
        $s.Url
    ) -Wait
    Start-Sleep -Milliseconds 600
    Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue
}

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue

Write-Host "All Lab 4 & Asm 1 screenshots captured successfully!"
Get-ChildItem -Path $outDir -Filter "lab4_*.png" | Select-Object Name, Length
