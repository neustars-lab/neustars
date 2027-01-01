# Neutron Stars

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser. In a terminal, `neustars run ns NL3` does the same calculation; see [Command Line and Python](terminal.md).
```

(stars-what)=
## What it does

This screen makes the equation of state of a cold neutron star and solves the equations of its structure for a whole sequence of stars. It gives masses, radii, tidal deformabilities, moments of inertia, thresholds, and, if you ask for them, oscillation modes.

The matter in the core is in beta equilibrium and has no net charge. Below the core comes a crust.

(stars-example)=
## An example

1. Open **Neutron Stars** and tick NL3 (RMF).
1. Press **Run**.
1. Set **Matter in the core** to hyperons, tick **Keep earlier results**, and press **Run** again.
1. Compare the two curves in the figure of mass and radius.

**Check your numbers: NL3 with nucleons only**

| Quantity | Name in results | NL3 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.774 |
| $R\ (\mathrm{max})$ | `R@max` | 13.27 |
| $n_{c}\ (\mathrm{max})$ | `nc@max` | 0.668 |
| $R\ (1.4)$ | `R@1.4` | 14.55 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 1274 |
| $I\ (1.4)$ | `I@1.4` | 2.022 |
| $n_{\mathrm{DU}}$ | `n_DU_e` | 0.2045 |
| $M_{\mathrm{DU}}$ | `M_DU_e` | 0.832 |

**Check your numbers: NL3 with hyperons, SU(6) couplings**

| Quantity | Name in results | NL3 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.316 |
| $R\ (\mathrm{max})$ | `R@max` | 12.80 |
| $n_{c}\ (\mathrm{max})$ | `nc@max` | 0.780 |
| $R\ (1.4)$ | `R@1.4` | 14.55 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 1274 |
| $n_{\Lambda}$ | `n_Lambda` | 0.288 |
| $n_{\Xi^{-}}$ | `n_Xi-` | 0.358 |

Hyperons appear only above $0.288\,\mathrm{fm}^{-3}$. The star of 1.4 M☉ stays as it was, and the heaviest star loses almost half a solar mass.

(stars-options)=
## Options

| Option | Values | Usual |
| --- | --- | --- |
| **Matter in the core** | nucleons, electrons and muons; with hyperons; with hyperons and $\Delta$ (the last two: RMF only) | nucleons |
| **Hyperon vector couplings** | SU(6) quark model, or SU(3) flavour symmetry | SU(6) |
| $z=g_8/g_1$ | 0 to 2 (SU(3) only) | 0.4082 |
| $\alpha_v=F/(F+D)$ | 0 to 1 (SU(3) only) | 1 |
| **Mixing angle θ_v (degrees)** | 0 to 90 (SU(3) only) | 35.26 |
| $\phi$ meson couples to nucleons | yes or no (SU(3) only) | no |
| **Change the potential depths** | $U_\Lambda$, $U_\Sigma$, $U_\Xi$, $U_\Delta$ in MeV, each −300 to 300 | −28, 30, −18, −98 |
| **Crust** | HZD-NV, BPS-NV, SLy | HZD-NV |
| **Oscillation modes** | radial and f-mode, for every star | no |

With SU(6) and these depths, the scalar couplings of the hyperons follow from the depths. The [equations](#eq-hyperons) show how.

All families of [Nuclear Matter](matter.md) can be used, and also CompOSE tables that you have saved, and tables and polytropes that you made in [My Models](#mymodels-options).

**Remove models that do not fit** takes out models that cannot be used with the chosen options.

(stars-crust)=
## Crust

The crust is joined at the density $n_{t}$ where uniform matter becomes unstable. NEUSTARS looks for it between 0.03 and 0.16 fm⁻³. If there is none, the crust is joined at 0.08 fm⁻³. Crust and core have the same pressure and chemical potential where they meet. A table with its own crust keeps it.

(stars-figures)=
## Figures and tables

- Figures: mass against radius, central density, tidal deformability, moment of inertia and redshift; pressure, sound speed, composition and meson fields; and the modes.
- Dots on a curve are unstable stars, beyond the heaviest one.
- **Full tables** saves the whole equation of state, the sequence and the composition of one model.
- **Star slice** cuts a star open. Choose 1.4 M☉, 2.0 M☉, the heaviest star, or any star of the sequence. Pale blue is low density and magenta is high density. The dashed line is the edge of the crust.
- The slice is calculated again from the table of the equation of state. The text below says how well it agrees; the limit is 0.01 %.

(stars-quantities)=
## Quantities of a star

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $M$ | `M` | Gravitational mass | $\mathrm{M}_{\odot}$ | $M=m(R_{\mathrm{out}})=\int_0^{R_{\mathrm{out}}}4\pi r^2\varepsilon\,\mathrm{d}r$ |
| $R$ | `R` | Radius | $\mathrm{km}$ | $P(R)=0$ |
| $M_{b}$ | `Mb` | Baryon mass | $\mathrm{M}_{\odot}$ | $M_b=m_u\int_0^R\frac{4\pi r^2n}{\sqrt{1-2m/r}}\,\mathrm{d}r$ |
| $\mathrm{BE}/M$ | `BE` | Binding energy over mass |  | $\frac{\mathrm{BE}}{M}=\frac{M_b-M}{M}$ |
| $C$ | `C` | Compactness |  | $C=\frac{M}{R_{\mathrm{out}}}$ |
| $n_{c}$ | `nc` | Central baryon density | $\mathrm{fm}^{-3}$ | $n_c=n(r=0)$ |
| $\varepsilon _{c}$ | `epsc` | Central energy density | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $\varepsilon_c=\varepsilon(r=0)$ |
| $P_{c}$ | `Pc` | Central pressure | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P_c=P(r=0)$ |
| $k_{2}$ | `k2` | Tidal Love number |  | $k_2=k_2(C,y_R)$ |
| $\Lambda$ | `Lambda` | Tidal deformability |  | $\Lambda=\frac{2}{3}k_2C^{-5}$ |
| $I$ | `I` | Moment of inertia | $10^{45}\,\mathrm{g}\,\mathrm{cm}^{2}$ | $I=\frac{w_RR_{\mathrm{out}}^3}{6+2w_R}$ |
| $z$ | `z` | Surface redshift |  | $z=\left(1-\frac{2M}{R_{\mathrm{out}}}\right)^{-1/2}-1$ |
| $f_{F}\ (\mathrm{radial})$ | `f_radial` | Radial mode | $\mathrm{kHz}$ | $f_F=\frac{\omega}{2\pi},\quad \eta(R)=0$ |
| $f_{f}\ (l=2)$ | `f_nonradial` | Quadrupole f-mode | $\mathrm{kHz}$ | $f_f=\frac{\mathrm{Re}\,\omega}{2\pi},\quad l=2$ |
| $n_{\mu }$ | `n_mu` | Muon onset | $\mathrm{fm}^{-3}$ | $\mu_e(n_\mu)=m_\mu$ |
| $n_{\mathrm{DU}}$ | `n_DU_e` | Direct Urca threshold | $\mathrm{fm}^{-3}$ | $k_{F,n}=k_{F,p}+k_{F,e}$ |
| $n_{\mathrm{DU},\mu }$ | `n_DU_mu` | Direct Urca threshold with muons | $\mathrm{fm}^{-3}$ | $k_{F,n}=k_{F,p}+k_{F,\mu}$ |
| $M_{\mathrm{DU}}$ | `M_DU_e` | Mass at the direct Urca threshold | $\mathrm{M}_{\odot}$ | $n_c(M_{\mathrm{DU}})=n_{\mathrm{DU}}$ |
| $n_{t}$ | `n_t` | Transition density of core and crust | $\mathrm{fm}^{-3}$ | $V_{\mathrm{ther}}(n_t)=0$ |
| $P_{t}$ | `P_t` | Transition pressure | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P_t=P(n_t)$ |
| $c^{2}_{s,\mathrm{max}}$ | `cs2_max` | Largest squared speed of sound |  | $c_{s,\max}^2=\max_{n>n_t}\frac{\mathrm{d}P}{\mathrm{d}\varepsilon}$ |
| $n_{\Lambda}$ | `n_Lambda` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |

(stars-modes)=
## Oscillation modes

- The radial mode reaches frequency zero at the heaviest star. Beyond it stars collapse.
- The f-mode is looked for between 0.4 and 4.5 kHz. Its damping time is not calculated.
- With modes a run takes several times longer.

(stars-limits)=
## Limits

- Stars do not rotate and have no magnetic field. The moment of inertia is that of slow rotation.
- Hyperons and $\Delta$ need an RMF model with constant couplings.
- If the equation of state ends before the maximum mass, no $M\ (\mathrm{max})$ is given, and a note says so.
- Above some density the sound speed of non-relativistic models can be larger than that of light. $c^{2}_{s,\mathrm{max}}$ shows this.
- A run can hold at most 2000 models.

(stars-references)=
## References

The equations are in [Formalism](#eq-stars). These are the papers of the methods and crusts:

- Tolman, Phys.Rev. 55 364 (1939): [Static solutions of Einstein's field equations for spheres of fluid](https://doi.org/10.1103/PhysRev.55.364)
- Oppenheimer, Volkoff, Phys.Rev. 55 374 (1939): [On massive neutron cores](https://doi.org/10.1103/PhysRev.55.374)
- Hinderer, Astrophys.J. 677 1216 (2008): [Tidal Love numbers of neutron stars](https://doi.org/10.1086/533487)
- Hartle, Astrophys.J. 150 1005 (1967): [Slowly rotating relativistic stars. 1. Equations of structure](https://doi.org/10.1086/149400)
- Chandrasekhar, Astrophys.J. 140 417 (1964): [The Dynamical Instability of Gaseous Masses Approaching the Schwarzschild Limit in General Relativity](https://doi.org/10.1086/147938)
- Kumar, Caballero, Sotani et al., Phys.Rev.D 114 043051 (2026): [Nonradial pulsations of gravitationally coupled two-fluid neutron stars in general relativity](https://doi.org/10.1103/642h-xhjf)
- Haensel, Zdunik, Dobaczewski, Astron.Astrophys. 222 353 (1989): [Composition and equation of state of cold catalyzed matter below neutron drip](https://ui.adsabs.harvard.edu/abs/1989A%26A...222..353H/abstract)
- Baym, Pethick, Sutherland, Astrophys.J. 170 299 (1971): [The Ground state of matter at high densities: Equation of state and stellar models](https://doi.org/10.1086/151216)
- Negele, Vautherin, Nucl.Phys.A 207 298 (1973): [Neutron star matter at subnuclear densities](https://doi.org/10.1016/0375-9474(73)90349-7)
- Douchin, Haensel, Astron.Astrophys. 380 151 (2001): [A unified equation of state of dense matter and neutron star structure](https://doi.org/10.1051/0004-6361:20011402)
- Kubis, Phys.Rev.C 76 025801 (2007): [The nuclear symmetry energy and stability of matter in neutron star](https://doi.org/10.1103/PhysRevC.76.025801)
- Weissenborn, Chatterjee, Schaffner-Bielich, Phys.Rev.C 85 065802 (2012): [Hyperons and massive neutron stars: vector repulsion and SU(3) symmetry](https://doi.org/10.1103/PhysRevC.85.065802)
- Read, Lackey, Owen et al., Phys.Rev.D 79 124032 (2009): [Constraints on a phenomenologically parameterized neutron-star equation of state](https://doi.org/10.1103/PhysRevD.79.124032)
