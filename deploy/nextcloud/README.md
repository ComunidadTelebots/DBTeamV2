Nextcloud (official) — Docker Compose

This directory contains a minimal Docker Compose setup to run the official Nextcloud image with a MariaDB backend for local testing.

Files:
- `docker-compose.yml` — Nextcloud + MariaDB, exposes Nextcloud on host port `8085`.

Quick start (requires Docker and Docker Compose):

1. From the repository root, run:

```powershell
cd deploy\nextcloud
docker compose up -d
```

2. Open http://localhost:8085 and follow the web installer. Use the following DB settings when prompted:
- Database user: `nextcloud`
- Database password: `nextcloud`
- Database name: `nextcloud`
- Database host: `db`

Notes:
- Change `MYSQL_ROOT_PASSWORD` and `MYSQL_PASSWORD` in `docker-compose.yml` for production.
- Volumes `nc-db` and `nc-data` persist DB and Nextcloud data.
- If port `8085` conflicts, edit `docker-compose.yml` `ports` mapping.

### Existing MariaDB 10.5 volumes

Stop Nextcloud before the database upgrade. Back up Nextcloud's configuration and data, keep a copy of the stopped `nc-db` volume, and make a logical dump of the application database while MariaDB 10.5 is still available.

Use a separate Compose project and a copy of the database volume to rehearse the upgrade. Start the new database with `docker compose up -d --no-deps db`, then run `docker compose exec db mariadb-upgrade --user=root --password`. Check that the application account can read and write and that Nextcloud works with the upgraded copy before switching over. Keep the original data for rollback and pair it with the original database image.

You can also restore the logical dump to a fresh MariaDB 10.11 volume. Restore the application database only and recreate its user and grants on the new server.

See the [MariaDB major-version upgrade guide](https://mariadb.com/docs/server/server-management/install-and-upgrade-mariadb/upgrading/upgrading-between-major-mariadb-versions).
