$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
$aws = 'C:\Program Files\Amazon\AWSCLIV2\aws.exe'
npm run build
if ($LASTEXITCODE) { throw 'Frontend build failed.' }
& $aws s3 sync dist s3://accordretail-io-www --profile dental --only-show-errors
if ($LASTEXITCODE) { throw 'Upload failed.' }
& $aws cloudfront create-invalidation --profile dental --distribution-id EAR7IC5PBDZ62 --paths '/*'
if ($LASTEXITCODE) { throw 'Cache refresh failed.' }
