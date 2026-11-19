$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -PassThru
Start-Sleep -Seconds 2

$edgeExe = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$outDir = "D:\FPT\angular\wd21201\minishop\screenshots"
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force }

$tmpDir = "$env:TEMP\edge_prof_$(Get-Random)"

$shots = @(
    @{ Name = "01_mobile_home_top.png"; W = 375; H = 812; Url = "http://127.0.0.1:5050/" },
    @{ Name = "02_mobile_products_new.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?scroll=new" },
    @{ Name = "03_mobile_products_promo.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?scroll=promo" },
    @{ Name = "04_mobile_add_to_cart_success.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?success=1" },
    @{ Name = "05_mobile_cart_drawer.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?cart=1" },
    @{ Name = "06_mobile_detail_modal.png"; W = 430; H = 932; Url = "http://127.0.0.1:5050/?detail=1" },
    @{ Name = "07_desktop_responsive.png"; W = 1200; H = 850; Url = "http://127.0.0.1:5050/" }
)

foreach ($s in $shots) {
    Write-Host "Capturing $($s.Name)..."
    Start-Process -FilePath $edgeExe -ArgumentList @(
        "--headless",
        "--disable-gpu",
        "--user-data-dir=$tmpDir",
        "--screenshot=$outDir\$($s.Name)",
        "--window-size=$($s.W),$($s.H)",
        $s.Url
    ) -Wait
}

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue

Write-Host "All screenshots captured successfully!"
Get-ChildItem -Path $outDir | Select-Object Name, Length
