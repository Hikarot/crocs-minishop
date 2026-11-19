$nodeErr = "$env:TEMP\node_err_lab3.txt"
$nodeOut = "$env:TEMP\node_out_lab3.txt"
$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -RedirectStandardError $nodeErr -RedirectStandardOutput $nodeOut -PassThru
Start-Sleep -Seconds 2

$chromeExe = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$errFile = "$env:TEMP\chrome_err_lab3.txt"
$outFile = "$env:TEMP\chrome_out_lab3.txt"

# 1. Capture Full Mobile View including Feedback and Newsletter
$outFull = "D:\FPT\angular\wd21201\minishop\screenshots\lab3_01_mobile_home.png"
$tmpDir1 = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"
Start-Process -FilePath $chromeExe -ArgumentList @(
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--user-data-dir=$tmpDir1",
    "--screenshot=$outFull",
    "--window-size=430,2800",
    "http://127.0.0.1:5050/"
) -RedirectStandardError $errFile -RedirectStandardOutput $outFile -Wait
Remove-Item -Recurse -Force $tmpDir1 -ErrorAction SilentlyContinue

# 2. Capture Feedback & Newsletter Section Focus
$outFeedback = "D:\FPT\angular\wd21201\minishop\screenshots\lab3_02_feedback_newsletter.png"
$tmpDir2 = "$env:TEMP\chrome_prof_rnd_$(Get-Random)"
Start-Process -FilePath $chromeExe -ArgumentList @(
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--user-data-dir=$tmpDir2",
    "--screenshot=$outFeedback",
    "--window-size=430,1600",
    "http://127.0.0.1:5050/?scroll=feedback"
) -RedirectStandardError $errFile -RedirectStandardOutput $outFile -Wait
Remove-Item -Recurse -Force $tmpDir2 -ErrorAction SilentlyContinue

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue

Write-Host "Done capturing Lab 3 screenshots!"
if (Test-Path $outFull) { Write-Host "outFull:" (Get-Item $outFull).Length "bytes" }
if (Test-Path $outFeedback) { Write-Host "outFeedback:" (Get-Item $outFeedback).Length "bytes" }

