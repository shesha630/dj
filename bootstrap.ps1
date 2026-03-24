param(
  [switch]$StartAutomation,
  [switch]$SkipDbCheck,
  [string]$DbHost = "localhost",
  [int]$DbPort = 3306,
  [string]$DbUser = "root",
  [string]$DbPassword = "password",
  [string]$DbName = "dj_booking"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $root "backend"
$frontendPath = Join-Path $root "frontend"
$automationPath = Join-Path $root "automation"
$schemaPath = Join-Path $root "database\\schema.sql"

function Write-Step($message) {
  Write-Host "`n==> $message" -ForegroundColor Cyan
}

function Assert-Path($path, $name) {
  if (-not (Test-Path $path)) {
    throw "$name not found at: $path"
  }
}

function Ensure-NodeTools {
  Write-Step "Checking Node.js and npm"
  $null = Get-Command node -ErrorAction Stop
  $null = Get-Command npm -ErrorAction Stop
  Write-Host "Node and npm found." -ForegroundColor Green
}

function Ensure-NpmInstall($path) {
  $nodeModules = Join-Path $path "node_modules"
  if (-not (Test-Path $nodeModules)) {
    Write-Step "Installing dependencies in $path"
    npm install --prefix "$path"
  }
}

function Test-MySqlCli {
  try {
    $null = Get-Command mysql -ErrorAction Stop
    return $true
  } catch {
    return $false
  }
}

function Invoke-DbCheckAndInit {
  if ($SkipDbCheck) {
    Write-Step "Skipping database check (requested)"
    return
  }

  Write-Step "Checking database connectivity and schema"
  if (-not (Test-MySqlCli)) {
    Write-Warning "MySQL CLI (mysql) not found in PATH. Skipping DB check. Use -SkipDbCheck to silence this warning."
    return
  }

  $baseArgs = @("-h", $DbHost, "-P", "$DbPort", "-u", $DbUser, "-p$DbPassword")

  try {
    & mysql @baseArgs -e "CREATE DATABASE IF NOT EXISTS $DbName;" | Out-Null
    $tableCount = & mysql @baseArgs -D $DbName -N -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='$DbName' AND table_name='users';"

    if ([int]($tableCount.Trim()) -eq 0) {
      Write-Step "Schema not detected. Importing database/schema.sql"
      & mysql @baseArgs $DbName -e "source $schemaPath" | Out-Null
      Write-Host "Schema imported successfully." -ForegroundColor Green
    } else {
      Write-Host "Schema already exists. DB check passed." -ForegroundColor Green
    }
  } catch {
    Write-Warning "DB check/import failed: $($_.Exception.Message)"
    Write-Warning "Backend and frontend will still be started."
  }
}

function Start-ServiceTerminal($title, $path, $command) {
  Write-Step "Starting $title"
  Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$path'; $command"
  ) | Out-Null
}

Assert-Path $backendPath "backend folder"
Assert-Path $frontendPath "frontend folder"
Assert-Path $schemaPath "database schema file"
if ($StartAutomation) { Assert-Path $automationPath "automation folder" }

Ensure-NodeTools
Ensure-NpmInstall $backendPath
Ensure-NpmInstall $frontendPath
if ($StartAutomation) { Ensure-NpmInstall $automationPath }

Invoke-DbCheckAndInit

Start-ServiceTerminal "Backend API" $backendPath "npm run dev"
Start-ServiceTerminal "Frontend App" $frontendPath "npm run dev"

if ($StartAutomation) {
  Start-ServiceTerminal "Playwright Automation" $automationPath "npx playwright install chromium; npm test"
}

Write-Host "`nBootstrap complete." -ForegroundColor Green
Write-Host "Backend: http://localhost:5000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Yellow
if ($StartAutomation) {
  Write-Host "Playwright report command: npm run test:report (in automation folder)" -ForegroundColor Yellow
}
