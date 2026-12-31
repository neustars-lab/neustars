# Command Line and Python

(terminal-what)=
## What it does

Everything that the screens calculate can also be calculated from a terminal, a shell script or your own Python program. The numbers, the names of the models and the data folder are the same, so a result of a script is there in [Library](data.md) too.

The command `neustars` comes with the pip package. This switches on the TAB key, once, in a terminal:

```bash
echo 'eval "$(neustars completion zsh)"' >> ~/.zshrc
```

Then open a new terminal window. `neustars run ns NL` and TAB shows every model that begins like this.

(terminal-example)=
## An example

```bash
neustars run ns NL3 IOPB DD2
```

This calculates neutron stars of three models at the same time and prints a table with the folder of each result.

**Check your numbers: NL3**

| Quantity | Name in results | NL3 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.774 |
| $R\ (\mathrm{max})$ | `R@max` | 13.33 |
| $R\ (1.4)$ | `R@1.4` | 14.79 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 1276 |

(terminal-options)=
## Commands and options

| Command | What it does |
| --- | --- |
| `neustars run ns NL3 DD2` | calculates; the systems are `nm`, `ns`, `dm` and `hot` |
| `neustars stored --system ns` | what is calculated already, without a new calculation |
| `neustars models NL3` | names and IDs; with `--family RMF`, `--system hot` or `--where 'K0<240 L=40..60'` fewer |
| `neustars info NL3` | parameters and papers of a model |
| `neustars quantities ns` | every number that a result can hold, with its unit |
| `neustars observables` | the measurements |
| `neustars python my.py` | runs a Python program of yours |
| `neustars folder` | the data folder |

What can follow `neustars run`:

| Option | Meaning |
| --- | --- |
| `--all`, `--family RMF`, `--from names.txt` | every model that the system allows, all of a family, or those in a file |
| `--crust SLy`, `--matter Y`, `--modes`, `--T 20`, `--S 2` | the usual options of the screens |
| `--set NAME=VALUES` | any option with one value, several (`5,10,20`) or a range with its step (`0:0.1:0.02`); more than one `--set` gives every combination |
| `--cores 8` | how many models run at the same time |
| `--recompute` | does not use a stored result |
| `--quiet` | no messages, only the results |

What can follow `neustars run` and `neustars stored`:

| Option | Meaning |
| --- | --- |
| `--show M@max,R@1.4`, `--show all` | the numbers in the table |
| `--where 'M@max>2 R@1.4=11..13'` | only the results that fulfil every condition |
| `--allowed 'J0740,GW170817 tidal'` | only those that these measurements do not exclude |
| `--sort -M@max`, `--top 10` | the largest first (without the minus: the smallest), and only ten |
| `--compare`, `--to NL3` | side by side, with the difference from the first one or from NL3 in percent |
| `--observables`, `--only tidal` | against the measurements of [Observational Constraints](sky.md), all or some |
| `--stats` | smallest, mean, median and largest value, and whose they are |
| `--curve R,M`, `--curve eos` | the points of the curves: columns, or a whole table |
| `--plot MR`, `--save mr.pdf` | a figure as `.png`, `.pdf` or `.svg`, as the name ends; without `--save` a `.png`; also `--log xy`, `--xlim 9:15` and `--ylim 0:2.5` |
| `--format csv`, `--format json`, `--out stars.csv` | for other programs |

Files of `--out` and `--save` go into `exports` in your data folder, normally `~/neustars/exports`, whatever folder the terminal is in. The command prints the full path. A name such as `run1/mr.pdf` makes a folder there. Only a full path, such as `~/figures/mr.pdf`, goes elsewhere. A file of the same name is replaced.

Put conditions in quotes, because a shell reads < and > in its own way.

(terminal-ids)=
## Names and IDs

Every model has a name and a fixed ID, for example `RMF-060` for NL3. Both can be typed everywhere, in small letters too, and also in **Find** on the screens. An ID never changes when models are added. It has no spaces, so it is good for loops and file names.

| ID | Family |
| --- | --- |
| `RMF-060` | RMF |
| `DDRMF-006` | DD-RMF |
| `PC-006` | RMF point coupling |
| `SHF-154` | Skyrme |
| `GOGNY-002` | Gogny |
| `BHF-001`, `BHFT-001` | BHF fits, cold and hot |
| `COMPOSE-184` | CompOSE, with its number there |
| `MY-3FA9C2` | a model of your own |

When two sets share a name, NL3 is the one of SBL2024 and NL3-user the other.

(terminal-matter)=
## Nuclear Matter

```bash
neustars run nm NL3 SLy4 D1M --show n0,E0,K0,J,L,Ksym,Mstar
neustars run nm --all --cores 8 --show all --format csv --out matter.csv
neustars run nm NL3 IOPB DD2 --compare --to DD2
neustars run nm NL3 SLy4 --curve n,E_snm,E_pnm,S2 --format csv --out energies.csv
neustars run nm --family SHF --where 'K0=220..260 L=40..60' --plot J,L --save JL.png
```

Figures for `--plot`: `E`, `S2`, `Psnm` and `Ppnm`.

(terminal-stars)=
## Neutron Stars

```bash
neustars run ns NL3 IOPB DD2 --crust SLy --show M@max,R@max,R@1.4,Lambda@1.4,I@1.4,k2@1.4
neustars run ns --family DDRMF --cores 8 --observables --only J0740,GW170817
neustars run ns --all --cores 8 --allowed 'J0740 fonseca,GW170817 tidal' --sort R@1.4
neustars run ns NL3 IOPB --modes --show f_nonradial@1.4,f_radial@1.4 --plot fmode
neustars run ns DD2 --matter Y --curve sequence --format csv --out stars.csv
```

Behind the @ stands the star: `max` is the heaviest one, `1.4` and `2.0` are its mass. Figures: `MR`, `Mnc`, `MLambda`, `MI`, `Mk2`, `Mz`, `fmode`, `radial`, `Peps`, `Pn`, `cs2` and `Yp`.

(terminal-dark)=
## Dark Matter Stars

```bash
neustars run dm DD2 NL3 --set dm.kind=fermion --set dm.m=1 --set dm.C=0 --set dm.f=0:0.1:0.02 --plot dm.f,M@max
neustars run dm IOPB --set dm.kind=boson --set dm.m=0.5,1,2 --set dm.lam=10 --set dm.f=0.05 --compare
neustars run dm NL3 --set dm.kind=higgs --set dm.kF=0:0.06:0.02 --show M@max,R@1.4,Lambda@1.4
```

| Kind | Its numbers |
| --- | --- |
| `fermion` | `dm.m` in GeV, `dm.C` in fm², `dm.f` |
| `fermion_s` | `dm.m` in GeV, `dm.s` in cm²/g, `dm.f` |
| `boson` | `dm.m` in GeV, `dm.lam`, `dm.f` |
| `higgs` | `dm.kF` in GeV |
| `ndecay` | `dm.G` in fm² |

Their meaning is on the page [Dark Matter Stars](dark.md). More figures: `Rchi` and `Mchi`.

(terminal-hot)=
## Hot Matter

```bash
neustars run hot NL3 DD2 --set T=5,10,20 --plot MR --save hot.pdf
neustars run hot NL3 --set S=1,2 --show M@max,R@max,R@1.4 --stats
neustars run hot --family RMF --T 10 --cores 8 --format csv --out hot.csv
```

`--T` is a fixed temperature in MeV and `--S` a fixed entropy per baryon; give one of them. More figures: `Tn` and `Sn`.

(terminal-shell)=
## Loops in a shell script

```bash
for m in NL3 IOPB DD2; do
  for s in nm ns; do
    neustars run $s $m --quiet --format csv --out ${s}_$m.csv
  done
done
```

One command with many models is faster than a loop, because the models then run at the same time. A loop over a whole family uses the IDs:

```bash
for id in $(neustars models --family Gogny --ids); do
  neustars run ns $id --quiet --plot MR --save $id.png
done
```

Names from one command go into another one:

```bash
neustars models --where 'K0<240 L=40..60' --system ns --names | neustars run ns --from - --cores 8
```

The command ends with 0 when every model is calculated, with 1 when one of them failed, and with 2 when the request is not possible.

(terminal-python)=
## In a Python program

```python
import neustars

r = neustars.run("ns", "NL3")
print(r["M@max"], r["R@1.4"])
star = r.table("sequence")
print(star["R"], star["M"])

many = neustars.run("ns", ["NL3", "IOPB", "DD2"], cores=8)
print(many.names, many["Lambda@1.4"])

dark = {"kind": "fermion", "m": 1, "C": 0}
scan = neustars.scan("dm", ["DD2", "NL3"], {"dm.f": [0.01, 0.05, 0.1]}, dm=dark, cores=8)
print(scan["dm.f"], scan["M@max"])
open("scan.csv", "w").write(scan.csv())

good = many.where("M@max>2 R@1.4=11..13.5").sort("-M@max")
print(good.names, good.allowed("J0740 fonseca").names)
many.plot("MR", "mr.pdf")
side = many.compare("DD2")
measured = many.observables("tidal")
points = many.curve("R,M")
```

Every option has its function: `where`, `allowed`, `sort`, `compare`, `observables`, `stats`, `curve` and `plot`. The lists that they give can be handed to `pandas.DataFrame`.

- The models run in processes of their own, so you do not need `multiprocessing`.
- A model that fails does not stop the others. Its `ok` is false, `reason` says why, and its numbers are not-a-number. `many.failed` lists them.
- `neustars.stored("ns")` gives what is calculated already, and `neustars.models(family="RMF")` the names.
- `many.rows()` can be given to `pandas.DataFrame`, too.
- Files that your own program writes, also with `plot("MR", "mr.pdf")`, go where your program says.
- `r.id` is the ID of a model, `r.name` its name.

(terminal-limits)=
## Limits

- `--observables` and `--allowed` say whether a curve passes through a published region. This is not a probability. Some measurements exclude each other, so name those that you trust.
- PNG and PDF figures are drawn by the graphics of the Mac; on Linux there is only SVG. PDF and SVG stay sharp at every size. More than 30 curves are drawn alike, without a legend.
- This version needs Python 3.12 on a Mac with Apple silicon.
- `--T`, `--S` and `hot` need a model with meson fields, so not every model can be used there. `neustars models --system hot` lists those that can.

(terminal-references)=
## References

Each result has its own `references.bib`, as [described here](#data-references).
