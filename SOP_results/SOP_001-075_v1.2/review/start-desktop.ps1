# Start the desktop teaching interface from an installed, pinned ClinicalCraft source checkout.
# Run with -Engine <ClinicalCraft folder>. Ctrl+C stops the local server.
param(
    [Parameter(Mandatory=$true)][string]$Engine,
    [ValidateRange(1024,65535)][int]$Port = 46371
)
$ErrorActionPreference = 'Stop'
$engineDir = (Resolve-Path -LiteralPath $Engine).Path
$contentDir = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../content')).Path
$tsx = Join-Path $engineDir 'node_modules/tsx/dist/cli.mjs'
$vite = Join-Path $engineDir 'node_modules/vite/bin/vite.js'
$web = Join-Path $engineDir 'packages/web'
$dist = Join-Path $web 'dist'
$expected = '172453fd52d3b90a7704497c6913b8076cd0720f'
if (Test-Path -LiteralPath (Join-Path $engineDir '.git')) {
    if ((git -C $engineDir rev-parse HEAD) -ne $expected) { throw "Required engine revision: $expected" }
}
if (!(Test-Path -LiteralPath $tsx) -or !(Test-Path -LiteralPath $vite)) { throw "Install the dependencies from the pinned engine checkout using npm ci." }
# Validate the same server implementation when an exported checkout has no Git metadata.
$serverFile = Join-Path $engineDir 'packages/server/src/content.ts'
$serverHash = 'fd67eb64c37c9e6d5cfe91f43415578783a36b3485d667f9e985c17183d6456a'
if ((Get-FileHash -LiteralPath $serverFile -Algorithm SHA256).Hash -ne $serverHash) { throw "Server does not match the pinned engine ($expected)." }
$sessionDir = Join-Path ([IO.Path]::GetTempPath()) ("surgerycraft-desktop-" + [Guid]::NewGuid().ToString('N'))
$settings = New-Item -ItemType Directory -Path $sessionDir
$oldSettings = $env:CLINICALCRAFT_HOME
Push-Location $web
try {
    if (!(Test-Path -LiteralPath (Join-Path $dist 'index.html'))) {
        & node $vite build
        if ($LASTEXITCODE -ne 0) { throw 'ClinicalCraft web build failed.' }
    }
    [IO.File]::WriteAllText((Join-Path $settings.FullName 'settings.json'),(ConvertTo-Json @{contentDirs=@($contentDir)}))
    $env:CLINICALCRAFT_HOME = $settings.FullName
    Write-Output "Open http://127.0.0.1:$Port. Search by the three-digit case number, choose the case and the IMPF Surgery Hospital."
    Write-Output "Local settings and any session records: $sessionDir"
    & node $tsx --conditions=source (Join-Path $engineDir 'packages/cli/src/bin.ts') serve --host 127.0.0.1 --port $Port --static $dist
    if ($LASTEXITCODE -ne 0) { throw 'ClinicalCraft server exited with an error.' }
} finally {
    $env:CLINICALCRAFT_HOME = $oldSettings
    Pop-Location
}
