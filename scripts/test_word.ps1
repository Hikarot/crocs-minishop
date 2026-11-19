try {
    $word = New-Object -ComObject Word.Application
    Write-Host "MS Word is INSTALLED! Version:" $word.Version
    $word.Quit()
} catch {
    Write-Host "MS Word COM not available: " $_.Exception.Message
}

