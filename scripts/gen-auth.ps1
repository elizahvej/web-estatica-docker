# Genera usuario 'admin' con contraseña 'password123' usando Docker
docker run --rm httpd:alpine htpasswd -nbB admin password123 | Out-File -Encoding ascii nginx/.htpasswd
Write-Host "Archivo nginx/.htpasswd generado correctamente."
