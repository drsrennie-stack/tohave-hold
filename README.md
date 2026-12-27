# To Have & Hold website

A plain HTML site for To Have & Hold Event Decor. It runs on GitHub Pages at no cost and needs no build step.

| File | What it does |
|---|---|
| `index.html` | Home page |
| `rentals.html` | Every rental, with photos and prices |
| `catalog.js` | Keeps the rentals page in step with the Booqable store |
| `bundle-designer.html` | Builds a set of pieces around a budget |
| `appointments.html` | Writes an appointment request as a text or email |
| `privacy-policy.html`, `terms-of-use.html`, `accessibility-statement.html` | Policies |
| `site.css` | Colors, type and layout for every page |
| `images/`, `fonts/` | Pictures and fonts |
| `reservations.html`, `rentals-catalog.html`, `event-inquiry.html`, `consultation-contact.html`, `404-not-found.html` | Forward old addresses to the new pages |
| `archive/` | Files from the old Kajabi site, not used |

## Changing rentals

Change them in Booqable, not here. Prices, names, photos, new pieces and removed pieces show up on the rentals page the next time someone opens it. A saved copy (December 27, 2026) shows if the store can't be reached. The photos on the home page don't change on their own.

A new piece is sorted by the words in its name. If it lands under the wrong heading, edit the `GUESS` list in `catalog.js`.

## Contact details

The phone and email appear in every page footer or in `appointments.html`, `accessibility-statement.html`, `privacy-policy.html`, `terms-of-use.html` and the business details near the top of `index.html`.

## Using tohaveholddecor.com

1. In the GitHub repository, open Settings, then Pages, and enter `www.tohaveholddecor.com` as the custom domain.
2. In IONOS, point `www` to `drsrennie-stack.github.io` and the bare domain to GitHub's addresses. Leave the MX and other mail records alone, so email keeps working.
3. Replace `https://drsrennie-stack.github.io/tohave-hold/` with the new address in the page headers.
