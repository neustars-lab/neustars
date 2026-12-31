# NEUSTARS

**N**uclear **E**quations, **U**nified **S**tructure, **T**ides **A**nd **R**elativistic **S**olver

NEUSTARS takes a model of the forces between nucleons and calculates the equation of state of dense matter. From that it
builds neutron stars: their masses, radii, tidal deformabilities and oscillations. Hyperons, dark matter and a finite
temperature can be added.

The manual is at [neustars.readthedocs.io](https://neustars.readthedocs.io).

It needs Python 3.12 or newer, and runs on Macs with Apple silicon (macOS 14 or newer) and on Linux with an Intel or AMD
processor (Ubuntu 20.04 or newer).

## Install

```bash
python3 -m pip install neustars
```

## Use

```bash
neustars run ns NL3 IOPB DD2 --plot MR --save mr.pdf
```

Files of `--out` and `--save` are written into `~/neustars/exports`, unless you give a full path.
On Linux, figures are saved as SVG: write `mr.svg`.

```python
import neustars

r = neustars.run("ns", "NL3")
print(r["M@max"], r.table("sequence")["R"])
```

`neustars serve` prints the address of the screens, for a browser on the same computer. `neustars --help`
shows all commands. Results are plain `.dat` and `.json` files in `~/neustars`; `neustars folder PATH` chooses another folder.

## Licence and citation

**Cite the original sources.** If you use a model, an equation of state or a data set, please cite the original paper, not only NEUSTARS.
The models and data are the work of their authors and are given here as they are. We take no responsibility for their
correctness, or for results and decisions that come from their use.

NEUSTARS is free for research and teaching. It may not be sold, changed or passed on; see `LICENSE.txt`. Please name NEUSTARS
with its version, and cite the papers of the models and observations that you use. Every result comes with their BibTeX entries.
