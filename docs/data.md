# Results and Data Folder

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser.
```

(data-what)=
## What it does

Every finished result is a small folder of plain files in your data folder. Library, Compare, Runs, projects and reports all work with these files. You can read them with any program, copy them, and give them to others.

(data-example)=
## An example

1. Run SLy4 in [Neutron Stars](stars.md).
1. Open **Library**, type `SLy4 M_max>2` in the search field, and tick the result.
1. Press **Compare with observations** and read which measurements the curve meets.
1. Read the equation of state in Python as shown [below](#data-read).

**Check your numbers: SLy4**

| Quantity | Name in results | SLy4 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.051 |
| $R\ (\mathrm{max})$ | `R@max` | 9.98 |
| $n_{c}\ (\mathrm{max})$ | `nc@max` | 1.206 |
| $R\ (1.4)$ | `R@1.4` | 11.69 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 299 |
| $I\ (1.4)$ | `I@1.4` | 1.368 |

(data-library)=
## Library

The library lists everything that is calculated in your data folder.

- The search field takes words and conditions. Words look at the name, family, settings and paper key. Conditions compare numbers, for example `K0<240`, `L=40..60` or `M_max>2`.
- **Calculated** shows one kind of matter. A click on a heading sorts the table.
- **Only the newest of equal calculations** hides older results with the same model and options.
- Tick results and press **Draw** to see them on their screen, or **Compare with observations**.
- The table can be saved as `.dat` or CSV. Up to 200 rows are shown until you ask for all.
- The words older physics stand at a result that was made before a change in the physics of NEUSTARS. Calculate it again.

(data-compare)=
## Compare

This screen puts up to 200 results against the observations chosen in [Observational Constraints](sky.md), or against all. Each pair has one answer:

| Answer | Meaning |
| --- | --- |
| in | the curve passes through the published interval or the 68 % contour |
| near | it passes only through the 95 % or 99 % contour |
| out | it passes through none of them |
| – | the two cannot be compared; the text says why |

This is not a probability, and the observations are not weighed. The table can be saved as CSV.

(data-projects)=
## Projects

A project keeps the chosen models, options, results and figures of all screens under a name. You save and open it on [Start](start.md). It names its results but does not copy them, so the data folder must stay with it. **Update** saves the present work under the same name. Deleting a project does not delete results, and its file is kept in `projects/.deleted`.

(data-report)=
## Report

Below the results of each screen is **Report**. Type a title and, if you wish, a text.

- **Save as PDF** prints the settings, the table, the three figures, the comparison with the observations chosen in Observational Constraints, the notes and the references. The print window of the browser opens; choose there to save as PDF.
- **Save LaTeX folder** writes a folder into `exports` with `report.tex`, `references.bib`, the curves as numbers, and copies of the results.
- A report holds at most 200 results.

(data-runs)=
## Runs

- The table shows each run with its start, state and time. **Open** shows its results on their screen, and **Cancel** stops it. Finished models of a cancelled run stay.
- Several runs can wait at the same time. The oldest one goes first.

(data-folder)=
## What is in the data folder

| Folder | Content |
| --- | --- |
| `results` | all results, by kind of matter, family and model |
| `my models` | your own models |
| `compose` | the CompOSE tables that you opened |
| `projects` | saved projects, one file each |
| `exports` | reports, and the figures and files of the command line |

A result has a path like this:

```text
results/neutron_star/SHF/SLy4/npe_HZD-NV/<key>_<run>/
```

| File | Content |
| --- | --- |
| `result.json` | model, options, all numbers with units, notes and status |
| `eos.dat` | the equation of state with its crust |
| `beta.dat` | the core in beta equilibrium |
| `fields.dat` | meson fields and effective masses |
| `sequence.dat` | one line for each star |
| `dm_eos.dat` | the equation of state of dark matter, if there is a second fluid |
| `curves.dat` | energies and pressures of nuclear matter |
| `asymmetric.dat` | the same at the values of $\delta$ that you asked for |
| `references.bib` | the papers to cite |
| `files.json` | the size and checksum of each file |

Nothing is overwritten. **Calculate again** adds a newer result beside the old one.

(data-read)=
## Reading the files

The lines at the top of each `.dat` file begin with `#` and give the names of the columns and their units. In Python:

```python
import json, numpy
n, *rest = numpy.loadtxt("eos.dat").T
print(json.load(open("result.json"))["scalars"]["M@max"])
```

In gnuplot, mass against radius:

```text
plot "sequence.dat" using 2:1 with lines
```

A figure saved as `.dat` has one block for each curve, with two empty lines between them. gnuplot reads the first one with `index 0`.

In `result.json`, `R@1.4` is the radius of the star of 1.4 M☉ and `R@max` that of the heaviest star.

(data-move)=
## Moving and sharing

- Use **Move everything there** in [Settings](start.md) to move the folder. If you moved it by hand, choose it there with **Open this folder**.
- To share everything, copy the whole folder. Others choose it at their first start or in Settings.
- To share one result, copy its folder. To share one of your models, use **Export** in [My Models](mymodels.md).
- If the folder is on a disk that is not connected, NEUSTARS waits for it. It never makes a new, empty folder in its place.

(data-limits)=
## Limits

- One data folder is used at a time.
- A folder made by a newer NEUSTARS is not opened by an older one.
- Do not change files inside a result. NEUSTARS compares them with their checksums and then calls the result damaged.

(data-references)=
## References

Each result has its own `references.bib`. A report joins those of all its results.
