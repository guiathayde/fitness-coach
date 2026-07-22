# deploy.ps1 — monta a pasta public/ e publica o FORJA no Firebase Hosting
# Uso: .\deploy.ps1  (requer Firebase CLI logado)
$root = $PSScriptRoot
$pub = Join-Path $root 'public'

New-Item -ItemType Directory -Force $pub | Out-Null
New-Item -ItemType Directory -Force (Join-Path $pub 'icons') | Out-Null

Copy-Item (Join-Path $root 'prototipo-app.html') (Join-Path $pub 'index.html') -Force
Copy-Item (Join-Path $root 'prototipo-app.html') (Join-Path $pub 'prototipo-app.html') -Force
Copy-Item (Join-Path $root 'manifest.webmanifest') (Join-Path $pub 'manifest.webmanifest') -Force
Copy-Item (Join-Path $root 'sw.js') (Join-Path $pub 'sw.js') -Force
Copy-Item (Join-Path $root 'icons\*') (Join-Path $pub 'icons\') -Force

firebase deploy --only hosting --project guiathayde-dev
