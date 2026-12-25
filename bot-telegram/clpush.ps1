param(
  [switch]$Force,
  [switch]$Open,
  [switch]$Confirm
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $root

function Write-Step($msg) { Write-Host "[clpush] $msg" -ForegroundColor Cyan }
function Write-Ok($msg) { Write-Host "[ok] $msg" -ForegroundColor Green }
function Write-Warn($msg) { Write-Host "[warn] $msg" -ForegroundColor Yellow }

if (-not (Get-Command clasp -ErrorAction SilentlyContinue)) {
  throw "clasp belum terpasang. Install: npm i -g @google/clasp"
}

$claspFile = Join-Path $root ".clasp.json"
if (-not (Test-Path -LiteralPath $claspFile)) {
  throw ".clasp.json tidak ditemukan di $root"
}

$clasp = Get-Content -LiteralPath $claspFile -Raw | ConvertFrom-Json
$scriptId = [string]$clasp.scriptId
if ([string]::IsNullOrWhiteSpace($scriptId)) {
  throw "scriptId kosong di .clasp.json"
}

Write-Step "Project: $root"
Write-Step "Script ID: $scriptId"

# Cek login clasp
$loginOk = $true
try {
  $who = (& clasp show-authorized-user 2>&1 | Out-String).Trim()
  if ($LASTEXITCODE -ne 0 -or $who -match "not logged in|No credentials") { $loginOk = $false }
  else { Write-Ok "clasp login: $who" }
} catch {
  $loginOk = $false
}

if (-not $loginOk) {
  Write-Warn "clasp belum login. Membuka proses login..."
  & clasp login
  if ($LASTEXITCODE -ne 0) { throw "clasp login gagal." }
}

# Tampilkan status file yang akan dipush
Write-Step "Mengecek file..."
& clasp status
if ($LASTEXITCODE -ne 0) {
  Write-Warn "clasp status gagal (lanjut push tetap dicoba)."
}

# Default: langsung push (tanpa prompt). Pakai -Confirm bila ingin konfirmasi.
if ($Confirm -and -not $Force) {
  $answer = Read-Host "Push ke Apps Script ID ini? (y/N)"
  if ($answer -notin @("y", "Y", "yes", "YES")) {
    Write-Warn "Dibatalkan."
    exit 0
  }
}

Write-Step "Push ke Apps Script..."
& clasp push -f
if ($LASTEXITCODE -ne 0) { throw "clasp push gagal." }

Write-Ok "Push selesai."
Write-Host "Langkah berikutnya di Apps Script editor:" -ForegroundColor Gray
Write-Host "  1. Isi Script Properties: TELEGRAM_BOT_TOKEN, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_URL (opsional: WEBHOOK_SECRET, WEBAPP_URL)" -ForegroundColor Gray
Write-Host "  2. Deploy Web App (Execute as Me, Who has access: Anyone)" -ForegroundColor Gray
Write-Host "  3. Jalankan setupDiagnose() lalu setupSetWebhook()" -ForegroundColor Gray
Write-Host "  4. Promo/admin/broadcast dikelola dari DB (web admin / menu bot), bukan hardcode di script." -ForegroundColor Gray

if ($Open) {
  Write-Step "Membuka Apps Script editor..."
  & clasp open
}
