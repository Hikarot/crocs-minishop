$nodeErr = "$env:TEMP\node_err.txt"
$nodeOut = "$env:TEMP\node_out.txt"

$proc = Start-Process node -ArgumentList "D:\FPT\angular\wd21201\minishop\scripts\server.js" -RedirectStandardError $nodeErr -RedirectStandardOutput $nodeOut -PassThru
Start-Sleep -Seconds 2

Write-Host "Node Proc HasExited:" $proc.HasExited
if (Test-Path $nodeErr) { Write-Host "Node ERR:" (Get-Content $nodeErr) }
if (Test-Path $nodeOut) { Write-Host "Node OUT:" (Get-Content $nodeOut) }

Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue

