# CI-körningar (GitHub Actions)

## Varför

Tester körs automatiskt vid varje `git push` via GitHub Actions. Kodtäckning kan samlas in och laddas upp som artifact.

## Så här gör du

1. Säkerställ att repot innehåller workflow-filen: `.github/workflows/ci.yml` (se denna repo).
2. Pusha till GitHub (`main` eller valfri branch).
3. Öppna fliken **Actions** i GitHub-repot.
4. Klicka in på senaste körningen – **kopiera sidans URL** och lägg länken i README under avsnittet “CI/CD” eller i inlämningsportalen.

## Tips

- Om backend är krånglig i CI: mocka HTTP-anrop i E2E med `cy.intercept()`.
- Ladda upp `coverage/` som artifact (ingår i workflow-exemplet).
- Du kan sätta status-badge överst i README när allt fungerar:

```md
![CI](https://github.com/<USER>/<REPO>/actions/workflows/ci.yml/badge.svg)
```

Ersätt `<USER>` och `<REPO>` med dina värden.
