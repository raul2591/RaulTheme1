# Instalare RaulTheme pentru Spotify (Spicetify)
$ErrorActionPreference = "Stop"

# Fisierele din GitHub
$base = "https://raw.githubusercontent.com/raul2591/RaulTheme1/main"

if (-not (Get-Command spicetify -ErrorAction SilentlyContinue)) {
    Write-Host "Instalez Spicetify..."
    Invoke-WebRequest -UseBasicParsing https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | Invoke-Expression
    $env:Path += ";$env:LOCALAPPDATA\spicetify"
}

$theme = "$env:APPDATA\spicetify\Themes\RaulTheme"
$ext = "$env:APPDATA\spicetify\Extensions"
New-Item -ItemType Directory -Force -Path $theme, $ext | Out-Null

Write-Host "Descarc tema..."
foreach ($f in "color.ini", "user.css") {
    Invoke-WebRequest -UseBasicParsing "$base/$f" -OutFile "$theme\$f"
}
foreach ($f in "raulLyrics.js", "raulSettings.js") {
    Invoke-WebRequest -UseBasicParsing "$base/$f" -OutFile "$ext\$f"
}

spicetify config current_theme RaulTheme color_scheme Base inject_css 1 replace_colors 1
spicetify config extensions raulLyrics.js
spicetify config extensions raulSettings.js

spicetify backup apply
if ($LASTEXITCODE -ne 0) { spicetify restore backup apply }

if ($LASTEXITCODE -eq 0) { Write-Host "Gata! Deschide Spotify." }
else { Write-Host "Ceva nu a mers. Citeste eroarea de mai sus." }
