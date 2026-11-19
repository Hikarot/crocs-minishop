Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$docxPath = "D:\FPT\angular\wd21201\minishop\Bao_Cao_Lab01_Angular_MiniShop.docx"
$tempZipPath = "D:\FPT\angular\wd21201\minishop\temp_normalized.zip"

if (Test-Path $tempZipPath) { Remove-Item -Force $tempZipPath }

$srcArchive = [System.IO.Compression.ZipFile]::OpenRead($docxPath)
$destArchive = [System.IO.Compression.ZipFile]::Open($tempZipPath, [System.IO.Compression.ZipArchiveMode]::Create)

foreach ($entry in $srcArchive.Entries) {
    # Convert backslashes to forward slashes
    $normalizedName = $entry.FullName.Replace('\', '/')
    $destEntry = $destArchive.CreateEntry($normalizedName, [System.IO.Compression.CompressionLevel]::Optimal)
    
    $srcStream = $entry.Open()
    $destStream = $destEntry.Open()
    $srcStream.CopyTo($destStream)
    
    $srcStream.Dispose()
    $destStream.Dispose()
}

$srcArchive.Dispose()
$destArchive.Dispose()

Remove-Item -Force $docxPath
Move-Item -Path $tempZipPath -Destination $docxPath

Write-Host "Normalized DOCX with forward slashes successfully!"

$check = [System.IO.Compression.ZipFile]::OpenRead($docxPath)
$check.Entries | Select-Object FullName
$check.Dispose()

