$nodeErr = "$env:TEMP\node_err.txt"
$nodeOut = "$env:TEMP\node_out.txt"
$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -RedirectStandardError $nodeErr -RedirectStandardOutput $nodeOut -PassThru

# Wait until server is definitely responding
Write-Host "Waiting for server to be ready on port 5050..."
$ready = $false
for ($i = 0; $i -lt 15; $i++) {
    Start-Sleep -Milliseconds 400
    try {
        $resp = Invoke-WebRequest -Uri "http://127.0.0.1:5050/" -UseBasicParsing -TimeoutSec 1 -ErrorAction Stop
        if ($resp.StatusCode -eq 200) {
            $ready = $true
            break
        }
    } catch {}
}

if (-not $ready) {
    Write-Error "Server failed to start!"
    Stop-Process -Id $serverProc.Id -Force
    exit 1
}

Write-Host "Server is ready! Starting Chrome headless captures..."

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "D:\FPT\angular\wd21201\minishop\screenshots"
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force }

$shots = @(
    @{ Name = "lab2_01_all_12_products.png"; Url = "http://127.0.0.1:5050/" },
    @{ Name = "lab2_02_search_cam.png"; Url = "http://127.0.0.1:5050/?keyword=CAM" },
    @{ Name = "lab2_03_category_echo.png"; Url = "http://127.0.0.1:5050/?category=2" },
    @{ Name = "lab2_04_sort_price_asc.png"; Url = "http://127.0.0.1:5050/?sort=price-asc" },
    @{ Name = "lab2_05_empty_state.png"; Url = "http://127.0.0.1:5050/?keyword=xyz999" },
    @{ Name = "lab2_06_out_of_stock.png"; Url = "http://127.0.0.1:5050/?scroll=promo" }
)

foreach ($s in $shots) {
    $tmpDir = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"
    $outPath = Join-Path $outDir $s.Name
    $errFile = "$env:TEMP\chrome_err.txt"
    $outFile = "$env:TEMP\chrome_out.txt"
    
    Write-Host "Capturing $($s.Name)..."
    Start-Process -FilePath $chromeExe -ArgumentList @(
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--user-data-dir=$tmpDir",
        "--screenshot=$outPath",
        "--window-size=430,932",
        $s.Url
    ) -RedirectStandardError $errFile -RedirectStandardOutput $outFile -Wait
    
    Start-Sleep -Milliseconds 300
    if (Test-Path $outPath) {
        Write-Host "✓ Successfully saved $($s.Name) - Size:" (Get-Item $outPath).Length
    } else {
        Write-Host "✗ Failed $($s.Name)"
        if (Test-Path $errFile) { Write-Host "ERR:" (Get-Content $errFile) }
    }
    Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue
}

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue

Write-Host "Done all captures!"
Get-ChildItem -Path $outDir -Filter "lab2_*.png" | Select-Object Name, Length
