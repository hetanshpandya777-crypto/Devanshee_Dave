# Publish the site: build locally (to catch errors), commit everything, push. GitHub Actions deploys to Pages.
# Usage:  npm run publish -- "What changed"     or     .\publish.ps1 "What changed"
param([string]$Message = "Update site")
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
npm run build
if ($LASTEXITCODE -ne 0) { Write-Error "Build failed; nothing was published."; exit 1 }
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -eq 0) { Write-Host "Nothing changed; nothing to publish."; exit 0 }
git commit -m $Message
git push origin main
Write-Host "Pushed. GitHub Actions is deploying: https://github.com/hetanshpandya777-crypto/Devanshee_Dave/actions"
