$code = Get-Clipboard -Raw
if (-not $code) { Write-Host "EMPTY CLIPBOARD" -ForegroundColor Red; exit }
$tmp = "$env:TEMP\clip_exec_999.ps1"
[System.IO.File]::WriteAllText($tmp, $code, [System.Text.Encoding]::UTF8)
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $tmp
