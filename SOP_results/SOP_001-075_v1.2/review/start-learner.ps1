param(
 [Parameter(Mandatory=$true)][string]$Engine,
 [Parameter(Mandatory=$true)][ValidateRange(1,75)][int]$Number,
 [Parameter(Mandatory=$true)][ValidateSet('A','B')][string]$Mode
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$engineDir=(Resolve-Path -LiteralPath $Engine).Path
$protocol=Get-Content -Encoding UTF8 -Raw -LiteralPath (Join-Path $root 'protocol.json') | ConvertFrom-Json
if ((Get-FileHash -LiteralPath (Join-Path $engineDir 'package-lock.json')).Hash -ne $protocol.lock_sha256) {throw 'Lockfile mismatch'}
if (Test-Path -LiteralPath (Join-Path $engineDir '.git')) {
 if ((git -C $engineDir rev-parse HEAD) -ne $protocol.engine) {throw 'Engine mismatch'}
}
$scriptPath=Join-Path $engineDir ('practice-'+[Guid]::NewGuid().ToString('N')+'.mts')
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'learner.mts') -Destination $scriptPath
Push-Location $engineDir
try {
 & node --import tsx --conditions=source $scriptPath $root ('{0:d3}' -f $Number) ($Mode.ToUpperInvariant())
 if ($LASTEXITCODE -ne 0) { throw 'Practice server failed.' }
} finally {
 Pop-Location
 Remove-Item -LiteralPath $scriptPath
}
