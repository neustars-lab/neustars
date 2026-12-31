# CompOSE

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser.
```

(compose-what)=
## What it does

[CompOSE](https://compose.obspm.fr) is a public collection of equations of state. This screen holds a copy of its list, with 161 tables. You save the table that you want from the website and open it here. It then stands with the other models in Neutron stars and Dark matter stars.

NEUSTARS itself downloads nothing from CompOSE, because the site closes its list and files to programs.

(compose-example)=
## An example

1. Open **CompOSE** and type `SLy4` in **Find a table**.
1. Press **Details** and compare the values with what you look for.
1. Press the button that opens the page of the table on CompOSE. Your browser shows it.
1. There, save the file `eos.zip`.
1. Back in NEUSTARS, press **Open the saved eos.zip** and choose the file.
1. NEUSTARS checks it and shows what it found. Press **Keep this table**.
1. Open [Neutron Stars](stars.md), look for the table in the family CompOSE, and press **Run**.

This example has no expected numbers, because the table is not part of NEUSTARS. Compare your result with the maximum mass and radius that the screen shows from CompOSE.

(compose-options)=
## Options

- **Find a table** looks at name, particles and method. **Particles** and **Method** show one kind.
- Limits for $M_{\max}$ and $R_{1.4}$ leave only the tables with such values on their CompOSE page.
- **Only tables in my folder** shows what you have saved.
- **Delete** removes a table from your folder. Its results stay.
- **Replace the old one** appears if you open another version of a table that you have.

(compose-new)=
## A table that is not in the list

Open **A table that is not in the list** and copy from its page: the number at the end of the address, for example 184, its name, the title of its paper, the DOI or arXiv number, the year, and, if you wish, $M_{\max}$ and $R_{1.4}$. Then open its `eos.zip` as above.

(compose-hot)=
## Tables of hot matter

Such a table has many temperatures and charge fractions. Choose one of its temperatures. NEUSTARS then makes beta equilibrium without neutrinos. If the table holds no leptons, electrons are added, but no muons.

(compose-checks)=
## What is checked

- The file must hold the parts of a CompOSE table, complete and readable.
- The table must reach the densities of a neutron star and must not be pure neutron matter.
- For hot tables, the pressure must follow from the free energy.
- Each kept file has a checksum. If it changes on the disk, it is not used.

(compose-limits)=
## Limits

- These tables hold star matter only. They run in Neutron stars and Dark matter stars, not in Nuclear matter or Hot matter.
- One file may have at most 1000 MB.
- This part was tested with files made for the tests, not yet with a file from the real website.

(compose-references)=
## How to cite

Cite the paper of the table, CompOSE itself, and its manual (arXiv:2203.03209). All of them are in `references.bib` of each result.

- Oertel, Hempel, Klähn et al., Rev.Mod.Phys. 89 015007 (2017): [Equations of state for supernovae and compact stars](https://doi.org/10.1103/RevModPhys.89.015007)
