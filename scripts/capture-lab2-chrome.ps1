$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -PassThru
Start-Sleep -Seconds 3

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "D:\FPT\angular\wd21201\minishop\screenshots"
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force }

$shots = @(
    @{ Name = "lab2_01_all_12_products.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/" },
    @{ Name = "lab2_02_search_case_insensitive.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?keyword=CAM" },
    @{ Name = "lab2_03_category_filter.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?category=2" },
    @{ Name = "lab2_04_sort_price_asc.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?sort=price-asc" },
    @{ Name = "lab2_05_empty_state.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?keyword=xyz999" },
    @{ Name = "lab2_06_out_of_stock.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?scroll=promo" }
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

Write-Host "All Lab 02 screenshots captured successfully!"
Get-ChildItem -Path $outDir -Filter "lab2_*.png" | Select-Object Name, Length

