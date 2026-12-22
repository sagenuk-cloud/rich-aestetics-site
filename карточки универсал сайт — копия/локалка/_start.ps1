$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Join-Path $dir '_serve.ps1') -WindowStyle Hidden
Start-Sleep -Seconds 2
try {
  $r = Invoke-WebRequest -UseBasicParsing 'http://localhost:8765/index.html'
  Write-Output ("STATUS " + $r.StatusCode + " LEN " + $r.RawContentLength)
} catch {
  Write-Output ("FAIL " + $_.Exception.Message)
}
