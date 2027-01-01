# My Models

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser.
```

(mymodels-what)=
## What it does

On this screen you add models of your own. There are four ways: by numbers, by a table, by a formula, or by a program. Your models then stand in the same lists as all others.

| Way | You give | It runs in |
| --- | --- | --- |
| A. Numbers | saturation properties or couplings | all screens that the family allows |
| B. Table | a file with $n$, $\varepsilon$ and $P$ of star matter | Neutron stars, Dark matter stars, Gravitational waves |
| C. Formula | $E(n,\delta)$ as text | Nuclear matter, Neutron stars, Dark matter stars, Gravitational waves |
| D. Program | a function or a program for $E(n,\delta)$ | Nuclear matter, Neutron stars, Dark matter stars, Gravitational waves |

(mymodels-rule)=
## One rule: a new model must be new

- A name can be used only once, also with other capitals.
- The same numbers, table or formula under another name are refused.
- If a model gives nearly the same results as another one, you see both side by side. Then choose **Add anyway** or **Do not add**.

(mymodels-a)=
## Way A: numbers, from start to star

1. Press **New model** and type the name Example A.
1. Under **How to make it**, choose the saturation properties.
1. Fill in the numbers below and leave the others as they are.
1. Look at the **Preview**. Each value stands beside its usual range.
1. Press **Save the model**.
1. Open [Neutron Stars](stars.md), tick Example A and press **Run**.

| Quantity | Value |
| --- | --- |
| $n_{0}$ | 0.15 fm⁻³ |
| $E_{0}$ | −16 MeV |
| $K_{0}$ | 230 MeV |
| $M^{*}/M$ | 0.65 |
| $J$ | 32 MeV |
| $L$ | 60 MeV |

**Check your numbers: Example A**

| Quantity | Name in results | Preview | Example A |
| --- | --- | --- | --- |
| $n_{0}$ | `n0` | 0.1500 |  |
| $E_{0}$ | `E0` | −16.00 |  |
| $K_{0}$ | `K0` | 230.0 |  |
| $J$ | `J` | 32.00 |  |
| $L$ | `L` | 60.0 |  |
| $M^{*}/M$ | `Mstar` | 0.650 |  |
| $M\ (\mathrm{max})$ | `M@max` | 2.527 | 2.527 |
| $R\ (1.4)$ | `R@1.4` | 13.17 | 13.17 |
| $R\ (\mathrm{max})$ | `R@max` |  | 12.08 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` |  | 687 |

NEUSTARS finds the RMF couplings that give these properties. Not every set of numbers has a solution; the message then says so.

(mymodels-b)=
## Way B: a table, from start to star

1. Save the lines below in a text file, for example `example_b.txt`. They are made for this manual and are not a published equation of state.
1. Press **New model**, type the name Example B, and choose the table under **How to make it**.
1. Choose the file, or drop it on the field. The columns are $n$, $\varepsilon$ and $P$, in fm⁻³ and MeV fm⁻³.
1. Look at the first rows and the curve, then press **Save the model**.
1. Open [Neutron Stars](stars.md), tick Example B and press **Run**.

```text
0.06    56.9152    0.4144
0.08    76.0736    0.7606
0.10    95.3354    1.2477
0.12   114.7102    1.8981
0.14   134.2083    2.7337
0.16   153.8400    3.7760
0.20   193.5461    6.5640
0.25   244.1157   11.5770
0.30   295.8761   18.5746
0.35   348.9845   27.8537
0.40   403.5951   39.7026
0.45   459.8588   54.4020
0.50   517.9243   72.2260
0.60   640.0409  118.3176
0.70   771.0847  180.0682
0.80   912.1632  259.5022
0.90  1064.3569  358.5887
1.00  1228.7217  479.2491
1.10  1406.2927  623.3635
1.20  1598.0858  792.7754
1.30  1805.0998  989.2956
```

**Check your numbers: Example B**

| Quantity | Name in results | Preview | Example B |
| --- | --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.008 | 2.008 |
| $R\ (1.4)$ | `R@1.4` | 12.62 | 12.62 |
| $R\ (\mathrm{max})$ | `R@max` |  | 10.22 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` |  | 402 |

The table begins at 0.06 fm⁻³, so the crust that you choose in Neutron stars is used below it. A table that begins at 10⁻⁶ fm⁻³ or lower is used with its own crust.

(mymodels-c)=
## Way C: a formula, from start to star

1. Press **New model**, type the name Example C, and choose the formula under **How to make it**.
1. Leave the text as it is:

```text
E = Ts(n)*(1 + 5/9*d^2) + a*u + b*u^g + S*u^c*d^2
u = n/n0
```

1. Set `c` to 0.55 and leave the other numbers: `a` −104.7, `b` 66.6, `g` 1.351, `S` 19.7, `n0` 0.16.
1. Look at the **Preview** and press **Save the model**.
1. Open [Neutron Stars](stars.md), tick Example C and press **Run**.

**Check your numbers: Example C**

| Quantity | Name in results | Preview | Example C |
| --- | --- | --- | --- |
| $n_{0}$ | `n0` | 0.1599 |  |
| $E_{0}$ | `E0` | −15.99 |  |
| $K_{0}$ | `K0` | 239.8 |  |
| $J$ | `J` | 31.97 |  |
| $L$ | `L` | 57.0 |  |
| $M\ (\mathrm{max})$ | `M@max` | 2.059 | 2.059 |
| $R\ (1.4)$ | `R@1.4` | 12.12 | 12.12 |
| $R\ (\mathrm{max})$ | `R@max` |  | 10.30 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` |  | 386 |

A note says that the speed of sound is above that of light from 1.4 fm⁻³ on. The heaviest star has less than that in its centre, 1.15 fm⁻³, so its mass is not affected.

(mymodels-d)=
## Way D: a program, from start to star

1. Press **New model**, type the name Example D, and choose the program under **How to make it**.
1. Press **Make a new program with this name**. NEUSTARS makes a folder with two files and shows where it is.
1. Open `model.py` with any text editor. It holds a function `energy(n, d, p)` that already works.
1. Put this line in place of the line that begins with `return`, and save the file:

```text
    return free + p["a"] * u + p["b"] * u**p["g"] + p["S"] * u**p["c"] * d**2 + 1.5 * u * d**4
```

1. Press **Test**. NEUSTARS runs the program and shows each check.
1. Press **Use**, then open [Neutron Stars](stars.md), tick Example D and press **Run**.

**Check your numbers: Example D**

| Quantity | Name in results | Preview | Example D |
| --- | --- | --- | --- |
| $n_{0}$ | `n0` | 0.1599 |  |
| $E_{0}$ | `E0` | −15.99 |  |
| $K_{0}$ | `K0` | 239.8 |  |
| $J$ | `J` | 31.97 |  |
| $L$ | `L` | 50.0 |  |
| $M\ (\mathrm{max})$ | `M@max` | 2.053 | 2.053 |
| $R\ (1.4)$ | `R@1.4` | 12.08 | 12.08 |
| $R\ (\mathrm{max})$ | `R@max` |  | 10.26 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` |  | 365 |

The new term $1.5\,u\,\delta^4$ MeV makes neutron matter stiffer but does not change $J$, which belongs to $\delta^2$.

In `plugin.toml` you can add numbers that the program takes. They then have fields on the screen, and each set of numbers can be a model of its own.

(mymodels-options)=
## All kinds of way A

| Kind | You give |
| --- | --- |
| Saturation properties | $n_0$, $E_0$, $K_0$, $M^*/M$, $J$, $L$, and the $\omega^4$ coupling $C$; RMF couplings are found from them |
| RMF couplings | in one of seven conventions; changing the convention keeps the model |
| DD-RMF, RMF point coupling, Skyrme, Gogny, BHF fits | the parameters of the family |
| Piecewise polytrope | $\log_{10}p_1$ and $\Gamma_1$, $\Gamma_2$, $\Gamma_3$ on the SLy crust; for stars only |

**Start from** fills the fields with the values of a model that NEUSTARS has. Change at least one number before you save it.

| Saturation property | Lowest | Highest | Usual start |
| --- | --- | --- | --- |
| $n_{0}$ (fm⁻³) | 0.05 | 0.3 | 0.150 |
| $E_{0}$ (MeV) | −30 | −5 | −16 |
| $K_{0}$ (MeV) | 50 | 800 | 240 |
| $M^{*}/M$ | 0.3 | 0.95 | 0.65 |
| $J$ (MeV) | 10 | 80 | 32 |
| $L$ (MeV) | −50 | 250 | 50 |

(mymodels-tables)=
## Rules for tables

- Plain text with 10 to 5000 rows, at most 60 columns and 5 MB. Lines with words at the top are skipped.
- Units: $n$ in fm⁻³ or cm⁻³; $\varepsilon$ in MeV fm⁻³, g cm⁻³ or erg cm⁻³; $P$ in MeV fm⁻³ or dyn cm⁻².
- $n$ and $\varepsilon$ must rise from row to row, and $P$ must not fall.
- The highest density must be at least 0.2 fm⁻³. For the heaviest star you need about 1 fm⁻³ or more.
- $\varepsilon/n$ in the first row must be between 800 and 1100 MeV, close to the mass of a nucleon.
- NEUSTARS checks $P=n^2\,\mathrm{d}(\varepsilon/n)/\mathrm{d}n$ and warns if it fails by more than 2 %.

(mymodels-formulas)=
## Rules for formulas

- $E$ is the energy per nucleon in MeV without the rest mass, `n` the density in fm⁻³ and `d` the asymmetry $\delta$.
- Helpers such as `u = n/n0` go on lines of their own. Every other name becomes a number with a field.
- Functions: `exp`, `ln`, `log`, `log10`, `sqrt`, `cbrt`, `abs`, `sin`, `cos`, `tan`, `atan`, `sinh`, `cosh`, `tanh`, `erf`.
- For nuclear matter: `Ts(n)` and `Tn(n)` are the kinetic energies per nucleon of symmetric and of neutron matter, and `T(n,d)` is that of any asymmetry. Open **What can be used in a formula** on the screen for the full list.
- The text is read by NEUSTARS and never run as a program. It can have at most 4000 characters.

(mymodels-programs)=
## Rules for programs

- `energy(n, d, p)` gets NumPy arrays and returns MeV per nucleon. NumPy is inside NEUSTARS, and of SciPy the parts `optimize`, `special`, `interpolate`, `linalg`, `sparse`, `spatial`, `fft` and `constants`.
- A program in another language reads `input.json` and writes `output.json`. For Fortran or C, a compiler must be on your computer.
- NEUSTARS asks the program once, on a grid from 0.005 to 2 fm⁻³, and puts a smooth function through the values. If this differs from the program by more than 0.05 MeV, the model is refused.
- If you change a program after **Use**, press **Test** and **Use** again.
- A program can read, change and delete your files, like any program that you start. Turn on code from other people only if you trust them.

(mymodels-share)=
## Open, copy, give away

- **Open** changes a model, and **Copy** starts a new one from it. **Delete** removes it; results that were calculated with it stay.
- **Export** saves a model as one file, `name.neustars`, with its table or program. Others open it on their own screen. If the name is taken, they give another one.
- A program that comes with such a file stays off until **Use** is pressed.

(mymodels-plugins)=
## Plugins

Below your models are plugins: programs that calculate something else, such as an equation of state, the signal of two stars, or a summary. **Turn on** checks a plugin first. To add one, copy its folder into the plugins folder.

| Example | What it gives |
| --- | --- |
| `free_neutron_gas` | an equation of state |
| `binary_waves` | [two stars that merge](#waves-chirp) |
| `star_summary` | a summary of finished results |

(mymodels-limits)=
## Limits

- Tables and polytropes give stars, but no nuclear-matter properties, because they hold only star matter.
- Formulas and programs do not run in Hot matter, nor with the Higgs portal of Dark matter stars, because these need the meson fields of an RMF model.
- Models made by a formula or a program, and plugins, run on this computer only.
- The preview looks for the lines of your model that cannot be right, but it cannot tell whether the physics is right.

(mymodels-references)=
## References

Write the paper of your model into the field for a comment. The usual ranges are those of Dutra et al. (2014).

- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)
- Read, Lackey, Owen et al., Phys.Rev.D 79 124032 (2009): [Constraints on a phenomenologically parameterized neutron-star equation of state](https://doi.org/10.1103/PhysRevD.79.124032)
