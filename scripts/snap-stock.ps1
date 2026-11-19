$nodeErr = "$env:TEMP\node_err.txt"
$nodeOut = "$env:TEMP\node_out.txt"
$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -RedirectStandardError $nodeErr -RedirectStandardOutput $nodeOut -PassThru
Start-Sleep -Seconds 2

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outPath = "D:\FPT\angular\wd21201\minishop\screenshots\lab2_06_out_of_stock.png"
$errFile = "$env:TEMP\chrome_err.txt"
$outFile = "$env:TEMP\chrome_out.txt"
$tmpDir = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"

Start-Process -FilePath $chromeExe -ArgumentList @(
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--user-data-dir=$tmpDir",
    "--screenshot=$outPath",
    "--window-size=430,1500",
    "http://127.0.0.1:5050/?category=4"
) -RedirectStandardError $errFile -RedirectStandardOutput $outFile -Wait

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue

Write-Host "Captured lab2_06 size:" (Get-Item $outPath).Length
