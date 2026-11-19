$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -PassThru
Start-Sleep -Seconds 2

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$out = "D:\FPT\angular\wd21201\minishop\screenshots\lab2_01.png"
$tmpDir = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"
$errLog = "$env:TEMP\chrome_err.txt"
$outLog = "$env:TEMP\chrome_out.txt"

Write-Host "Running Chrome with log redirection..."
Start-Process -FilePath $chromeExe -ArgumentList @(
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--user-data-dir=$tmpDir",
    "--screenshot=$out",
    "--window-size=430,932",
    "http://127.0.0.1:5050/"
) -RedirectStandardError $errLog -RedirectStandardOutput $outLog -Wait

Start-Sleep -Seconds 1

Write-Host "File created:" (Test-Path $out)
if (Test-Path $errLog) {
    Write-Host "STDERR:"
    Get-Content $errLog
}
if (Test-Path $outLog) {
    Write-Host "STDOUT:"
    Get-Content $outLog
}

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue
