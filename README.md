# Two Bowls

Two Bowls helps an animal rescue plan a sponsor match and show each supporter what their gift would unlock. All gifts and sponsor funds are simulated. The app runs entirely in the browser. It never connects to a payment provider or collects donor data.

![Simulated donor offer](Gift.jpg)

## Try a small campaign

[Open the live demo](https://dinhkhang199.github.io/two-bowls/) or download the self-contained [HTML file](index.html). No account, server or installation is needed.

1. Open **index.html** in a modern browser. Choose **Sponsor plan**.
2. Set the gift to RM 20 and the reserve to RM 20. Select **Use plan & reset gifts**.
3. Record two demo gifts. Only the first receives a matching RM 20. The ledger shows RM 60 in total, with no reserve left. Export the CSV to reconcile the amounts.

![Sponsor reserve planner](Budget.jpg)

## Check a sponsor decision

For 320 one-time donors and 480 repeat donors, a RM 20 gift and RM 300 reserve give 15 complete matches. The estimated chance of more than 15 gifts is 41.7%. At RM 400, the same audience has an estimated 8.1% chance of exceeding the 20 available matches. Raising a reserve only changes what the sponsor could cover. It does not promise more donations.

## Evidence and limits

The [notebook](Evidence.ipynb) reproduces the response estimates, compares three models across five folds and independently computes the reserve distribution. It includes aggregate sufficient statistics from two arms of [Karlan and List's direct-mail study](https://doi.org/10.1257/aer.97.5.1774). The study does not establish how Malaysian online donors would respond. Pilot with local, consenting donors before relying on these estimates.

The chart uses a beta-binomial response model. It holds responses constant after exhaustion and ignores price elasticity. One fixed gift per invitation and full matching slots keep spending within the available pool. A local simulation cannot prevent fraud. Real deployment would require a verified rescue, a funded sponsor, server-side reconciliation and a separate payment system.

## Reproduce

- **Notebook** — Run all cells in Python 3. The default path runs offline using only the standard library. The optional data audit uses pandas and a pinned source file.
- **Tests** — Run `node checks.cjs` to exercise forecast boundaries, empty reserves, limits and duplicate events.
- **Build** — Run `node build.cjs`. This generates the self-contained HTML from view.html, model.js and panels.js without external packages. Tested with Node 26.

## Credits

OpenAI Codex created and tested the prototype, artwork and analysis for @dinhkhang199. The rescue is fictional. No live PetFinder.my data was used.

## Licensing

The original software, including the code cells in the notebook, is available under the [MIT License](LICENSE). The written documentation, including notebook prose, is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit **Two Bowls by @dinhkhang199**, link to the license and indicate changes. The underlying study and its data remain subject to their own terms. This repository includes only aggregate counts.
