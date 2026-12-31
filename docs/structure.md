# Structure of the Models

(structure-what)=
## What it does

Every model of NEUSTARS belongs to a family. The family says how the nucleons interact, and the model gives the numbers. This page shows the Lagrangian or the force of each family, what each parameter means, and the papers from which it comes. The equations that are calculated from it are in [Formalism](physics.md).

| Family | ID | Kind | What acts between nucleons |
| --- | --- | --- | --- |
| RMF | `RMF-…` | relativistic | mesons with constant couplings, and couplings of the mesons with each other |
| DD-RMF | `DDRMF-…` | relativistic | mesons whose couplings depend on the density |
| RMF point coupling | `PC-…` | relativistic | contact terms |
| Skyrme | `SHF-…` | non-relativistic | contact forces that depend on momentum and density |
| Gogny | `GOGNY-…` | non-relativistic | forces of finite range, and a contact force that depends on density |
| BHF fits | `BHF-…` | microscopic | bare forces between two and three nucleons |
| CompOSE tables, your own tables and polytropes | `COMPOSE-…`, `MY-…` | only $P(\varepsilon)$ | nothing is assumed |

(structure-example)=
## An example

`neustars info NL3` prints the parameters of a model with the names that stand in the tables below, and its own papers. NL3 and SLy4 have a similar saturation density but very different slopes:

**Check your numbers: One model of the RMF family and one Skyrme force**

| Quantity | Name in results | NL3 | SLy4 |
| --- | --- | --- | --- |
| $K_{0}$ | `K0` | 271.5 | 229.9 |
| $L$ | `L` | 118.5 | 45.94 |
| $M^{*}/M$ | `Mstar` | 0.595 | 0.695 |

(structure-options)=
## Where to see the parameters

- In a terminal: `neustars info NL3`, or `neustars info RMF-060`.
- In a program: `neustars.info("NL3")["params"]`.
- On the screens: [My Models](mymodels.md) can start from the numbers of any model of a family with parameters.
- `result.json` of each result holds the parameters with which it was calculated.

(structure-rmf)=
## RMF

Walecka (1974) described nuclear matter with nucleons $\psi$ that exchange a scalar meson $\sigma$, which attracts, and a vector meson $\omega$, which repels. Boguta and Bodmer (1977) added $\sigma^3$ and $\sigma^4$, without which matter is much too stiff. The $\rho$ meson separates neutrons from protons. Later terms couple the mesons with each other: $\omega^4$ makes matter softer at high density (Müller and Serot 1996), and the product of $\omega$ and $\rho$ changes the slope $L$ (Horowitz and Piekarewicz 2001). With $\hbar=c=1$ and $\tau_3=+1$ for neutrons:

**Nucleons and their couplings**

$$
\mathcal{L}_{N} = \bar\psi\left[\gamma^\mu\left(i\partial_\mu-g_\omega\omega_\mu-\frac{g_\rho}{2}\,\boldsymbol{\tau}\cdot\boldsymbol{\rho}_\mu\right)-\left(M-g_\sigma\sigma-g_\delta\,\boldsymbol{\tau}\cdot\boldsymbol{\delta}\right)\right]\psi
$$

**Free mesons**

$$
\mathcal{L}_{0} = \frac{1}{2}\left(\partial_\mu\sigma\partial^\mu\sigma-m_\sigma^2\sigma^2\right)+\frac{1}{2}\left(\partial_\mu\boldsymbol{\delta}\cdot\partial^\mu\boldsymbol{\delta}-m_\delta^2\boldsymbol{\delta}^2\right)-\frac{1}{4}\Omega_{\mu\nu}\Omega^{\mu\nu}+\frac{1}{2}m_\omega^2\omega_\mu\omega^\mu-\frac{1}{4}\boldsymbol{R}_{\mu\nu}\cdot\boldsymbol{R}^{\mu\nu}+\frac{1}{2}m_\rho^2\boldsymbol{\rho}_\mu\cdot\boldsymbol{\rho}^\mu
$$

**Self-couplings, with S = g_sigma sigma, W = g_omega^2 omega^2, Q = g_rho^2 rho^2**

$$
\mathcal{L}_{\mathrm{self}} = -\frac{A}{3}\sigma^3-\frac{B}{4}\sigma^4+\frac{C}{4}W^2+\frac{D}{4}Q^2+W\left(\alpha_1S+\frac{\alpha_1'}{2}S^2\right)+Q\left(\alpha_2S+\frac{\alpha_2'}{2}S^2+\frac{\alpha_3'}{2}W\right)
$$

In uniform matter the fields are constant numbers, and the derivatives vanish.

| Parameter | In `neustars info` | Meaning |
| --- | --- | --- |
| $M$, $m_\sigma$, $m_\omega$, $m_\rho$, $m_\delta$ | `M`, `m_sigma` ... | masses in MeV |
| $g_\sigma$, $g_\omega$, $g_\rho$, $g_\delta$ | `g_sigma` ... | couplings of nucleons and mesons |
| $A$, $B$ | `A`, `B` | $\sigma^3$ (in MeV) and $\sigma^4$: they set $K_0$ and the effective mass |
| $C$, $D$ | `C`, `D` | $\omega^4$ and $\rho^4$: stiffness at high density |
| $\alpha_3'$ | `alpha3p` | $\omega$ with $\rho$: the slope $L$ and the radius of light stars |
| $\alpha_1$, $\alpha_1'$, $\alpha_2$, $\alpha_2'$ | `alpha1`, `alpha1p`, `alpha2`, `alpha2p` | $\sigma$ with $\omega$ and with $\rho$ |

| Terms that are not zero | Examples |
| --- | --- |
| no self-couplings | H1, L1, LHS |
| $A$, $B$ | NL3, NL-SH, GM1 |
| $A$, $B$, $C$ | TM1 |
| with products of mesons | FSUGold, BigApple, BSR and G families, IOPB |
| with $\delta$ | NLδ, HA, HB, G3 |

Papers write these terms with other letters; the chapter [Conventions](#eq-conventions) changes them into each other. The equations follow in [RMF](#eq-rmf).

(structure-ddrmf)=
## DD-RMF

There are no self-couplings. Instead, each coupling is a function of the density $n$ (Typel and Wolter 1999, Lalazissis et al. 2005). In the Lagrangian above, $\mathcal{L}_{\mathrm{self}}$ is left out and $g_i$ becomes $\Gamma_i(n)$, with $u=n/n_0$:

**Couplings that depend on the density**

$$
\Gamma_{\sigma,\omega}(n) = G_i\,a_i\,\frac{1+b_i(u+d_i)^2}{1+c_i(u+d_i)^2}, \qquad \Gamma_{\rho,\delta}(n) = G_i\,e^{-a_i(u-1)}
$$

| Parameter | In `neustars info` | Meaning |
| --- | --- | --- |
| $G_i$ | `G_sigma`, `G_omega`, `G_rho`, `G_delta` | coupling at the density $n_0$ |
| $a_i$, $b_i$, $c_i$, $d_i$ | `a_sigma` ... `d_omega` | the form of the function |
| $a_\rho$, $a_\delta$ | `a_rho`, `a_delta` | how fast the coupling falls with the density |
| $n_0$ | `n0` | reference density in fm⁻³ |

Examples: DD2, DD-ME2, TW99. The chemical potentials get one more term, the rearrangement; see [the equations](#eq-ddrmf).

(structure-pc)=
## RMF point coupling

At low energies the exchange of a heavy meson looks like a contact. The mesons are left out, and powers of the densities stand in their place (Rusnak and Furnstahl 1997, Bürvenich et al. 2002, Zhao et al. 2010). In uniform matter the derivative terms of these models vanish. With the scalar density $s$, its difference $s_3$ between neutrons and protons, and $n_3=n_n-n_p$:

**Interaction energy of the models in the list**

$$
W = \frac{\alpha_S}{2}s^2+\frac{\beta_S}{3}s^3+\frac{\gamma_S}{4}s^4+\frac{\alpha_V}{2}n^2+\frac{\gamma_V}{4}n^4+\frac{\alpha_{TV}}{2}n_3^2+\frac{\alpha_{TS}}{4}s_3^2
$$

| Parameter | In `neustars info` | Meaning |
| --- | --- | --- |
| $\alpha_S$, $\beta_S$, $\gamma_S$ | `alpha_S`, `beta_S`, `gamma_S` | attraction, in the place of $\sigma$ and its self-couplings |
| $\alpha_V$, $\gamma_V$ | `alpha_V`, `gamma_V` | repulsion, in the place of $\omega$ |
| $\alpha_{TV}$, $\alpha_{TS}$ | `alpha_TV`, `alpha_TS` | difference of neutrons and protons, in the place of $\rho$ and $\delta$ |

Examples: PC-F1, PC-PK1. All terms are in [the equations](#eq-pc).

(structure-skyrme)=
## Skyrme

A force of zero range between two nucleons, expanded in their relative momentum $\mathbf{k}$, with a part that depends on the density (Vautherin and Brink 1972, Chabanat et al. 1997). $P_\sigma$ exchanges the spins, and $\mathbf{k}'$ acts to the left:

**Skyrme force, without the spin-orbit part, which vanishes in uniform matter**

$$
\begin{aligned} V ={}& t_0(1+x_0P_\sigma)\,\delta(\mathbf{r})+\frac{t_1}{2}(1+x_1P_\sigma)\left[\mathbf{k}'^2\delta(\mathbf{r})+\delta(\mathbf{r})\mathbf{k}^2\right]+t_2(1+x_2P_\sigma)\,\mathbf{k}'\cdot\delta(\mathbf{r})\mathbf{k} \\ &+\sum_i\frac{t_{3i}}{6}(1+x_{3i}P_\sigma)\,n^{\sigma_i}\delta(\mathbf{r}) \end{aligned}
$$

**Two more terms, used by the newer BSk forces**

$$
V_{45} = \frac{t_4}{2}(1+x_4P_\sigma)\left[\mathbf{k}'^2n^\beta\delta(\mathbf{r})+\delta(\mathbf{r})n^\beta\mathbf{k}^2\right]+t_5(1+x_5P_\sigma)\,\mathbf{k}'\cdot n^\gamma\delta(\mathbf{r})\mathbf{k}
$$

| Parameter | In `neustars info` | Meaning |
| --- | --- | --- |
| $t_0$, $x_0$ | `t0`, `x0` | attraction |
| $t_1$, $x_1$, $t_2$, $x_2$ | `t1`, `x1`, `t2`, `x2` | dependence on momentum: the effective mass |
| $t_{3i}$, $x_{3i}$, $\sigma_i$ | `t31`, `x31`, `sigma1` ... | repulsion that grows with the density: saturation and $K_0$ |
| $t_4$, $x_4$, $\beta$, $t_5$, $x_5$, $\gamma$ | `t4`, `x4`, `delta`, `t5`, `x5`, `gamma` | stiffer neutron matter (Goriely et al. 2009) |

Examples: SLy4, SkM*, BSk forces. The energy that follows is in [the equations](#eq-skyrme).

(structure-gogny)=
## Gogny

Two Gaussians give the force a finite range, and a contact term depends on the density (Dechargé and Gogny 1980, Blaizot et al. 1995). $P_\tau$ exchanges the isospins:

**Gogny force, without the spin-orbit part**

$$
V = \sum_{i=1}^{2}\left(W_i+B_iP_\sigma-H_iP_\tau-M_iP_\sigma P_\tau\right)e^{-r^2/\mu_i^2}+\sum_i t_{3i}(1+x_{3i}P_\sigma)\,n^{\alpha_i}\delta(\mathbf{r})
$$

| Parameter | In `neustars info` | Meaning |
| --- | --- | --- |
| $\mu_i$ | `mu1`, `mu2` | ranges in fm |
| $W_i$, $B_i$, $H_i$, $M_i$ | `W1`, `B1`, `H1`, `Mx1` ... | strengths of the four exchange terms in MeV |
| $t_{3i}$, $x_{3i}$, $\alpha_i$ | `t31`, `x31`, `alpha1` ... | the contact term |

Examples: D1, D1S, D1M. The energy is in [the equations](#eq-gogny).

(structure-bhf)=
## BHF fits

Brueckner–Hartree–Fock calculations begin with a force that was fitted to the scattering of two nucleons, and add forces between three. Only the strength of the three-nucleon force UIX was adjusted to the saturation of nuclear matter. NEUSTARS does not repeat these calculations. It uses the fits that their authors published (Li and Schulze 2008, Wei et al. 2020):

**Energy per nucleon of symmetric and of neutron matter**

$$
E(n) = a\,n+b\,n^c+d, \qquad E(n,\delta) = E_{\mathrm{SNM}}(n)+\delta^2\left[E_{\mathrm{PNM}}(n)-E_{\mathrm{SNM}}(n)\right]
$$

The name says which force was used: BOB, V18, N93 or UIX. `snm` and `pnm` in `neustars info` hold $a$, $b$, $c$ and, where there is one, $d$, and `n_min` and `n_max` the densities for which the fit holds. Fits for hot matter have the IDs `BHFT-…`; see [Hot Matter](#eq-hot).

(structure-tables)=
## Tables and polytropes

A table holds $n$, $\varepsilon$ and $P$ of star matter and nothing on how it was made, so it has no nuclear-matter properties here. A piecewise polytrope (Read et al. 2009) describes $P$ by four numbers: the pressure $p_1$ at $10^{14.7}\ \mathrm{g\,cm^{-3}}$ and three exponents $\Gamma_i$, with $P=K_i\rho^{\Gamma_i}$ in each piece. For [CompOSE](compose.md) tables, the family and the method stand in the details of each table.

(structure-own)=
## Your own models

[My Models](mymodels.md) adds a model to one of these families by its numbers, as a table, as a formula for $E(n,\delta)$, or as a program. It gets an ID that begins with `MY-`.

(structure-limits)=
## Limits

- The Lagrangians stand here for nucleons. Hyperons and Δ couple to the same mesons, as [Formalism](#eq-hyperons) shows.
- Terms that vanish in uniform matter, such as spin-orbit and derivative terms, are part of the published models but not of NEUSTARS.
- For RMF models all fields are mean fields; exchange terms are not included.

(structure-references)=
## References

The papers below introduced the families. Large collections with tests are Dutra et al. (2012) for Skyrme, Dutra et al. (2014) for RMF, and Sun et al. (2024), from which most parameter sets here are taken. Each model also has its own paper: `neustars info NL3` names it, and `references.bib` of each result holds it.

- Walecka, Annals Phys. 83 491 (1974): [A theory of highly condensed matter](https://doi.org/10.1016/0003-4916(74)90208-5)
- Boguta, Bodmer, Nucl.Phys.A 292 413 (1977): [Relativistic calculation of nuclear matter and the nuclear surface](https://doi.org/10.1016/0375-9474(77)90626-1)
- Mueller, Serot, Nucl.Phys.A 606 508 (1996): [Relativistic mean field theory and the high density nuclear equation of state](https://doi.org/10.1016/0375-9474(96)00187-X)
- Horowitz, Piekarewicz, Phys.Rev.Lett. 86 5647 (2001): [Neutron star structure and the neutron radius of Pb-208](https://doi.org/10.1103/PhysRevLett.86.5647)
- Typel, Wolter, Nucl.Phys.A 656 331 (1999): [Relativistic mean field calculations with density dependent meson nucleon coupling](https://doi.org/10.1016/S0375-9474(99)00310-3)
- Lalazissis, Niksic, Vretenar et al., Phys.Rev.C 71 024312 (2005): [New relativistic mean-field interaction with density-dependent meson-nucleon couplings](https://doi.org/10.1103/PhysRevC.71.024312)
- Rusnak, Furnstahl, Nucl.Phys.A 627 495 (1997): [Relativistic point coupling models as effective theories of nuclei](https://doi.org/10.1016/S0375-9474(97)00598-8)
- Burvenich, Madland, Maruhn et al., Phys.Rev.C 65 044308 (2002): [Nuclear ground state observables and QCD scaling in a refined relativistic point coupling model](https://doi.org/10.1103/PhysRevC.65.044308)
- Zhao, Li, Yao et al., Phys.Rev.C 82 054319 (2010): [New parametrization for the nuclear covariant energy density functional with point-coupling interaction](https://doi.org/10.1103/PhysRevC.82.054319)
- Vautherin, Brink, Phys.Rev.C 5 626 (1972): [Hartree-Fock calculations with Skyrme's interaction. 1. Spherical nuclei](https://doi.org/10.1103/PhysRevC.5.626)
- Chabanat, Meyer, Bonche et al., Nucl.Phys.A 627 710 (1997): [A Skyrme parametrization from subnuclear to neutron star densities](https://doi.org/10.1016/S0375-9474(97)00596-4)
- Goriely, Chamel, Pearson, Phys.Rev.Lett. 102 152503 (2009): [Skyrme-Hartree-Fock-Bogoliubov nuclear mass formulas: Crossing the 0.6 MeV threshold with microscopically deduced pairing](https://doi.org/10.1103/PhysRevLett.102.152503)
- Dechargé, Gogny, Phys.Rev.C 21 1568 (1980): [Hartree-Fock-Bogolyubov calculations with the D1 effective interaction on spherical nuclei](https://doi.org/10.1103/PhysRevC.21.1568)
- Blaizot, Berger, Decharge et al., Nucl.Phys.A 591 435 (1995): [Microscopic and macroscopic determinations of nuclear compressibility](https://doi.org/10.1016/0375-9474(95)00294-B)
- Li, Schulze, Phys.Rev.C 78 028801 (2008): [Neutron star structure with modern nucleonic three-body forces](https://doi.org/10.1103/PhysRevC.78.028801)
- Wei, Lu, Burgio et al., Eur.Phys.J.A 56 63 (2020): [Are nuclear matter properties correlated to neutron star observables?](https://doi.org/10.1140/epja/s10050-020-00058-3)
- Read, Lackey, Owen et al., Phys.Rev.D 79 124032 (2009): [Constraints on a phenomenologically parameterized neutron-star equation of state](https://doi.org/10.1103/PhysRevD.79.124032)
- Dutra, Lourenco, Sa Martins et al., Phys.Rev.C 85 035201 (2012): [Skyrme Interaction and Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.85.035201)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)
- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)
