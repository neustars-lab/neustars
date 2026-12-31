# Gravitational Waves

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser.
```

(waves-what)=
## What it does

This screen shows what gravitational waves can tell about the models: the tidal deformability $\Lambda$, the frequencies of oscillations, and how each model compares with the event GW170817. It uses the same models, options and results as [Neutron Stars](stars.md).

(waves-example)=
## An example

1. Open **Gravitational Waves**, tick SLy4 (Skyrme), tick **Oscillation modes**, and press **Run**.
1. Read $\Lambda \ (1.4)$ and look at **Gravitational-wave limits**. SLy4 lies inside the range of GW170817.

**Check your numbers: SLy4 with modes**

| Quantity | Name in results | SLy4 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.051 |
| $R\ (1.4)$ | `R@1.4` | 11.69 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 299 |
| $k_{2}\ (1.4)$ | `k2@1.4` | 0.0777 |
| $f_{f}\ (l=2)\ (1.4)$ | `f_nonradial@1.4` | 1.930 |
| $f_{F}\ (\mathrm{radial})\ (1.4)$ | `f_radial@1.4` | 3.011 |

(waves-chirp)=
## Chirp mass and two stars

The signal of two stars depends on the chirp mass and on one combination of their deformabilities:

**Two stars**

$$
{\mathcal{M}} = \frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}, \qquad {\tilde\Lambda} = \frac{16}{13}\,\frac{(m_1+12m_2)\,m_1^4\Lambda_1+(m_2+12m_1)\,m_2^4\Lambda_2}{(m_1+m_2)^5}
$$

1. Run a model in Neutron stars or Gravitational waves.
1. Open [My Models](mymodels.md), look for Tidal signal of a binary under Plugins, and press **Turn on**.
1. Choose the result, type two masses such as `1.6 1.2`, and press **Run plugin**. For equal stars type the same mass twice.

**Check your numbers: SLy4, stars of 1.6 and 1.2 solar masses**

| Quantity | Name in results | SLy4 |
| --- | --- | --- |
| $\mathcal{M}$ | `M_chirp` | 1.204 |
| $\Lambda_1$ | `Lambda_1` | 115 |
| $\Lambda_2$ | `Lambda_2` | 794 |
| $\tilde\Lambda$ | `Lambda_tilde` | 326 |

(waves-gw170817)=
## Comparison with GW170817

The event gave $\Lambda_{1.4}=190^{+390}_{-120}$, so 70 to 580, with 90 % probability. For each drawn model the screen says whether its $\Lambda \ (1.4)$ is above, inside or below this range. The range was found with the assumption that both stars follow the same equation of state.

(waves-options)=
## Options

The options are those of [Neutron Stars](#stars-options). The figures are tidal deformability, f-mode and radial frequencies, compactness, the Love number $k_{2}$, and mass against radius.

(waves-quantities)=
## Quantities

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $\Lambda$ | `Lambda` | Tidal deformability |  | $\Lambda=\frac{2}{3}k_2C^{-5}$ |
| $k_{2}$ | `k2` | Tidal Love number |  | $k_2=k_2(C,y_R)$ |
| $C$ | `C` | Compactness |  | $C=\frac{M}{R_{\mathrm{out}}}$ |
| $f_{f}\ (l=2)$ | `f_nonradial` | Quadrupole f-mode | $\mathrm{kHz}$ | $f_f=\frac{\mathrm{Re}\,\omega}{2\pi},\quad l=2$ |
| $f_{F}\ (\mathrm{radial})$ | `f_radial` | Radial mode | $\mathrm{kHz}$ | $f_F=\frac{\omega}{2\pi},\quad \eta(R)=0$ |
| $\mathcal{M}$ | `M_chirp` | Chirp mass | $\mathrm{M}_{\odot}$ | $\mathcal{M}=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}$ |
| $q$ | `q` | Mass ratio |  | $q=\frac{m_2}{m_1}$ |
| $\tilde\Lambda$ | `Lambda_tilde` | Combined tidal deformability |  |  |
| $\delta\tilde\Lambda$ | `delta_Lambda_tilde` | Second combination of the tidal deformabilities |  |  |

(waves-limits)=
## Limits

- Modes are calculated only if **Oscillation modes** is ticked.
- The damping time of the f-mode and the signal after the merger are not calculated.
- The plugin takes $\Lambda$ between two calculated stars. This is right to about 0.2 % near 1.4 and 2.0 M☉, and to some per cent close to the heaviest star.
- Masses are those of the stars themselves. A detector sees the chirp mass times $1+z$, where $z$ is the redshift of the source.
- For dark matter in two fluids the deformability of the whole star is in the results of [Dark Matter Stars](dark.md).

(waves-references)=
## References

The formulas for two stars are those of Favata, Phys. Rev. Lett. 112, 101101 (2014) and Wade et al., Phys. Rev. D 89, 103012 (2014). See also [Formalism](#eq-waves).

- Hinderer, Astrophys.J. 677 1216 (2008): [Tidal Love numbers of neutron stars](https://doi.org/10.1086/533487)
- Abbott, Abbott, Abbott et al., Phys.Rev.Lett. 121 161101 (2018): [GW170817: Measurements of neutron star radii and equation of state](https://doi.org/10.1103/PhysRevLett.121.161101)
- Abbott, Abbott, Abbott et al., Phys.Rev.X 9 011001 (2019): [Properties of the binary neutron star merger GW170817](https://doi.org/10.1103/PhysRevX.9.011001)
- Abbott, Abbott, Abbott et al., Astrophys.J.Lett. 892 L3 (2020): [GW190425: Observation of a Compact Binary Coalescence with Total Mass $\sim 3.4 M_\odot$](https://doi.org/10.3847/2041-8213/ab75f5)
- Kumar, Caballero, Sotani et al., Phys.Rev.D 114 043051 (2026): [Nonradial pulsations of gravitationally coupled two-fluid neutron stars in general relativity](https://doi.org/10.1103/642h-xhjf)
- Chandrasekhar, Astrophys.J. 140 417 (1964): [The Dynamical Instability of Gaseous Masses Approaching the Schwarzschild Limit in General Relativity](https://doi.org/10.1086/147938)
