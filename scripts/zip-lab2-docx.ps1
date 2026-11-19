
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab02_Angular_MiniShop.docx') { Remove-Item -Force 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab02_Angular_MiniShop.docx' }

$tempZip = "D:\FPT\angular\wd21201\minishop\temp_lab2.zip"
if (Test-Path $tempZip) { Remove-Item -Force $tempZip }

[System.IO.Compression.ZipFile]::CreateFromDirectory('C:\Users\Admin\AppData\Local\Temp\lab2_docx_builder_1794472316233', $tempZip)

# Normalize forward slashes
$srcArchive = [System.IO.Compression.ZipFile]::OpenRead($tempZip)
$destArchive = [System.IO.Compression.ZipFile]::Open('D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab02_Angular_MiniShop.docx', [System.IO.Compression.ZipArchiveMode]::Create)

foreach ($entry in $srcArchive.Entries) {
    $normalizedName = $entry.FullName.Replace('\', '/')
    $destEntry = $destArchive.CreateEntry($normalizedName, [System.IO.Compression.CompressionLevel]::Optimal)
    $sStream = $entry.Open()
    $dStream = $destEntry.Open()
    $sStream.CopyTo($dStream)
    $sStream.Dispose()
    $dStream.Dispose()
}

$srcArchive.Dispose()
$destArchive.Dispose()
Remove-Item -Force $tempZip

Write-Host "DOCX Lab 02 created successfully at: D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab02_Angular_MiniShop.docx";
Write-Host "File size: " (Get-Item 'D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab02_Angular_MiniShop.docx').Length "bytes";
