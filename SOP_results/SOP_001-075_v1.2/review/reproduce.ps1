param([Parameter(Mandatory=$true)][string]$Engine)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$engineDir = (Resolve-Path -LiteralPath $Engine).Path
$protocol = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $root 'protocol.json') | ConvertFrom-Json
if ((git -C $engineDir rev-parse HEAD) -ne $protocol.engine) {throw "Use the required engine revision."}
if ((Get-FileHash -LiteralPath (Join-Path $engineDir 'package-lock.json')).Hash -ne $protocol.lock_sha256) {throw "Lockfile mismatch"}
$name = 'review75-' + [Guid]::NewGuid().ToString('N')
$file = Join-Path $engineDir ($name + '.mts')
$outDir = Join-Path (Split-Path $root -Parent) $name
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'batch.mts') -Destination $file
Push-Location $engineDir
try {
    & node --import tsx --conditions=source $file $root $outDir
    if ($LASTEXITCODE -ne 0) {throw "Replay failed"}
    Write-Output $outDir
} finally {
    Pop-Location
    Remove-Item -LiteralPath $file
}
