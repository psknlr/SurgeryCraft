$ErrorActionPreference = 'Stop'
$manifest = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $PSScriptRoot 'manifest.json') | ConvertFrom-Json
foreach ($item in $manifest.files) {
    $file = Join-Path $PSScriptRoot $item.path
    if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $item.sha256) {
        throw "File mismatch: $($item.path)"
    }
}
Write-Output "Verified $($manifest.files.Count) files."
