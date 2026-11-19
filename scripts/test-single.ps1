$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -PassThru
Start-Sleep -Seconds 2

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outPath = "D:\FPT\angular\wd21201\minishop\screenshots\lab2_01_test.png"
$errFile = "$env:TEMP\err_lab2_01.txt"
$outFile = "$env:TEMP\out_lab2_01.txt"
$tmpDir = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"

Write-Host "Capturing..."
Start-Process -FilePath $chromeExe -ArgumentList @(
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--user-data-dir=$tmpDir",
    "--screenshot=$outPath",
    "--window-size=430,932",
    "http://127.0.0.1:5050/"
) -RedirectStandardError $errFile -RedirectStandardOutput $outFile -Wait

Write-Host "Done. Check file:" (Test-Path $outPath)
if (Test-Path $errFile) {
    Write-Host "ERR FILE:" (Get-Content $errFile)
}
if (Test-Path $outFile) {
    Write-Host "OUT FILE:" (Get-Content $outFile)
}

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue

