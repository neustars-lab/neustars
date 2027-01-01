# Equations

The equations that NEUSTARS solves, chapter by chapter, with the papers behind them. Parameters of the models are explained in [Structure of the Models](structure.md), and all results in [Quantities](quantities.md).

(eq-units)=
## Conventions and Units

Nuclear energies are in $\mathrm{MeV}$, densities in $\mathrm{fm}^{-3}$. Equations of matter keep $\hbar c = 197.3269804\ \mathrm{MeV\,fm}$; $c=1$ otherwise. Equations of stars use $G=c=1$ and kilometres.

The asymmetry is ${\delta}$. It is 0 in symmetric matter (SNM) and 1 in pure neutron matter (PNM).

**Density and asymmetry**

$$
{n} = n_n+n_p, \qquad {\delta} = \frac{n_n-n_p}{n}, \qquad {Y_p} = \frac{1-\delta}{2}
$$

**Fermi momentum of one species with spin 1/2**

$$
k_{F,i} = (3\pi^2 n_i)^{1/3}
$$

A free gas of particles with mass $m$ enters nearly every model below. Here $k=\hbar c\,k_F$ and $E_F=\sqrt{k^2+m^2}$.

**Energy density of a free Fermi gas**

$$
\varepsilon_{\mathrm{gas}} = \frac{1}{8\pi^2(\hbar c)^3}\left[kE_F(2k^2+m^2)-m^4\,\mathrm{arsinh}\frac{k}{m}\right]
$$

**Scalar density of a free Fermi gas**

$$
n_{s} = \frac{m}{2\pi^2(\hbar c)^3}\left[kE_F-m^2\,\mathrm{arsinh}\frac{k}{m}\right]
$$

**Pressure of a free Fermi gas**

$$
P_{\mathrm{gas}} = \frac{1}{4}\left(E_F\,n-m\,n_{s}\right)
$$

For stars, $1\ \mathrm{MeV\,fm^{-3}}$ becomes $\mathrm{km}^{-2}$ with $G/c^4$, and a frequency is $f=\omega c/2\pi$ with $\omega$ in $\mathrm{km}^{-1}$. The code uses $G=6.67430\times10^{-11}\ \mathrm{m^3\,kg^{-1}\,s^{-2}}$ and $M_\odot=1.98841\times10^{30}\ \mathrm{kg}$.

(eq-matter)=
## Nuclear Matter from E(n, δ)

Each model gives the energy per nucleon ${E}(n,\delta)$ without the rest mass. All properties are derivatives of it.

**Saturation density: the minimum of symmetric matter**

$$
\left.\frac{\partial E(n,0)}{\partial n}\right|_{{n_0}} = 0, \qquad y = \frac{n-n_0}{3n_0}
$$

**Symmetric matter around saturation**

$$
E(n,0) = {E_0}+\frac{{K_0}}{2}y^2+\frac{{Q_0}}{6}y^3+\frac{{Z_0}}{24}y^4+\frac{{H_0}}{120}y^5+\cdots
$$

**Symmetry energy**

$$
{S_2}(n) = \frac{1}{2}\left.\frac{\partial^2E}{\partial\delta^2}\right|_{\delta=0} = {J}+{L}\,y+\frac{{K_{\mathrm{sym}}}}{2}y^2+\frac{{Q_{\mathrm{sym}}}}{6}y^3+\frac{{Z_{\mathrm{sym}}}}{24}y^4+\frac{{H_{\mathrm{sym}}}}{120}y^5+\cdots
$$

**The difference of neutron and symmetric matter**

$$
{S_1}(n) = E(n,1)-E(n,0) = {J_1}+{L_1}\,y+\frac{{K_{\mathrm{sym},1}}}{2}y^2+\frac{{Q_{\mathrm{sym},1}}}{6}y^3+\frac{{Z_{\mathrm{sym},1}}}{24}y^4+\cdots
$$

$S_1$ and $S_2$ are equal if $E$ goes exactly with $\delta^2$. The next term says how far that is from true:

**Quartic symmetry energy**

$$
{S_4} = \frac{1}{24}\left.\frac{\partial^4E}{\partial\delta^4}\right|_{\delta=0,\,n_0}, \qquad {L_4} = 3n_0\left.\frac{\mathrm{d}S_4}{\mathrm{d}n}\right|_{n_0}
$$

**Pressure and energy density**

$$
{P} = n^2\frac{\partial E}{\partial n}, \qquad {\varepsilon} = n\,(E+M)
$$

**Chemical potentials**

$$
{\mu_n} = \frac{\partial\varepsilon}{\partial n}+\frac{1-\delta}{n}\frac{\partial\varepsilon}{\partial\delta}, \qquad {\mu_p} = \frac{\partial\varepsilon}{\partial n}-\frac{1+\delta}{n}\frac{\partial\varepsilon}{\partial\delta}
$$

**Speed of sound at fixed asymmetry**

$$
{c_s^2} = \frac{\partial P/\partial n}{E+M+n\,\partial E/\partial n}
$$

The curves against density use the same derivatives at each $n$. $K(n)$ is the second derivative alone, without the term $18P/n$, so it is not the full incompressibility away from $n_0$.

**Curves against density**

$$
\begin{aligned} {K}(n) &= 9n^2\frac{\partial^2E}{\partial n^2}, & {Q}(n) &= 27n^3\frac{\partial^3E}{\partial n^3}, \\ L(n) &= 3n\frac{\mathrm{d}S_2}{\mathrm{d}n}, & K_{\mathrm{sym}}(n) &= 9n^2\frac{\mathrm{d}^2S_2}{\mathrm{d}n^2}, & Q_{\mathrm{sym}}(n) &= 27n^3\frac{\mathrm{d}^3S_2}{\mathrm{d}n^3} \end{aligned}
$$

**Isospin incompressibility**

$$
{K_\tau} = K_{\mathrm{sym}}-6L-\frac{Q_0}{K_0}L, \qquad {K_{\mathrm{asy}}} = K_{\mathrm{sym}}-6L
$$

**Neutron matter at the saturation density**

$$
\begin{aligned} {E_{N0}} &= E(n_0,1), & {P_{N0}} &= n_0^2\,\partial_nE(n_0,1), \\ {K_{N0}} &= 9n_0^2\,\partial_n^2E(n_0,1), & {Q_{N0}} &= 27n_0^3\,\partial_n^3E(n_0,1) \end{aligned}
$$

**Effective-mass splitting, taken at asymmetry 0.1**

$$
{\frac{\Delta M^*_{\mathrm{np}}}{M\delta}} = \left.\frac{M^*_n-M^*_p}{M\,\delta}\right|_{n_0,\ \delta=0.1}
$$

**Papers**

- Dutra, Lourenco, Sa Martins et al., Phys.Rev.C 85 035201 (2012): [Skyrme Interaction and Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.85.035201)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)
- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)
- Chen, Ko, Li et al., Phys.Rev.C 82 024321 (2010): [Density slope of the nuclear symmetry energy from the neutron skin thickness of heavy nuclei](https://doi.org/10.1103/PhysRevC.82.024321)

(eq-rmf)=
## RMF with Meson Self-couplings

Nucleons move in the mean fields of $\sigma$, $\omega$, $\rho$ and, in some models, $\delta$ mesons. Fields are in $\mathrm{MeV}$, couplings have no unit. The letters $A$, $B$, $C$, $D$ and $\alpha_i$ are those of the code; the chapter on conventions gives the others.

**Effective masses (upper sign: neutrons)**

$$
M^*_{n,p} = M-g_\sigma{\sigma}\mp g_\delta{\delta}
$$

**Energy of the scalar field**

$$
V = \frac{\sigma^2}{(\hbar c)^3}\left[\frac{m_\sigma^2}{2}+\sigma\left(\frac{A}{3}+\frac{B\sigma}{4}\right)\right]
$$

**Terms of the omega field**

$$
F = \frac{\omega^2}{(\hbar c)^3}\left[\frac{m_\omega^2}{2}+g_\omega^2\left(g_\sigma\sigma\left(\alpha_1+\frac{\alpha_1' g_\sigma\sigma}{2}\right)+\frac{C g_\omega^2\omega^2}{4}\right)\right]
$$

**Terms of the rho field**

$$
G = \frac{\rho^2}{(\hbar c)^3}\left[\frac{m_\rho^2}{2}+g_\rho^2\left(g_\sigma\sigma\left(\alpha_2+\frac{\alpha_2' g_\sigma\sigma}{2}\right)+\frac{\alpha_3' g_\omega^2\omega^2}{2}+\frac{D g_\rho^2\rho^2}{4}\right)\right]
$$

**Energy density**

$$
\varepsilon = \sum_{i=n,p}\varepsilon_{\mathrm{gas}}(M^*_i)+g_\omega{\omega} n+\frac{g_\rho}{2}{\rho}(n_n-n_p)+V-F-G+\frac{m_\delta^2\delta^2}{2(\hbar c)^3}
$$

The fields make this energy stationary. $n_{s,i}$ is the scalar density of the gas with mass $M^*_i$.

**Field equations**

$$
\begin{aligned} \partial_\sigma(V-F-G) &= g_\sigma(n_{s,n}+n_{s,p}), & \partial_\omega(F+G) &= g_\omega n, \\ \partial_\rho G &= \frac{g_\rho}{2}(n_n-n_p), & \frac{m_\delta^2\delta}{(\hbar c)^3} &= g_\delta(n_{s,n}-n_{s,p}) \end{aligned}
$$

**Chemical potentials (upper sign: neutrons)**

$$
\mu_{n,p} = \sqrt{k_{n,p}^2+M^{*2}_{n,p}}+g_\omega\omega\pm\frac{g_\rho}{2}\rho, \qquad P = \sum_i\mu_in_i-\varepsilon
$$

**Papers**

- Walecka, Annals Phys. 83 491 (1974): [A theory of highly condensed matter](https://doi.org/10.1016/0003-4916(74)90208-5)
- Boguta, Bodmer, Nucl.Phys.A 292 413 (1977): [Relativistic calculation of nuclear matter and the nuclear surface](https://doi.org/10.1016/0375-9474(77)90626-1)
- Mueller, Serot, Nucl.Phys.A 606 508 (1996): [Relativistic mean field theory and the high density nuclear equation of state](https://doi.org/10.1016/0375-9474(96)00187-X)
- Horowitz, Piekarewicz, Phys.Rev.Lett. 86 5647 (2001): [Neutron star structure and the neutron radius of Pb-208](https://doi.org/10.1103/PhysRevLett.86.5647)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)
- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)

(eq-ddrmf)=
## RMF with Density-dependent Couplings

The couplings change with $u=n/n_0$; there are no self-couplings.

**Couplings of the sigma and omega mesons**

$$
\Gamma_i(n) = G_i\,a_i\frac{1+b_i(u+d_i)^2}{1+c_i(u+d_i)^2}, \qquad i=\sigma,\omega
$$

**Couplings of the rho and delta mesons**

$$
{\Gamma_\rho}(n) = G_\rho\,e^{-a_\rho(u-1)}, \qquad \Gamma_\delta(n) = G_\delta\,e^{-a_\delta(u-1)}
$$

**Fields**

$$
\sigma = (\hbar c)^3\frac{{\Gamma_\sigma}{n_s}}{m_\sigma^2}, \quad \omega = (\hbar c)^3\frac{{\Gamma_\omega}n}{m_\omega^2}, \quad \rho = (\hbar c)^3\frac{\Gamma_\rho(n_n-n_p)}{2m_\rho^2}
$$

**Energy density**

$$
\varepsilon = \sum_i\varepsilon_{\mathrm{gas}}(M^*_i)+\frac{m_\sigma^2\sigma^2-m_\omega^2\omega^2-m_\rho^2\rho^2+m_\delta^2\delta^2}{2(\hbar c)^3}+\Gamma_\omega\omega n+\frac{\Gamma_\rho}{2}\rho(n_n-n_p)
$$

Because the couplings depend on density, the chemical potentials have one more term, the rearrangement $\Sigma_R$. Without it the pressure would not agree with the energy.

**Rearrangement term**

$$
\Sigma_R = -\frac{\mathrm{d}\Gamma_\sigma}{\mathrm{d}n}\sigma n_s+\frac{\mathrm{d}\Gamma_\omega}{\mathrm{d}n}\omega n+\frac{1}{2}\frac{\mathrm{d}\Gamma_\rho}{\mathrm{d}n}\rho(n_n-n_p)-\frac{\mathrm{d}\Gamma_\delta}{\mathrm{d}n}\delta(n_{s,n}-n_{s,p})
$$

**Chemical potentials (upper sign: neutrons)**

$$
\mu_{n,p} = \sqrt{k_{n,p}^2+M^{*2}_{n,p}}+\Gamma_\omega\omega\pm\frac{\Gamma_\rho}{2}\rho+\Sigma_R
$$

**Papers**

- Typel, Wolter, Nucl.Phys.A 656 331 (1999): [Relativistic mean field calculations with density dependent meson nucleon coupling](https://doi.org/10.1016/S0375-9474(99)00310-3)
- Lalazissis, Niksic, Vretenar et al., Phys.Rev.C 71 024312 (2005): [New relativistic mean-field interaction with density-dependent meson-nucleon couplings](https://doi.org/10.1103/PhysRevC.71.024312)
- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)

(eq-pc)=
## RMF with Point Couplings

Contact terms take the place of the mesons. With $s=n_{s,n}+n_{s,p}$, $s_3=n_{s,n}-n_{s,p}$ and $n_3=n_n-n_p$ (the powers of $\hbar c$ that give each term the unit $\mathrm{MeV\,fm^{-3}}$ are left out):

**Interaction energy**

$$
\begin{aligned} W ={}& \frac{\alpha_S}{2}s^2+\frac{\beta_S}{3}s^3+\frac{\gamma_S}{4}s^4+\frac{\alpha_V}{2}n^2+\frac{\gamma_V}{4}n^4+\frac{\alpha_{TV}}{2}n_3^2+\frac{\gamma_{TV}}{4}n_3^4 \\ &+\frac{\alpha_{TS}}{4}s_3^2+\eta_1sn^2+\eta_2s^2n^2+\eta_3sn_3^2 \end{aligned}
$$

**Effective mass and energy density**

$$
M^*_i = M+\frac{\partial W}{\partial n_{s,i}}, \qquad \varepsilon = \sum_i\varepsilon_{\mathrm{gas}}(M^*_i)+W-\sum_in_{s,i}\frac{\partial W}{\partial n_{s,i}}
$$

**Chemical potentials (upper sign: neutrons)**

$$
\mu_{n,p} = \sqrt{k_{n,p}^2+M^{*2}_{n,p}}+\frac{\partial W}{\partial n}\pm\frac{\partial W}{\partial n_3}
$$

**Papers**

- Burvenich, Madland, Maruhn et al., Phys.Rev.C 65 044308 (2002): [Nuclear ground state observables and QCD scaling in a refined relativistic point coupling model](https://doi.org/10.1103/PhysRevC.65.044308)
- Zhao, Li, Yao et al., Phys.Rev.C 82 054319 (2010): [New parametrization for the nuclear covariant energy density functional with point-coupling interaction](https://doi.org/10.1103/PhysRevC.82.054319)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)

(eq-skyrme)=
## Skyrme

A zero-range force. Up to three terms $t_{3i}$ depend on density; $t_4$ and $t_5$ are used only by the newer BSk forces.

**Shorthand**

$$
x = \frac{1-\delta}{2}, \quad H_k = 2^{k-1}\left[x^k+(1-x)^k\right], \quad c = \left(\frac{3\pi^2}{2}\right)^{2/3}, \quad \begin{aligned} a &= t_1(x_1+2)+t_2(x_2+2) \\ b &= t_2\left(x_2+\tfrac{1}{2}\right)-t_1\left(x_1+\tfrac{1}{2}\right) \end{aligned}
$$

**Energy per nucleon**

$$
\begin{aligned} E ={}& \frac{3}{5}\frac{\hbar^2}{2M}c\,n^{2/3}H_{5/3}+\frac{t_0}{4}n\left[x_0+2-\left(x_0+\tfrac{1}{2}\right)H_2\right] \\ &+\sum_i\frac{t_{3i}}{24}n^{\sigma_i+1}\left[x_{3i}+2-\left(x_{3i}+\tfrac{1}{2}\right)H_2\right]+\frac{3c}{40}n^{5/3}\left[aH_{5/3}+bH_{8/3}\right] \\ &+\frac{3c\,t_4}{40}n^{5/3+\beta}\left[(x_4+2)H_{5/3}-\left(x_4+\tfrac{1}{2}\right)H_{8/3}\right] \\ &+\frac{3c\,t_5}{40}n^{5/3+\gamma}\left[(x_5+2)H_{5/3}+\left(x_5+\tfrac{1}{2}\right)H_{8/3}\right] \end{aligned}
$$

**Landau effective mass without the terms of t4 and t5; the fraction is 1-x for neutrons and x for protons**

$$
\frac{M}{M^*_\tau} = 1+\frac{2M}{\hbar^2}\,\frac{n}{4}\left[\frac{a}{2}+b\,x_\tau\right], \qquad x_n=1-x,\quad x_p=x
$$

The exponent written $\beta$ here is the parameter "delta" of the model files.

**Papers**

- Chabanat, Meyer, Bonche et al., Nucl.Phys.A 627 710 (1997): [A Skyrme parametrization from subnuclear to neutron star densities](https://doi.org/10.1016/S0375-9474(97)00596-4)
- Dutra, Lourenco, Sa Martins et al., Phys.Rev.C 85 035201 (2012): [Skyrme Interaction and Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.85.035201)

(eq-gogny)=
## Gogny

Two Gaussians of range $\mu_i$ with exchange terms $W_i$, $B_i$, $H_i$, $M_i$, and up to two contact terms that depend on density. Here $k_F=(3\pi^2n/2)^{1/3}$, and $k_n$, $k_p$ are the Fermi momenta.

**Energy per nucleon**

$$
\begin{aligned} E ={}& \frac{3}{5}\frac{\hbar^2k_F^2}{2M}H_{5/3}+\sum_i\frac{t_{3i}}{4}n^{\alpha_i+1}\left[x_{3i}+2-\left(x_{3i}+\tfrac{1}{2}\right)H_2\right] \\ &+\sum_i\left\{\frac{\pi^{3/2}}{2}n\mu_i^3(\mathcal{A}_i+\mathcal{B}_i\delta^2)-\frac{\mathcal{C}_i\left[e(k_n\mu_i)+e(k_p\mu_i)\right]-\mathcal{D}_i\,\bar{e}(k_n\mu_i,k_p\mu_i)}{2(k_F\mu_i)^3}\right\} \end{aligned}
$$

**Combinations of the exchange terms**

$$
\begin{aligned} \mathcal{A} &= \tfrac{1}{4}(4W+2B-2H-M), & \mathcal{B} &= -\tfrac{1}{4}(2H+M), \\ \mathcal{C} &= \frac{W+2B-H-2M}{\sqrt{\pi}}, & \mathcal{D} &= \frac{H+2M}{\sqrt{\pi}} \end{aligned}
$$

**Exchange integrals**

$$
\begin{aligned} e(\eta) &= \frac{\sqrt{\pi}}{2}\eta^3\,\mathrm{erf}\,\eta+\left(\frac{\eta^2}{2}-1\right)e^{-\eta^2}-\frac{3}{2}\eta^2+1 \\ \bar{e}(a,b) &= \sum_{s=\pm1}s\left[\frac{\sqrt{\pi}}{2}(a^3+s\,b^3)\,\mathrm{erf}\frac{a+s\,b}{2}+(a^2+b^2-s\,ab-2)\,e^{-(a+s\,b)^2/4}\right] \end{aligned}
$$

**Papers**

- Dechargé, Gogny, Phys.Rev.C 21 1568 (1980): [Hartree-Fock-Bogolyubov calculations with the D1 effective interaction on spherical nuclei](https://doi.org/10.1103/PhysRevC.21.1568)
- Blaizot, Berger, Decharge et al., Nucl.Phys.A 591 435 (1995): [Microscopic and macroscopic determinations of nuclear compressibility](https://doi.org/10.1016/0375-9474(95)00294-B)

(eq-bhf)=
## BHF Fits

Brueckner-Hartree-Fock results are used through published fits, once for symmetric and once for neutron matter.

**Energy per nucleon**

$$
E_{\mathrm{SNM,\,PNM}}(n) = a\,n+b\,n^c+d, \qquad E(n,\delta) = E_{\mathrm{SNM}}+\delta^2\left(E_{\mathrm{PNM}}-E_{\mathrm{SNM}}\right)
$$

The fits hold from about 0.08 to $1.2\ \mathrm{fm}^{-3}$. Properties at saturation are the values that the papers quote, or come from a second fit near $n_0$ where there is one; they go only to second order.

**Papers**

- Li, Schulze, Phys.Rev.C 78 028801 (2008): [Neutron star structure with modern nucleonic three-body forces](https://doi.org/10.1103/PhysRevC.78.028801)
- Wei, Lu, Burgio et al., Eur.Phys.J.A 56 63 (2020): [Are nuclear matter properties correlated to neutron star observables?](https://doi.org/10.1140/epja/s10050-020-00058-3)

(eq-tables)=
## EOS Tables and Polytropes

A table of $n$, $\varepsilon$ and $P$ goes to the star equations without a calculation of beta equilibrium. If it starts below $10^{-6}\ \mathrm{fm^{-3}}$, it has its own crust and is used as it is. Otherwise the chosen crust is joined at the first density of the table, but not below $0.06\ \mathrm{fm^{-3}}$.

**Piecewise polytrope**

$$
P = K_i\rho^{\Gamma_i}, \qquad \mathrm{d}\!\left(\frac{\varepsilon}{\rho}\right) = \frac{P}{\rho^2}\,\mathrm{d}\rho, \qquad \varepsilon = (1+a_i)\rho c^2+\frac{P}{\Gamma_i-1}
$$

There are three pieces above the SLy crust. They meet at $\rho_1=10^{14.7}$ and $\rho_2=10^{15}\ \mathrm{g\,cm^{-3}}$, and $p_1$ is the pressure at $\rho_1$. The constants $K_i$ and $a_i$ make $P$ and $\varepsilon$ continuous.

**Papers**

- Read, Lackey, Owen et al., Phys.Rev.D 79 124032 (2009): [Constraints on a phenomenologically parameterized neutron-star equation of state](https://doi.org/10.1103/PhysRevD.79.124032)
- Douchin, Haensel, Astron.Astrophys. 380 151 (2001): [A unified equation of state of dense matter and neutron star structure](https://doi.org/10.1051/0004-6361:20011402)

(eq-conventions)=
## Conventions of Couplings, and Couplings from Saturation Properties

Papers write the same Lagrangian with different letters. NEUSTARS turns each into the letters of the RMF chapter. $g_\sigma$ is positive.

**NL3 and TM1 style**

$$
A = -g_2\hbar c, \quad B = g_3, \quad C = \frac{c_3}{g_\omega^4}, \quad \alpha_3' = 2\Lambda_v
$$

**FSUGold and IU-FSU style**

$$
A = \frac{\kappa g_\sigma^3}{2}, \quad B = \frac{\lambda g_\sigma^4}{6}, \quad C = \frac{\zeta}{6}, \quad \alpha_3' = 2\Lambda_v
$$

**Glendenning style**

$$
A = b\,Mg_\sigma^3, \quad B = c\,g_\sigma^4
$$

**Ratios of coupling and mass, with b and c as above**

$$
g_i = \sqrt{C_i^2}\,\frac{m_i}{\hbar c}, \qquad i=\sigma,\omega,\rho
$$

**E-RMF style (G1, G2, G3, IOPB)**

$$
\begin{aligned} A &= \frac{\kappa_3m_\sigma^2g_\sigma}{2M}, & B &= \frac{\kappa_4m_\sigma^2g_\sigma^2}{6M^2}, & C &= \frac{\zeta_0}{6g_\omega^2}, & \alpha_1 &= \frac{\eta_1m_\omega^2}{2Mg_\omega^2}, \\ \alpha_1' &= \frac{\eta_2m_\omega^2}{2M^2g_\omega^2}, & \alpha_2 &= \frac{\eta_\rho m_\rho^2}{2Mg_\rho^2}, & \alpha_3' &= 2\Lambda_\omega, & g_\delta &\to \frac{g_\delta}{2} \end{aligned}
$$

**BSR and FSUGZ style**

$$
\begin{aligned} A &= \frac{\bar\kappa g_\sigma^3\hbar c}{2}, & B &= \frac{\bar\lambda g_\sigma^4}{6}, & C &= \frac{\zeta}{6}, & D &= \frac{\xi}{6}, & \alpha_1 &= a_1\hbar c, \\ \alpha_1' &= a_1', & \alpha_2 &= a_2\hbar c, & \alpha_2' &= a_2', & \alpha_3' &= a_3' \end{aligned}
$$

The other way round, six saturation properties give the couplings of an RMF model with $\sigma$, $\omega$, $\rho$ and the $\omega$-$\rho$ term. $\Phi=M-M^*$, $E_F$ and $k$ are taken at $n_0$.

**Omega coupling**

$$
\mathcal{W} = {E_0}+M-E_F, \qquad g_\omega^2 = \frac{\mathcal{W}m_\omega^2}{n_0(\hbar c)^3-C\mathcal{W}^3}
$$

**Sigma coupling and self-couplings**

$$
\begin{aligned} a\Phi+b\Phi^2+c\,\Phi^3 &= (\hbar c)^3n_s, \\ \frac{a}{2}\Phi^2+\frac{b}{3}\Phi^3+\frac{c}{4}\Phi^4 &= (\hbar c)^3(P_{\mathrm{gas}}+F), \end{aligned} \qquad a = \frac{m_\sigma^2}{g_\sigma^2},\quad b = \frac{A}{g_\sigma^3},\quad c = \frac{B}{g_\sigma^4}
$$

The first line is the field equation, the second says that the pressure is zero. $K_0$ gives the third condition.

**Rho coupling and mixing**

$$
{J} = \frac{k^2}{6E_F}+\frac{g_\rho^2n_0(\hbar c)^3}{8m_\rho^{*2}}, \qquad m_\rho^{*2} = m_\rho^2+\alpha_3'g_\rho^2\mathcal{W}^2
$$

$L$ then fixes $\alpha_3'$.

**Papers**

- Sun, Bhattiprolu, Lattimer, Phys.Rev.C 109 055801 (2024): [Compiled properties of nucleonic matter and nuclear and neutron star models from nonrelativistic and relativistic interactions](https://doi.org/10.1103/PhysRevC.109.055801)
- Glendenning, Moszkowski, Phys.Rev.Lett. 67 2414 (1991): [Reconciliation of neutron star masses and binding of the lambda in hypernuclei](https://doi.org/10.1103/PhysRevLett.67.2414)
- Mueller, Serot, Nucl.Phys.A 606 508 (1996): [Relativistic mean field theory and the high density nuclear equation of state](https://doi.org/10.1016/0375-9474(96)00187-X)
- Dutra, Lourenço, Avancini et al., Phys.Rev.C 90 055203 (2014): [Relativistic Mean-Field Hadronic Models under Nuclear Matter Constraints](https://doi.org/10.1103/PhysRevC.90.055203)

(eq-beta)=
## Beta Equilibrium and Direct Urca

Cold matter of neutrons, protons, electrons and muons without neutrinos.

**Equilibrium and charge**

$$
{\mu_n}-{\mu_p} = {\mu_e} = \mu_\mu, \qquad n_p = n_e+n_\mu
$$

**Pressure**

$$
P = \sum_i\mu_in_i-\varepsilon, \qquad i=n,p,e,\mu
$$

Muons appear at ${n_\mu}$, where $\mu_e = m_\mu = 105.66\ \mathrm{MeV}$.

**Threshold of the direct Urca process**

$$
{k_{F,n}} = {k_{F,p}}+{k_{F,e}}\ \ ({n_{\mathrm{DU}}}), \qquad k_{F,n} = k_{F,p}+{k_{F,\mu}}\ \ ({n_{\mathrm{DU},\mu}})
$$

Above the threshold neutrons can decay and conserve momentum, and the star cools fast. A mass such as ${M_{\mathrm{DU}}}$ is that of the star whose centre just reaches the threshold; it is read from the calculated sequence by linear interpolation.

If a model has no protons left at some density, NEUSTARS goes on with pure neutron matter. The table ends where $P$ no longer rises.

**Papers**

- Lattimer, Pethick, Prakash et al., Phys.Rev.Lett. 66 2701 (1991): [Direct URCA process in neutron stars](https://doi.org/10.1103/PhysRevLett.66.2701)

(eq-crust)=
## Crust and Transition

Uniform matter is stable against clumping while $V_{\mathrm{ther}}$ is positive.

**Thermodynamic method**

$$
V_{\mathrm{ther}} = 2n\frac{\partial E}{\partial n}+n^2\frac{\partial^2E}{\partial n^2}-\left(n\frac{\partial^2E}{\partial n\,\partial\delta}\right)^2\left(\frac{\partial^2E}{\partial\delta^2}\right)^{-1}
$$

The transition density ${n_t}$ is where $V_{\mathrm{ther}}$ last turns positive between 0.03 and $0.16\ \mathrm{fm}^{-3}$ along beta equilibrium, and ${P_t}$ is the pressure there. If there is no such place, the crust is joined at $0.08\ \mathrm{fm}^{-3}$. Matter with hyperons uses the transition of its nucleons.

Below $n_t$ the EOS is a crust table: outer crust of Haensel, Zdunik and Dobaczewski (HZD) or Baym, Pethick and Sutherland (BPS) with the inner crust of Negele and Vautherin (NV), or SLy for both. These crusts were made with other nuclear forces than the core, so their chemical potential $\mu=(\varepsilon+P)/n$ is seldom that of the core at $n_t$. A jump there would make the radius wrong by up to 0.3 km. The crust table is therefore used only up to a density $n_1$, and a smooth curve leads from there to the core:

**Joint of crust and core**

$$
n=\frac{dP}{d\mu},\qquad \varepsilon=n\mu-P
$$

$P(\mu)$ is a cubic with the right $P$ and $n$ at both ends, and $n_1$ is the highest density of the crust table for which $n$ rises all along it. If there is none, $n$ rises from $n_1$ as the sum of a straight line and a power of $\mu-\mu_1$. A few cores have no pressure at $n_t$. Then the crust is joined with a jump, and a note says so. Hot matter keeps that jump. It has a cold crust, joined at $0.06\ \mathrm{fm}^{-3}$ (BHF fits: 0.08).

**Papers**

- Kubis, Phys.Rev.C 76 025801 (2007): [The nuclear symmetry energy and stability of matter in neutron star](https://doi.org/10.1103/PhysRevC.76.025801)
- Haensel, Zdunik, Dobaczewski, Astron.Astrophys. 222 353 (1989): [Composition and equation of state of cold catalyzed matter below neutron drip](https://ui.adsabs.harvard.edu/abs/1989A%26A...222..353H/abstract)
- Negele, Vautherin, Nucl.Phys.A 207 298 (1973): [Neutron star matter at subnuclear densities](https://doi.org/10.1016/0375-9474(73)90349-7)
- Baym, Pethick, Sutherland, Astrophys.J. 170 299 (1971): [The Ground state of matter at high densities: Equation of state and stellar models](https://doi.org/10.1086/151216)
- Douchin, Haensel, Astron.Astrophys. 380 151 (2001): [A unified equation of state of dense matter and neutron star structure](https://doi.org/10.1051/0004-6361:20011402)

(eq-hyperons)=
## Hyperons and Delta

Hyperons, and the $\Delta$ if chosen, are added to an RMF model. They have the same fields with other couplings, and a field $\phi$ that acts between hyperons ($m_\phi=1019.461\ \mathrm{MeV}$).

**Effective mass (nucleons also have the delta field)**

$$
M^*_B = M_B-{x_{\sigma B}}\,g_\sigma\sigma
$$

**Chemical equilibrium**

$$
\mu_B = \mu_n-q_B\mu_e = \sqrt{k_B^2+M^{*2}_B}+{x_{\omega B}}\,g_\omega\omega+{x_{\rho B}}\,g_\rho I_{3B}\rho+g_{\phi B}\phi
$$

Here $I_3=+\frac{1}{2}$ for the neutron. All baryons count one in $n$, and the total charge is zero.

**Phi field; its energy is added to that of the RMF chapter**

$$
\phi = \frac{(\hbar c)^3}{m_\phi^2}\sum_Bg_{\phi B}n_B, \qquad \varepsilon_\phi = \phi\sum_Bg_{\phi B}n_B-\frac{m_\phi^2\phi^2}{2(\hbar c)^3}
$$

**The scalar coupling follows from the potential depth at saturation**

$$
{U_B} = x_{\omega B}\,{g_\omega\omega_0}-x_{\sigma B}\,{g_\sigma\sigma_0}
$$

The usual depths are $U_\Lambda=-28$, $U_\Sigma=+30$, $U_\Xi=-18$ and $U_\Delta=-98\ \mathrm{MeV}$.

**SU(6) quark model**

$$
x_{\omega\Lambda} = x_{\omega\Sigma} = \frac{2}{3}, \quad x_{\omega\Xi} = \frac{1}{3}, \quad x_{\omega\Delta} = 1, \quad \frac{g_{\phi\Lambda}}{g_\omega} = \frac{g_{\phi\Sigma}}{g_\omega} = -\frac{\sqrt2}{3}, \quad \frac{g_{\phi\Xi}}{g_\omega} = -\frac{2\sqrt2}{3}
$$

**SU(3) flavour symmetry**

$$
\begin{gathered} x_{\omega B} = \frac{\cos\theta_v+\sin\theta_v\,v_B}{\cos\theta_v+\sin\theta_v\,v_N}, \qquad {\frac{g_{\phi B}}{g_\omega}} = \frac{-\sin\theta_v+\cos\theta_v\,v_B}{\cos\theta_v+\sin\theta_v\,v_N} \\ v_N = \frac{(4\alpha_v-1)z}{\sqrt3},\quad v_\Lambda = -\frac{2(1-\alpha_v)z}{\sqrt3},\quad v_\Sigma = \frac{2(1-\alpha_v)z}{\sqrt3},\quad v_\Xi = -\frac{(1+2\alpha_v)z}{\sqrt3} \end{gathered}
$$

Then $x_\rho$ is 1 for nucleons, 0 for $\Lambda$, $\alpha_v$ for $\Sigma$ and $2\alpha_v-1$ for $\Xi$. In SU(6) it is 1. $z=1/\sqrt6$, $\alpha_v=1$ and $\theta_v=35.26^\circ$ give SU(6) again. The nucleons have no $\phi$ coupling unless you tick it.

An onset density is the first point of the table where the fraction of the particle is above $10^{-7}$.

**Papers**

- Glendenning, Moszkowski, Phys.Rev.Lett. 67 2414 (1991): [Reconciliation of neutron star masses and binding of the lambda in hypernuclei](https://doi.org/10.1103/PhysRevLett.67.2414)
- Weissenborn, Chatterjee, Schaffner-Bielich, Phys.Rev.C 85 065802 (2012): [Hyperons and massive neutron stars: vector repulsion and SU(3) symmetry](https://doi.org/10.1103/PhysRevC.85.065802)

(eq-dark)=
## Dark Matter

Two kinds of star. In a star of two fluids the dark matter has an EOS and a radius of its own, and only gravity connects it with the baryons. In a star of one fluid it is part of the matter.

**Fermions with repulsion, two fluids**

$$
\varepsilon = \varepsilon_{\mathrm{gas}}(m_\chi)+\frac{\hbar c}{2}{C}n_\chi^2, \qquad P = P_{\mathrm{gas}}(m_\chi)+\frac{\hbar c}{2}C\,n_\chi^2
$$

The repulsion can also be given as a cross section. With $m_\chi$ in $\mathrm{GeV}$ and $\sigma/m_\chi$ in $\mathrm{cm^2/g}$:

**Repulsion from the cross section**

$$
C = 2\,(\hbar c)^2\,\frac{y^2}{m_\chi^2} \approx 9.32\,\mathrm{fm}^2\sqrt{\frac{\sigma/m_\chi}{m_\chi}}, \qquad y = \left(4560\,\pi\,\frac{\sigma}{m_\chi}\right)^{1/4}m_\chi^{3/4}
$$

**Bosons with self-coupling, two fluids**

$$
P = \frac{m_\chi^4}{9\lambda(\hbar c)^3}\left[\sqrt{1+\frac{3\lambda(\hbar c)^3}{m_\chi^4}\varepsilon}-1\right]^2
$$

**Mass fraction; the central dark pressure is changed until it is right**

$$
{f_\chi} = \frac{{M_\chi}}{{M}}
$$

In the Higgs portal a dark particle of $200\ \mathrm{GeV}$ with a fixed Fermi momentum changes the nucleon mass. The code uses $y=0.07$, $f=0.35$, $m_h=125\ \mathrm{GeV}$ and $v=246\ \mathrm{GeV}$.

**Higgs portal, one fluid**

$$
M^*_N \to M^*_N-\frac{fM}{v}h, \quad M^*_\chi = M_\chi-yh, \quad h = \frac{(\hbar c)^3}{m_h^2}\left[y\,n_{s,\chi}+\frac{fM}{v}n_s\right], \quad \Delta\varepsilon = \varepsilon_\chi+\frac{m_h^2h^2}{2(\hbar c)^3}
$$

Neutrons may also decay into a dark fermion of $938\ \mathrm{MeV}$. The density $n$ then counts the dark particles, too.

**Neutron decay, one fluid**

$$
\mu_n = \mu_\chi = \sqrt{k_\chi^2+m_\chi^2}+\hbar c\,G\,n_\chi, \qquad \Delta\varepsilon = \varepsilon_{\mathrm{gas}}(m_\chi)+\frac{\hbar c}{2}G\,n_\chi^2
$$

**Papers**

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

(eq-hot)=
## Hot Matter

Matter at one temperature ${T}$, or at one entropy per baryon ${S}$. In RMF models the integrals over momentum have Fermi-Dirac functions, with antiparticles.

**Occupation of particles and antiparticles**

$$
f_\pm(k) = \left[1+e^{(\sqrt{k^2+M^{*2}}\mp\nu)/T}\right]^{-1}, \qquad n_i = \frac{1}{\pi^2(\hbar c)^3}\int_0^\infty(f_+-f_-)\,k^2\,\mathrm{d}k
$$

**Equilibrium; without trapping the neutrino terms are zero**

$$
\mu_n-\mu_p = \mu_e-{\mu_{\nu e}}, \qquad \mu_\mu = \mu_e-\mu_{\nu e}+{\mu_{\nu\mu}}
$$

**Lepton numbers, kept fixed when neutrinos are trapped**

$$
{Y_l} = {Y_e}+{Y_{\nu e}}, \qquad {Y_{l\mu}} = {Y_\mu}+{Y_{\nu\mu}}
$$

**Pressure and free energy**

$$
P = \sum_i\mu_in_i+Ts-\varepsilon, \qquad S = \frac{s}{n}, \qquad {\frac{F}{A}} = \frac{\varepsilon-Ts}{n}-939\ \mathrm{MeV}
$$

BHF matter uses published fits of the free energy, with $t=T/100\ \mathrm{MeV}$, once for symmetric and once for neutron matter. There are two forms.

**Free energy, first form**

$$
\frac{F}{A} = a\,n+b\,n^c+d+\tilde a\,t^2n+\tilde b\,t^2\ln n+\frac{\tilde c\,t^2+\tilde d\,t^{\tilde e}}{n}
$$

**Free energy, second form**

$$
\frac{F}{A} = (a_1t+a_2t^2)\ln n+(b_0+b_2t^2)\,n+c_0\,n^d
$$

Hot stars have a cold crust below $0.06\ \mathrm{fm}^{-3}$ (BHF fits: 0.08).

**Papers**

- Prakash, Bombaci, Prakash et al., Phys.Rept. 280 1 (1997): [Composition and structure of protoneutron stars](https://doi.org/10.1016/S0370-1573(96)00023-3)
- Nicotra, Baldo, Burgio et al., Astron.Astrophys. 451 213 (2006): [Protoneutron stars within the Brueckner-Bethe-Goldstone theory](https://doi.org/10.1051/0004-6361:20053670)
- Burgio, Schulze, Astron.Astrophys. 518 A17 (2010): [The maximum and minimum mass of protoneutron stars in the Brueckner theory](https://doi.org/10.1051/0004-6361/201014308)
- Liu, Zhang, Li et al., Phys.Rev.C 106 025801 (2022): [Microscopic nuclear equation of state at finite temperature and stellar stability](https://doi.org/10.1103/PhysRevC.106.025801)

(eq-stars)=
## Structure of a Star

$G=c=1$. The sum is over the fluids: one, or baryons and dark matter.

**Tolman-Oppenheimer-Volkoff equations**

$$
\frac{\mathrm{d}m_i}{\mathrm{d}r} = 4\pi r^2\varepsilon_i, \qquad \frac{\mathrm{d}P_i}{\mathrm{d}r} = -(\varepsilon_i+P_i)\frac{\mathrm{d}\Phi}{\mathrm{d}r}, \qquad \frac{\mathrm{d}\Phi}{\mathrm{d}r} = \frac{m+4\pi r^3P}{r(r-2m)}
$$

Here $m=\sum m_i$ and $P=\sum P_i$. Each fluid ends where its pressure is zero: the baryons at ${R}$, the dark matter at ${R_\chi}$. ${R_{\mathrm{out}}}$ is the larger one.

**Baryon mass and binding energy**

$$
{M_b} = m_u\int_0^R\frac{4\pi r^2n}{\sqrt{1-2m/r}}\,\mathrm{d}r, \qquad {\frac{\mathrm{BE}}{M}} = \frac{M_b-M}{M}
$$

**Compactness and redshift**

$$
{C} = \frac{M}{R_{\mathrm{out}}}, \qquad {z} = \left(1-\frac{2M}{R_{\mathrm{out}}}\right)^{-1/2}-1
$$

Without a dark halo $R_{\mathrm{out}}$ is $R$. The heaviest star is the maximum of $M$ against ${P_c}$. Stars of 1.4 and $2.0\,M_\odot$ are found by solving for the central pressure.

**Curvature inside and at the surface**

$$
\mathcal{R} = 8\pi(\varepsilon-3P), \qquad \mathcal{K}^2 = (8\pi)^2(3\varepsilon^2+3P^2+2\varepsilon P)-\frac{128\pi\varepsilon m}{r^3}+\frac{48m^2}{r^6}, \qquad {\mathcal{K}_s} = \frac{\sqrt{48}M}{R^3}
$$

The code divides $\mathcal{K}_s$ by the value at the surface of the Sun, $3.06\times10^{-17}\ \mathrm{km}^{-2}$.

**Papers**

- Tolman, Phys.Rev. 55 364 (1939): [Static solutions of Einstein's field equations for spheres of fluid](https://doi.org/10.1103/PhysRev.55.364)
- Oppenheimer, Volkoff, Phys.Rev. 55 374 (1939): [On massive neutron cores](https://doi.org/10.1103/PhysRev.55.374)
- Kain, Phys.Rev.D 103 043009 (2021): [Dark matter admixed neutron stars](https://doi.org/10.1103/PhysRevD.103.043009)

(eq-tides)=
## Tidal Deformability

A static quadrupole field deforms the star. One function $y(r)$ describes the answer. With $e^\lambda=(1-2m/r)^{-1}$:

**Equation for y**

$$
r\frac{\mathrm{d}y}{\mathrm{d}r}+y^2+yF+r^2Q = 0, \qquad y(0)=2
$$

**Its coefficients**

$$
\begin{aligned} F &= e^\lambda\left[1+4\pi r^2(P-\varepsilon)\right] \\ Q &= 4\pi e^\lambda\left[5\varepsilon+9P+\sum_i\frac{\varepsilon_i+P_i}{c_{s,i}^2}\right]-\frac{6e^\lambda}{r^2}-4\left(\frac{\mathrm{d}\Phi}{\mathrm{d}r}\right)^2 \end{aligned}
$$

**Love number, with y at the surface**

$$
\begin{aligned} {k_2} ={}& \frac{8C^5}{5}(1-2C)^2\left[2+2C({y_R}-1)-y_R\right] \\ &\times\Big\{2C\left[6-3y_R+3C(5y_R-8)\right]+4C^3\left[13-11y_R+C(3y_R-2)+2C^2(1+y_R)\right] \\ &\quad+3(1-2C)^2\left[2-y_R+2C(y_R-1)\right]\ln(1-2C)\Big\}^{-1} \end{aligned}
$$

**Tidal deformability**

$$
{\Lambda} = \frac{2}{3}\,k_2\,C^{-5}
$$

$C$ and $y_R$ are taken at the outermost radius.

**Papers**

- Hinderer, Astrophys.J. 677 1216 (2008): [Tidal Love numbers of neutron stars](https://doi.org/10.1086/533487)

(eq-inertia)=
## Moment of Inertia

Slow rotation. $w$ stands for $\mathrm{d}\ln\bar\omega/\mathrm{d}\ln r$, where $\bar\omega$ is the rotation as seen by the dragged frame.

**Frame dragging**

$$
\frac{\mathrm{d}w}{\mathrm{d}r} = \frac{4\pi r(\varepsilon+P)(4+w)}{1-2m/r}-\frac{w(3+w)}{r}, \qquad w(0)=0
$$

**Moment of inertia**

$$
{I} = \frac{w_R\,R_{\mathrm{out}}^3}{6+2w_R}, \qquad {\bar I} = \frac{I}{M^3}
$$

**Papers**

- Hartle, Astrophys.J. 150 1005 (1967): [Slowly rotating relativistic stars. 1. Equations of structure](https://doi.org/10.1086/149400)

(eq-radial)=
## Radial Oscillations

The star breathes in and out. $\zeta$ stands for the displacement and $\eta$ for its change with $r$. The equations below are for one fluid; with two fluids each has its own pair, and gravity connects them.

**Oscillation equations for one fluid**

$$
\frac{\mathrm{d}\zeta}{\mathrm{d}r} = \frac{\eta}{\Pi}, \qquad \frac{\mathrm{d}\eta}{\mathrm{d}r} = -\left(\mathcal{Q}+\hat\omega^2\mathcal{W}+B\,E\right)\zeta-\mathcal{C}E\,\eta
$$

**Coefficients, with H = 1 - 2m/r and E = ε + P**

$$
\begin{aligned} \Pi &= \frac{\Gamma P\,\sigma^2H}{r^2}, \quad \mathcal{W} = \frac{E}{r^2H}, \quad B = \frac{4\pi\sigma^2}{r}\left(\frac{E}{r}-P'\right), \quad \mathcal{C} = \frac{4\pi r}{H}, \quad \Gamma = \frac{E}{P}c_s^2, \\ \mathcal{Q} &= -\frac{\sigma^2H}{r^2}\left[\frac{3P'}{r}+\frac{8\pi}{H}PE+\left(\frac{4\pi r}{H}\varepsilon-\frac{m}{r^2H}\right)\left(\frac{E}{r}-P'\right)\right] \end{aligned}
$$

Here $\sigma^2=e^{2\Phi}/H$, scaled to its value in the centre.

**Frequency**

$$
\eta(R)=0, \qquad {f_F} = \frac{\omega}{2\pi}
$$

$f_F$ is the lowest mode. It falls to zero at the heaviest star; where $\omega^2$ is negative the star is not stable, and 0 is shown.

**Papers**

- Chandrasekhar, Astrophys.J. 140 417 (1964): [The Dynamical Instability of Gaseous Masses Approaching the Schwarzschild Limit in General Relativity](https://doi.org/10.1086/147938)
- Kain, Phys.Rev.D 102 023001 (2020): [Radial oscillations and stability of multiple-fluid compact stars](https://doi.org/10.1103/PhysRevD.102.023001)
- Kain, Phys.Rev.D 103 043009 (2021): [Dark matter admixed neutron stars](https://doi.org/10.1103/PhysRevD.103.043009)

(eq-fmode)=
## Non-radial f-mode

The quadrupole mode ($l=2$) in full general relativity: matter and metric move together. Inside, four functions $(H_1,K,W,\delta P)$ are integrated from the centre with the condition that $\delta P$, the change of pressure, is zero at the surface. Outside only the metric is left.

**Potential outside the star**

$$
V_{\mathrm{RW}} = \left(1-\frac{2M}{r}\right)\left[\frac{l(l+1)}{r^2}-\frac{6M}{r^3}\right]
$$

The wave must only go outwards. A continued fraction measures how far a frequency is from that; ${f_f}$ is its lowest deep minimum for real frequencies between 0.4 and $4.5\ \mathrm{kHz}$. The damping time is not calculated.

**Papers**

- Lindblom, Detweiler, Astrophys.J.Suppl. 53 73 (1983): [The quadrupole oscillations of neutron stars](https://doi.org/10.1086/190884)
- Kumar, Caballero, Sotani et al., Phys.Rev.D 114 043051 (2026): [Nonradial pulsations of gravitationally coupled two-fluid neutron stars in general relativity](https://doi.org/10.1103/642h-xhjf)

(eq-waves)=
## Gravitational Waves of Two Stars

The plugin "binary waves" takes two masses $m_1\geq m_2$ and reads $\Lambda_1$ and $\Lambda_2$ from the curve of a model.

**Masses**

$$
{\mathcal{M}} = \frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}, \qquad {q} = \frac{m_2}{m_1}, \qquad \eta = \frac{m_1m_2}{(m_1+m_2)^2}
$$

**Combined tidal deformability**

$$
{\tilde\Lambda} = \frac{8}{13}\left[(1+7\eta-31\eta^2)(\Lambda_1+\Lambda_2)+\sqrt{1-4\eta}\,(1+9\eta-11\eta^2)(\Lambda_1-\Lambda_2)\right]
$$

**The next combination**

$$
\begin{aligned} {\delta\tilde\Lambda} = \frac{1}{2}\Big[&\sqrt{1-4\eta}\left(1-\tfrac{13272}{1319}\eta+\tfrac{8944}{1319}\eta^2\right)(\Lambda_1+\Lambda_2) \\ &+\left(1-\tfrac{15910}{1319}\eta+\tfrac{32850}{1319}\eta^2+\tfrac{3380}{1319}\eta^3\right)(\Lambda_1-\Lambda_2)\Big] \end{aligned}
$$

For two equal stars $\tilde\Lambda=\Lambda$ and $\delta\tilde\Lambda=0$. GW170817 gave a limit on $\tilde\Lambda$. The formulas are those of Favata, Phys. Rev. Lett. 112, 101101 (2014) and Wade et al., Phys. Rev. D 89, 103012 (2014).
