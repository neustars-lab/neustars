# Start

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser.
```

(start-what)=
## What it does

NEUSTARS calculates nuclear matter, neutron stars, dark matter in neutron stars, and hot matter. You choose models and options and press **Run**. Every result is kept in a folder of your choice, so nothing is calculated twice.

Everything runs on your own computer. After the installation NEUSTARS needs no internet and no account. This page is about the screens, which `neustars serve` opens in your browser. For the terminal and for Python see [Command Line and Python](terminal.md).

(start-folder)=
## Choosing the data folder

At the first start the screens ask where to save your data. The usual answer is `~/neustars`, a folder in your home folder. The command line uses this folder without asking; `neustars folder PATH` chooses another one.

- **Continue** takes the folder in the field.
- A NEUSTARS folder that you already have can be chosen too. Its results are used again.
- Do not choose a folder that iCloud, Dropbox or another service synchronises. It can move files away while NEUSTARS needs them.
- You can change the folder later in **Settings**. See [Runs and data folder](data.md).

(start-example)=
## First result in five steps

1. Open [Neutron Stars](stars.md).
1. Type `NL3` in **Find** and tick the model NL3 of the family RMF. The TAB key completes a name, and Enter chooses it.
1. Leave the options as they are and press **Run**. It takes some seconds.
1. Read the mass and the radius of the heaviest star in the tiles above the figures.
1. Under Results press **CSV** to save the numbers.

**Check your numbers: NL3 with nucleons, electrons and muons, crust HZD-NV**

| Quantity | Name in results | NL3 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.774 |
| $R\ (\mathrm{max})$ | `R@max` | 13.33 |
| $R\ (1.4)$ | `R@1.4` | 14.79 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 1276 |

(start-options)=
## The start page

NEUSTARS opens with this page. It says what the program does and leads to each calculation. The upper row of the menu has six parts, and the row below it shows the screens of the open part.

- **Choose a model** opens [Neutron Stars](stars.md), **Add my model** opens [My Models](mymodels.md), and **Open a CompOSE table** opens [CompOSE](compose.md).
- The six boxes under **What you can calculate** open their screens. The symbols in them are quantities you get or use there.
- **Open last work** brings back the models, options, results and figures that were open last. They are kept about two seconds after each change, and only for the data folder in use.
- A ready example fills in models and options, opens its screen and starts to calculate.
- **Save project** keeps the present work of all screens under a name. See [Projects](#data-projects).

(start-everywhere)=
## On every screen

- Rest the mouse on a symbol to see what it is. With the keyboard, press `F1` or `?` on it. `Escape` closes the card.
- The switch at the top changes between light, dark and the setting of your computer.

(start-settings)=
## Settings

- **Move everything there** copies your data to a new folder, compares every file, and only then uses the new folder. You are asked before the old copy is deleted.
- **Open this folder** changes to another NEUSTARS folder. Nothing is copied.
- The screen also shows how much space each part of the folder takes and how much is free.

(start-limits)=
## Limits

- One calculation uses at most the number of processors minus two.
- If you stop NEUSTARS while calculations run, the models that have finished keep their results.
- Runs that were cut off go on when you open NEUSTARS again. A model that was being calculated then starts from its beginning.
- NEUSTARS is made for one person on one computer. Its page can be opened only with the address made at each start.

(start-references)=
## References

Cite the papers of the models that you use. Each result has them in `references.bib`. Most parameter sets come from this collection:

- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)
