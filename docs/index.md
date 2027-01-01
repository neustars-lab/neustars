# NEUSTARS

**N**uclear **E**quations, **U**nified **S**tructure, **T**ides **A**nd **R**elativistic **S**olver

![Schematic neutron star: crust, outer core and inner core](_static/neutron-star.svg)

*Schematic, not to scale.*

NEUSTARS takes a model of the forces between nucleons and calculates the equation of state of dense matter. From that it
builds neutron stars: their masses, radii, tidal deformabilities and oscillations. Hyperons, dark matter and a finite
temperature can be added. Use it in a terminal, in your own Python programs, or on screens in your browser.

```bash
python3 -m pip install neustars
neustars run ns NL3 IOPB DD2 --plot MR
```

**Cite the original sources.** If you use a model, an equation of state or a data set, please cite the original paper, not only NEUSTARS.
The models and data are the work of their authors and are given here as they are. We take no responsibility for their
correctness, or for results and decisions that come from their use.

- New here? Begin with [Installation](install.md) and then [First Steps in Python](python.md).
- For the terminal and shell scripts: [Command Line and Python](terminal.md).
- For the physics: [Structure of the Models](structure.md), [Equations](equations.md) and [Quantities](quantities.md).

```{toctree}
:caption: Begin
:hidden:

install
python
terminal
start
```

```{toctree}
:caption: Calculate
:hidden:

matter
stars
dark
hot
waves
```

```{toctree}
:caption: Models
:hidden:

structure
mymodels
compose
```

```{toctree}
:caption: Results
:hidden:

data
sky
problems
```

```{toctree}
:caption: Reference
:hidden:

physics
equations
quantities
credits
changes
licence
```
