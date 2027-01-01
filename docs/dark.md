# Dark Matter Stars

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser. In a terminal, `neustars run dm NL3` does the same calculation; see [Command Line and Python](terminal.md).
```

(dark-what)=
## What it does

This screen puts dark matter into neutron stars. There are five kinds. In three of them dark matter is a second fluid, which feels only the gravity of the star. In the other two it is part of the same fluid as the nucleons.

(dark-example)=
## An example

1. Open **Dark Matter Stars** and tick NL3 (RMF).
1. Choose **Fermions, two fluids** with the particle mass 1 GeV, repulsion 0 and mass fraction 0.05.
1. Press **Run**, and compare with NL3 without dark matter in [Neutron Stars](#stars-example).

**Check your numbers: NL3 with 5 % of the mass in dark fermions of 1 GeV**

| Quantity | Name in results | NL3 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.593 |
| $R\ (\mathrm{max})$ | `R@max` | 12.85 |
| $R\ (1.4)$ | `R@1.4` | 14.06 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 922 |
| $M_{\chi }\ (\mathrm{max})$ | `M_chi@max` | 0.1296 |
| $R_{\chi }\ (\mathrm{max})$ | `R_chi@max` | 4.40 |
| $R_{\chi }\ (1.4)$ | `R_chi@1.4` | 6.62 |

The dark matter sits in a core of about 4 to 7 km and pulls the star together. The heaviest star is 0.18 M☉ lighter, and the star of 1.4 M☉ is about half a kilometre smaller.

(dark-options)=
## The five kinds

| Kind | Input | Values | Usual |
| --- | --- | --- | --- |
| **Fermions, two fluids** | **Particle mass m_χ (GeV)** | 0.01 to 1000 | 1 |
|  | Repulsion $C$ (fm²); 0 is a free Fermi gas | 0 to 10 000 | 0 |
|  | **Mass fraction f_χ** | 0 to 0.95 | 0.05 |
| **Fermions with σ/m_χ, two fluids** | **Particle mass m_χ (GeV)** | 0.01 to 1000 | 1 |
|  | Cross section per mass $\sigma/m_\chi$ (cm²/g) | 0 to 1000 | 1 |
|  | **Mass fraction f_χ** | 0 to 0.95 | 0.05 |
| **Bosons, two fluids** | **Particle mass m_χ (GeV)** | 0.01 to 1000 | 0.5 |
|  | **Self-coupling λ** | 0.001 to 1000 | 6.283 |
|  | **Mass fraction f_χ** | 0 to 0.95 | 0.05 |
| **Higgs portal, one fluid (RMF only)** | **Dark matter Fermi momentum k_F (GeV)** | 0 to 0.2 | 0.03 |
| **Neutron decay, one fluid** | **Self-interaction G (fm²)** | 0 to 10 000 | 0 |

(dark-inputs)=
## What each input means

- Particle mass: the mass of one dark particle. Heavier particles make a smaller and denser dark core.
- Repulsion $C$: how strongly dark fermions push each other away. More repulsion carries more dark matter and makes its core larger.
- $\sigma/m_\chi$: the same repulsion, given by the cross section that astronomers quote. NEUSTARS calculates $C$ from it.
- $\lambda$: the repulsion of bosons with a $\lambda|\phi|^4$ term.
- $f_{\chi }$: the dark mass divided by the total mass. It is the same for every star of the sequence.
- $k_F$: the Fermi momentum of dark matter that couples to nucleons through the Higgs boson. Its density is the same everywhere in the core. The particle has 200 GeV, the coupling is $y=0.07$ and the nucleon form factor is $f=0.35$.
- $G$: the repulsion of the particle of 938 MeV into which a neutron could decay. With $G=0$ the heaviest star has only about 0.7 M☉.

**Crust** and **Oscillation modes** work as in [Neutron Stars](#stars-options).

(dark-quantities)=
## Quantities

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $M_{\chi }$ | `M_chi` | Dark matter mass | $\mathrm{M}_{\odot}$ | $M_\chi=\int_0^{R_\chi}4\pi r^2\varepsilon_\chi\,\mathrm{d}r$ |
| $R_{\chi }$ | `R_chi` | Dark matter radius | $\mathrm{km}$ | $P_\chi(R_\chi)=0$ |
| $f_{\chi }$ | `f_chi` | Dark matter mass fraction |  | $f_\chi=\frac{M_\chi}{M}$ |
| $R_{\mathrm{out}}$ | `R_out` | Outermost radius | $\mathrm{km}$ | $R_{\mathrm{out}}=\max(R,R_\chi)$ |
| $C$ | `C_fm2` | Repulsion of the dark matter | $\mathrm{fm}^{2}$ | $\varepsilon=\varepsilon_{\mathrm{gas}}+\frac{\hbar c}{2}Cn_\chi^2$ |
| $n_{\chi }\ \mathrm{onset}$ | `n_chi` | Onset of neutron decay into dark matter | $\mathrm{fm}^{-3}$ | $\mu_n(n_\chi)=m_\chi$ |

(dark-figures)=
## Figures

Besides the figures of Neutron stars there are the dark radius, the dark mass, and the equation of state of dark matter. $R$ is always the radius of the visible matter. If the dark matter reaches farther out, it is a halo and $R_{\mathrm{out}}$ is its radius.

(dark-limits)=
## Limits

- The two fluids act on each other only by gravity.
- Neutron decay needs a model that gives the energy of nucleons, so EOS tables and polytropes cannot be used with it.
- There is no **Star slice** for two fluids, because one table of the equation of state is not enough to build such a star again.
- Where the dark matter comes from, and how much a star can collect, is not calculated.

(dark-references)=
## References

The equations are in [Formalism](#eq-dark).

- Nelson, Reddy, Zhou, JCAP 07 012 (2019): [Dark halos around neutron stars and gravitational waves](https://doi.org/10.1088/1475-7516/2019/07/012)
- Ellis, Hütsi, Kannike et al., Phys.Rev.D 97 123007 (2018): [Dark Matter Effects On Neutron Star Properties](https://doi.org/10.1103/PhysRevD.97.123007)
- Colpi, Shapiro, Wasserman, Phys.Rev.Lett. 57 2485 (1986): [Boson Stars: Gravitational Equilibria of Selfinteracting Scalar Fields](https://doi.org/10.1103/PhysRevLett.57.2485)
- Karkevandi, Shakeri, Sagun et al., Phys.Rev.D 105 023001 (2022): [Bosonic dark matter in neutron stars and its effect on gravitational wave signal](https://doi.org/10.1103/PhysRevD.105.023001)
- Panotopoulos, Lopes, Phys.Rev.D 96 083004 (2017): [Dark matter effect on realistic equation of state in neutron stars](https://doi.org/10.1103/PhysRevD.96.083004)
- Das, Kumar, Kumar et al., Mon.Not.Roy.Astron.Soc. 495 4893 (2020): [Effects of dark matter on the nuclear and neutron star matter](https://doi.org/10.1093/mnras/staa1435)
- Fornal, Grinstein, Phys.Rev.Lett. 120 191801 (2018): [Dark Matter Interpretation of the Neutron Decay Anomaly](https://doi.org/10.1103/PhysRevLett.120.191801)
- McKeen, Nelson, Reddy et al., Phys.Rev.Lett. 121 061802 (2018): [Neutron stars exclude light dark baryons](https://doi.org/10.1103/PhysRevLett.121.061802)
- Baym, Beck, Geltenbort et al., Phys.Rev.Lett. 121 061801 (2018): [Testing dark decays of baryons in neutron stars](https://doi.org/10.1103/PhysRevLett.121.061801)
- Motta, Guichon, Thomas, J.Phys.G 45 05LT01 (2018): [Implications of Neutron Star Properties for the Existence of Light Dark Matter](https://doi.org/10.1088/1361-6471/aab689)
- Kain, Phys.Rev.D 103 043009 (2021): [Dark matter admixed neutron stars](https://doi.org/10.1103/PhysRevD.103.043009)
- Kain, Phys.Rev.D 102 023001 (2020): [Radial oscillations and stability of multiple-fluid compact stars](https://doi.org/10.1103/PhysRevD.102.023001)
