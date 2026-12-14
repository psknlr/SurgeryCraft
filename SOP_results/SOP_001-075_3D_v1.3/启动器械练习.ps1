param(
    [Parameter(Mandatory=$true)][string]$Engine,
    [string]$Base=(Join-Path $PSScriptRoot '../SOP_001-075_v1.2'),
    [ValidateRange(0,75)][int]$ConsoleCase=0,
    [switch]$Retest
)
$ErrorActionPreference='Stop'
$engineDir=(Resolve-Path -LiteralPath $Engine).Path
$baseDir=(Resolve-Path -LiteralPath $Base).Path
$protocol=Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $baseDir 'protocol.json') | ConvertFrom-Json
if ($protocol.engine -ne '172453fd52d3b90a7704497c6913b8076cd0720f') {throw 'Unexpected protocol version'}
if ((Get-FileHash -LiteralPath (Join-Path $engineDir 'package-lock.json')).Hash -ne $protocol.lock_sha256) {throw 'Engine lockfile mismatch'}
if ((Test-Path (Join-Path $engineDir '.git')) -and (git -C $engineDir rev-parse HEAD) -ne $protocol.engine) {throw 'Engine version mismatch'}
$id=[Guid]::NewGuid().ToString('N')
$scriptFile=Join-Path $engineDir ("spatial-review-"+$id+".mts")
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'instruments.mts') -Destination $scriptFile
Push-Location $engineDir
try {
    if ($Retest) {
        $new=Join-Path (Split-Path $PSScriptRoot -Parent) ('spatial-repeat-'+$id)
        New-Item -ItemType Directory -Path $new | Out-Null
        Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'program.json') -Destination $new
        Write-Output $new
        & node --import tsx --conditions=source $scriptFile $baseDir $new 0 75
    } elseif ($ConsoleCase -gt 0) {
        & node --import tsx --conditions=source $scriptFile $baseDir $PSScriptRoot live $ConsoleCase
    } else {
        & node --import tsx --conditions=source $scriptFile $baseDir $PSScriptRoot serve
    }
    if ($LASTEXITCODE -ne 0) {throw 'ClinicalCraft task returned errors'}
} finally {
    Pop-Location
    Remove-Item -LiteralPath $scriptFile
}
