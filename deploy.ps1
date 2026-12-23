# Publishes the portfolio: commits and pushes. Vercel then deploys by itself.
param([string]$Message = "Update portfolio")
Set-Location $PSScriptRoot
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) { git commit -m $Message; if ($LASTEXITCODE -ne 0) { exit 1 } }
git push -u origin main
if ($LASTEXITCODE -ne 0) { Write-Host "Push failed, so nothing was published."; exit 1 }
Write-Host "Pushed. Live in about a minute: https://eyadhassan-cv.vercel.app/"
