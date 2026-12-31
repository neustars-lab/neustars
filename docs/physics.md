# Physics

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser.
```

(physics-what)=
## What it does

This page gives the conventions, the checks and the known limits of the calculations, and at its end all equations. In **Formalism** the same equations stand chapter by chapter, with a page for every quantity.

(physics-example)=
## An example

A larger slope of the symmetry energy usually goes with larger stars. Of these two models NL3 has the larger $L$ and the larger $R\ (1.4)$.

**Check your numbers: Slope of the symmetry energy**

| Quantity | Name in results | SLy4 | NL3 |
| --- | --- | --- | --- |
| $L$ | `L` | 45.94 | 118.5 |
| $J$ | `J` | 32.00 | 37.40 |

**Check your numbers: Radius of the star of 1.4 solar masses**

| Quantity | Name in results | SLy4 | NL3 |
| --- | --- | --- | --- |
| $R\ (1.4)$ | `R@1.4` | 11.69 | 14.79 |

(physics-options)=
## Conventions

- Units: energies in MeV, densities in fm⁻³, pressures in MeV fm⁻³, radii in km, masses in M☉.
- $\hbar c=197.3269804\,\mathrm{MeV\,fm}$, $G=6.67430\times10^{-11}\,\mathrm{m^3\,kg^{-1}\,s^{-2}}$ and $M_\odot=1.98841\times10^{30}\,\mathrm{kg}$.
- $\delta=(n_n-n_p)/n$ and $x=(n-n_0)/(3n_0)$. All derivatives at saturation are with respect to $x$.
- $J$ and $L$ belong to $S(n)=\tfrac12\,\partial^2E/\partial\delta^2$ at $\delta=0$. The difference between neutron matter and symmetric matter is a slightly different number, $J_{1}$.
- Couplings of RMF models are written in many ways. The chapter [Conventions](#eq-conventions) shows how they are changed into each other.
- The word verified in the list means: the calculated saturation properties agree with the published table.

| Quantity | Largest difference for verified |
| --- | --- |
| $n_{0}$ | 0.002 fm⁻³ |
| $E_{0}$ | 0.15 MeV |
| $K_{0}$ | 2 MeV + 2 % |
| $J$ | 0.3 MeV + 1 % |
| $L$ | 1.5 MeV + 2 % |

(physics-checks)=
## Checks against published numbers

| Check | Result |
| --- | --- |
| Saturation properties of NL3, FSUGold, DD2, PC-PK1, SLy4, D1M | agree with the tables of Sun et al. (2024) |
| 262 RMF models | agree with Table VII of Dutra et al. (2014) |
| SLy as a piecewise polytrope (Read et al. 2009) | $M_{\max}$ 2.048 M☉, $R_{1.4}$ 11.72 km, $\Lambda_{1.4}$ 296 |
| NL3 | $M_{\max}$ 2.77 M☉, $R_{1.4}$ 14.8 km |
| DD2 | $M_{\max}$ 2.42 M☉, $R_{1.4}$ 13.2 km, $\Lambda_{1.4}$ 686 |
| Neutron decay without repulsion | $M_{\max}$ about 0.7 M☉, as in McKeen et al. (2018) and Baym et al. (2018) |

Two of them, calculated with this version:

**Check your numbers: DD2**

| Quantity | Name in results | DD2 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.42 |
| $R\ (1.4)$ | `R@1.4` | 13.2 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 686 |

**Check your numbers: SLy as a piecewise polytrope, made in My models with its usual numbers**

| Quantity | Name in results | SLy as a piecewise polytrope, made in My models with its usual numbers |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.05 |
| $R\ (1.4)$ | `R@1.4` | 11.7 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 296 |

(physics-limits)=
## Known limits

- In the models that NEUSTARS calculates itself, the core is uniform and has no quarks, no pion or kaon condensate, no superfluidity and no magnetic field. Ready tables can hold other matter.
- Stars do not rotate, except slowly for the moment of inertia.
- The crust is one of three published crusts. It is joined to the core and not calculated from the same model.
- Non-relativistic models can have a sound speed above that of light at high density.
- Dark matter in two fluids meets nucleons only through gravity.
- Hot stars have a cold crust.

(physics-equations)=
## All equations

All equations are on the page **Equations**.

(physics-references)=
## References

Each chapter of **Formalism** has its own papers. The checks above use these:

- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)
- Read, Lackey, Owen et al., Phys.Rev.D 79 124032 (2009): [Constraints on a phenomenologically parameterized neutron-star equation of state](https://doi.org/10.1103/PhysRevD.79.124032)
- McKeen, Nelson, Reddy et al., Phys.Rev.Lett. 121 061802 (2018): [Neutron stars exclude light dark baryons](https://doi.org/10.1103/PhysRevLett.121.061802)
- Baym, Beck, Geltenbort et al., Phys.Rev.Lett. 121 061801 (2018): [Testing dark decays of baryons in neutron stars](https://doi.org/10.1103/PhysRevLett.121.061801)
- Chen, Ko, Li et al., Phys.Rev.C 82 024321 (2010): [Density slope of the nuclear symmetry energy from the neutron skin thickness of heavy nuclei](https://doi.org/10.1103/PhysRevC.82.024321)
