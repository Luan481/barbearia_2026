#!/bin/sh
# Backup periódico do banco (RNF07).
# Gera um dump compactado em /backups a cada BACKUP_INTERVAL_SECONDS
# e apaga os arquivos com mais de BACKUP_RETENTION_DAYS dias.
set -u

INTERVALO="${BACKUP_INTERVAL_SECONDS:-86400}"
RETENCAO="${BACKUP_RETENTION_DAYS:-7}"

while true; do
    ARQUIVO="/backups/${PGDATABASE}_$(date +%Y-%m-%d_%H-%M-%S).sql.gz"

    if pg_dump --no-owner --clean --if-exists | gzip > "$ARQUIVO"; then
        echo "[backup] gerado: $ARQUIVO"
    else
        echo "[backup] ERRO ao gerar $ARQUIVO" >&2
        rm -f "$ARQUIVO"
    fi

    find /backups -name "*.sql.gz" -type f -mtime "+$RETENCAO" -delete

    sleep "$INTERVALO"
done
