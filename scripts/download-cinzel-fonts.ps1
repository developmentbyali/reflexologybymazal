# Download Cinzel font weights (200, 400) into public/fonts/
Param()

$urls = @(
    "https://fonts.googleapis.com/css2?family=Cinzel:wght@200;400&display=swap"
)

$outDir = Join-Path $PSScriptRoot "..\public\fonts"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

Write-Host "Fetching CSS from Google Fonts..."
$css = (Invoke-WebRequest $urls[0] -UseBasicParsing).Content

[regex]::Matches($css, "url\((https:[^\)]+)\).*?font-weight:\s*(\d+)", 'Singleline') | ForEach-Object {
    $url = $_.Groups[1].Value
    $w = $_.Groups[2].Value
    if ($url -match "\.woff2(\?|$)") { $ext = ".woff2" } elseif ($url -match "\.woff(\?|$)") { $ext = ".woff" } else { $ext = "" }
    if ($ext -ne "") {
        $out = Join-Path $outDir "Cinzel-$w$ext"
        Write-Host "Downloading $url -> $out"
        Invoke-WebRequest $url -OutFile $out -UseBasicParsing
    }
}

Write-Host "Done. Check the files in public/fonts/. If any weight is missing, try opening the CSS URL in a browser to inspect available weights."
