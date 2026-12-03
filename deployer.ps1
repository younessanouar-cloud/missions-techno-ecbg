# Publie le site sur GitHub Pages (copie app/ -> docs/, commit, push).
# Usage : powershell -ExecutionPolicy Bypass -File deployer.ps1
$ErrorActionPreference = 'Stop'
$racine = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $racine

# 1. Synchroniser la copie publiee
if (Test-Path (Join-Path $racine 'docs')) { Remove-Item -Recurse -Force (Join-Path $racine 'docs') }
Copy-Item -Recurse (Join-Path $racine 'app') (Join-Path $racine 'docs')

# 2. Commiter et pousser
git add -A
$diff = git status --porcelain
if ($diff) {
    git -c user.name="Youness ANOUAR" -c user.email="younessanouar-cloud@users.noreply.github.com" commit -m "Mise a jour du site (sync app -> docs)"
    git push origin main
    Write-Host "Publie : https://younessanouar-cloud.github.io/missions-techno-ecbg/"
} else {
    Write-Host "Aucune modification a publier."
}
