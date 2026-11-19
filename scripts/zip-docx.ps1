
Add-Type -AssemblyName System.IO.Compression.FileSystem;
if (Test-Path 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab01_Angular_MiniShop.docx') { Remove-Item -Force 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab01_Angular_MiniShop.docx' }
[System.IO.Compression.ZipFile]::CreateFromDirectory('C:\Users\Admin\AppData\Local\Temp\lab1_report_1794218855308', 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab01_Angular_MiniShop.docx');
Write-Host "DOCX Package created successfully at: D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab01_Angular_MiniShop.docx";
Write-Host "File size: " (Get-Item 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab01_Angular_MiniShop.docx').Length "bytes";
