$serverProc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -PassThru
Start-Sleep -Seconds 3

$edgeExe = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$out = "D:\FPT\angular\wd21201\minishop\screenshots\lab2_test.png"
$tmpDir = "$env:TEMP\edge_prof_rnd_$(Get-Random)"

Write-Host "Running Edge via Start-Process -Wait..."
Start-Process -FilePath $edgeExe -ArgumentList @(
    "--headless",
    "--disable-gpu",
    "--user-data-dir=$tmpDir",
    "--screenshot=$out",
    "--window-size=430,932",
    "http://127.0.0.1:5050/"
) -Wait

Start-Sleep -Seconds 1

if (Test-Path $out) {
    Write-Host "SUCCESS! File size: " (Get-Item $out).Length
} else {
    Write-Host "FAILED! File not created."
}

Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue
