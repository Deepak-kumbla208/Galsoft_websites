# Galsoft main

The website https://galsofttech.com: plain HTML, CSS and JavaScript, with no build step. Open a page in the browser to see it.

| Files | What |
|---|---|
| `*.html` | The pages. The header and footer are repeated in every page, so change them in all of them |
| `assets/` | Images, product PDFs, styles, scripts and fonts |
| `contact.php`, `career.php`, `product-form.php` | Send the three forms to info@galsofttech.com. They work on the live hosting only |
| `.htaccess` | Redirects, caching and security headers on the live hosting |

## Record every change

Work on a branch, not on `main`. In the same branch, add a line to `CHANGELOG.md` with the date, what changed and *Live: not yet*. When it is
uploaded to the live website, replace "not yet" with the date.

## Test link for the team

https://deepak-kumbla208.github.io/Galsoft_websites/Galsoft-main/ shows the latest `main` and rebuilds after every change to this
folder. It is a copy made by `.github/test-links/galsoft-main.mjs`: kept out of search results, without Google Analytics, and its forms
send nothing. The live website changes only when the files are uploaded to its hosting.
