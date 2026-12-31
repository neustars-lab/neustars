# Nuclear Matter

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser. In a terminal, `neustars run nm NL3` does the same calculation; see [Command Line and Python](terminal.md).
```

(matter-what)=
## What it does

This screen calculates cold uniform nuclear matter at zero temperature: the energy per nucleon $E(n,\delta)$ for the baryon density $n$ and the asymmetry $\delta=(n_n-n_p)/n$, and all quantities that follow from it. $\delta=0$ is symmetric matter and $\delta=1$ is pure neutron matter.

(matter-example)=
## An example

1. Open **Nuclear Matter**.
1. Tick NL3 (RMF) and SLy4 (Skyrme).
1. Press **Run** and read the main numbers in the table of results.

**Check your numbers: NL3 and SLy4 at saturation**

| Quantity | Name in results | NL3 | SLy4 |
| --- | --- | --- | --- |
| $n_{0}$ | `n0` | 0.1482 | 0.1595 |
| $E_{0}$ | `E0` | −16.24 | −15.97 |
| $K_{0}$ | `K0` | 271.5 | 229.9 |
| $J$ | `J` | 37.40 | 32.00 |
| $L$ | `L` | 118.5 | 45.94 |
| $M^{*}/M$ | `Mstar` | 0.595 | 0.695 |

NL3 has a much larger slope $L$ than SLy4, so its neutron matter has more pressure and its neutron stars are larger.

(matter-models)=
## Families of models

| Family | What it is |
| --- | --- |
| RMF | Nucleons exchange $\sigma$, $\omega$, $\rho$ (and $\delta$) mesons with constant couplings |
| DD-RMF | The same with couplings that depend on the density |
| RMF point coupling | Contact terms instead of mesons |
| Skyrme | Non-relativistic contact forces |
| Gogny | Non-relativistic forces of finite range |
| BHF fits | Fits to Brueckner–Hartree–Fock calculations |
| Your formulas, Your programs | [Models of your own](mymodels.md) |

Equations of state that hold only star matter (EOS tables, CompOSE, polytropes) cannot be used here, because they do not give $E(n,\delta)$.

Some models have a note in the list. It says how the calculated values compare with the published ones, or why a model cannot be calculated.

(matter-options)=
## Options

- **Find** looks for a name and **Family** shows one family. TAB completes the name that you began, and Enter chooses it. The grey number in front, for example RMF-060, is the fixed ID of a model and can be typed instead of its name. When two tables hold the same name, NL3 is the set of SBL2024 and NL3-user the other one. **Choose all listed** ticks all of them and **Clear** removes all.
- A dot in front of a model means that it is already calculated with these options.
- In the list, the arrow keys, Page Up, Page Down, Home and End move, and Space or Enter ticks a model.
- **Also at asymmetry**: more values of $\delta$ from 0 to 1, at most 20, separated by commas, for example `0.2, 0.5`.
- **Calculate again** does not use the stored result. **Keep earlier results** leaves the results of earlier runs in the table and the figures.
- **Cores** is the number of models that are calculated at the same time.

(matter-figures)=
## Figures and tables

- Three figures stand side by side. The menu **Figure** of each one changes what it shows: energies, pressures, symmetry energy, incompressibility, effective masses, meson fields, sound speed, and correlations such as $J$ against $L$.
- Each figure has logarithmic axes, its numbers, and buttons to save it as a picture, as `.dat` and as `.csv`.
- In the table of results, a tick draws a model. Of a large run only the first 8 are drawn at first, and 100 rows are shown until you ask for all.
- Measurements that are ticked in [Observational Constraints](sky.md) are drawn in the figures where they belong.

(matter-quantities)=
## Every quantity

Expansion around saturation, with $x=(n-n_0)/(3n_0)$:

**Expansion**

$$
\begin{aligned} E(n,0) &= {E_0} + \tfrac{1}{2}{K_0}x^2 + \tfrac{1}{6}{Q_0}x^3 + \ldots \\ S(n) &= {J} + {L}x + \tfrac{1}{2}{K_{\mathrm{sym}}}x^2 + \tfrac{1}{6}{Q_{\mathrm{sym}}}x^3 + \ldots \end{aligned}
$$

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $n_{0}$ | `n0` | Saturation density | $\mathrm{fm}^{-3}$ | $\left.\frac{\partial E(n,0)}{\partial n}\right\vert _{n_0}=0$ |
| $E_{0}$ | `E0` | Energy at saturation | $\mathrm{MeV}$ | $E_0=E(n_0,0)$ |
| $K_{0}$ | `K0` | Incompressibility | $\mathrm{MeV}$ | $K_0=9n_0^2\left.\frac{\partial^2E}{\partial n^2}\right\vert _{n_0,\,\delta=0}$ |
| $Q_{0}$ | `Q0` | Skewness | $\mathrm{MeV}$ | $Q_0=27n_0^3\left.\frac{\partial^3E}{\partial n^3}\right\vert _{n_0,\,\delta=0}$ |
| $Z_{0}$ | `Z0` | Kurtosis | $\mathrm{MeV}$ | $Z_0=81n_0^4\left.\frac{\partial^4E}{\partial n^4}\right\vert _{n_0,\,\delta=0}$ |
| $H_{0}$ | `H0` | Fifth-order coefficient | $\mathrm{MeV}$ | $H_0=243n_0^5\left.\frac{\partial^5E}{\partial n^5}\right\vert _{n_0,\,\delta=0}$ |
| $J$ | `J` | Symmetry energy at saturation | $\mathrm{MeV}$ | $J=S_2(n_0)$ |
| $L$ | `L` | Slope of the symmetry energy | $\mathrm{MeV}$ | $L=3n_0\left.\frac{\mathrm{d}S_2}{\mathrm{d}n}\right\vert _{n_0}$ |
| $K_{\mathrm{sym}}$ | `Ksym` | Curvature of the symmetry energy | $\mathrm{MeV}$ | $K_{\mathrm{sym}}=9n_0^2\left.\frac{\mathrm{d}^2S_2}{\mathrm{d}n^2}\right\vert _{n_0}$ |
| $Q_{\mathrm{sym}}$ | `Qsym` | Skewness of the symmetry energy | $\mathrm{MeV}$ | $Q_{\mathrm{sym}}=27n_0^3\left.\frac{\mathrm{d}^3S_2}{\mathrm{d}n^3}\right\vert _{n_0}$ |
| $Z_{\mathrm{sym}}$ | `Zsym` | Kurtosis of the symmetry energy | $\mathrm{MeV}$ | $Z_{\mathrm{sym}}=81n_0^4\left.\frac{\mathrm{d}^4S_2}{\mathrm{d}n^4}\right\vert _{n_0}$ |
| $H_{\mathrm{sym}}$ | `Hsym` | Fifth-order coefficient of the symmetry energy | $\mathrm{MeV}$ | $H_{\mathrm{sym}}=243n_0^5\left.\frac{\mathrm{d}^5S_2}{\mathrm{d}n^5}\right\vert _{n_0}$ |
| $J_{1}$ | `J1` | Difference of neutron and symmetric matter | $\mathrm{MeV}$ | $J_1=E(n_0,1)-E(n_0,0)$ |
| $L_{1}$ | `L1` | Slope of the difference | $\mathrm{MeV}$ | $L_1=3n_0\left.\frac{\mathrm{d}S_1}{\mathrm{d}n}\right\vert _{n_0}$ |
| $K_{\mathrm{sym},1}$ | `Ksym1` | Curvature of the difference | $\mathrm{MeV}$ | $K_{\mathrm{sym},1}=9n_0^2\left.\frac{\mathrm{d}^2S_1}{\mathrm{d}n^2}\right\vert _{n_0}$ |
| $Q_{\mathrm{sym},1}$ | `Qsym1` | Skewness of the difference | $\mathrm{MeV}$ | $Q_{\mathrm{sym},1}=27n_0^3\left.\frac{\mathrm{d}^3S_1}{\mathrm{d}n^3}\right\vert _{n_0}$ |
| $Z_{\mathrm{sym},1}$ | `Zsym1` | Kurtosis of the difference | $\mathrm{MeV}$ | $Z_{\mathrm{sym},1}=81n_0^4\left.\frac{\mathrm{d}^4S_1}{\mathrm{d}n^4}\right\vert _{n_0}$ |
| $S_{4}$ | `S4` | Quartic symmetry energy | $\mathrm{MeV}$ | $S_4=\frac{1}{24}\left.\frac{\partial^4E}{\partial\delta^4}\right\vert _{\delta=0,\,n_0}$ |
| $L_{4}$ | `L4` | Slope of the quartic symmetry energy | $\mathrm{MeV}$ | $L_4=3n_0\left.\frac{\mathrm{d}S_4}{\mathrm{d}n}\right\vert _{n_0}$ |
| $E_{N0}$ | `EN0` | Energy of neutron matter at saturation density | $\mathrm{MeV}$ | $E_{N0}=E(n_0,1)$ |
| $P_{N0}$ | `PN0` | Pressure of neutron matter at saturation density | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P_{N0}=n_0^2\left.\frac{\partial E}{\partial n}\right\vert _{n_0,\,\delta=1}$ |
| $K_{N0}$ | `KN0` | Incompressibility of neutron matter | $\mathrm{MeV}$ | $K_{N0}=9n_0^2\left.\frac{\partial^2E}{\partial n^2}\right\vert _{n_0,\,\delta=1}$ |
| $Q_{N0}$ | `QN0` | Skewness of neutron matter | $\mathrm{MeV}$ | $Q_{N0}=27n_0^3\left.\frac{\partial^3E}{\partial n^3}\right\vert _{n_0,\,\delta=1}$ |
| $K_{\tau }$ | `Ktau` | Isospin incompressibility | $\mathrm{MeV}$ | $K_\tau=K_{\mathrm{sym}}-6L-\frac{Q_0}{K_0}L$ |
| $K_{\mathrm{asy}}$ | `Kasy` | Isospin incompressibility without the Q term | $\mathrm{MeV}$ | $K_{\mathrm{asy}}=K_{\mathrm{sym}}-6L$ |
| $M^{*}/M$ | `Mstar` | Effective mass over nucleon mass |  | $\frac{M^*}{M}$ |
| $\Delta M^{*}_{\mathrm{np}}/M\ \mathrm{per}\ \delta$ | `dMnp` | Splitting of the effective masses |  | $\left.\frac{M^*_n-M^*_p}{M\,\delta}\right\vert _{n_0,\,\delta=0.1}$ |
| $S(\frac{2}{3}n_{0})$ | `S_23` | Symmetry energy at two thirds of saturation | $\mathrm{MeV}$ | $S_2\!\left(\tfrac{2}{3}n_0\right)$ |
| $S(2n_{0})$ | `S_2n0` | Symmetry energy at twice saturation | $\mathrm{MeV}$ | $S_2(2n_0)$ |
| $P_{\mathrm{SNM}}(2n_{0})$ | `P_snm_2n0` | Pressure of symmetric matter at twice saturation | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P(2n_0,\,\delta=0)$ |
| $P_{\mathrm{PNM}}(2n_{0})$ | `P_pnm_2n0` | Pressure of neutron matter at twice saturation | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P(2n_0,\,\delta=1)$ |

(matter-limits)=
## Limits

- Curves go up to $8\,n_0$, but not above $1.2\,\mathrm{fm}^{-3}$.
- Saturation is looked for between 0.04 and 0.32 fm⁻³. A model without a minimum there has no saturation properties.
- Some RMF models end earlier, where the effective mass reaches zero. The result says so.
- The matter is uniform: there are no nuclei, no pairing and no temperature.

(matter-references)=
## References

The page [Formalism](#eq-matter) has all equations. Each result has the paper of its model in `references.bib`.

- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)
- Dutra, Lourenco, Sa Martins et al., Phys.Rev.C 85 035201 (2012): [Skyrme Interaction and Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.85.035201)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)
- Li, Schulze, Phys.Rev.C 78 028801 (2008): [Neutron star structure with modern nucleonic three-body forces](https://doi.org/10.1103/PhysRevC.78.028801)
- Wei, Lu, Burgio et al., Eur.Phys.J.A 56 63 (2020): [Are nuclear matter properties correlated to neutron star observables?](https://doi.org/10.1140/epja/s10050-020-00058-3)
- Chen, Ko, Li et al., Phys.Rev.C 82 024321 (2010): [Density slope of the nuclear symmetry energy from the neutron skin thickness of heavy nuclei](https://doi.org/10.1103/PhysRevC.82.024321)
