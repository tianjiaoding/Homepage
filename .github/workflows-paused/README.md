# Paused workflows

GitHub only runs workflows found in `.github/workflows/`, so the ones here are inactive.
To resume one, move it back, for example:

    git mv .github/workflows-paused/prettier.yml .github/workflows/

Still active: `deploy.yml` (publishes the site), `broken-links-site.yml` (checks internal
links after a deploy) and `upgrade-check.yml` (al-folio upgrade audit).
