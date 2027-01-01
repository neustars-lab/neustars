# Hot Matter

```{note}
This page describes a screen. `neustars serve` prints an address; open it in your browser. In a terminal, `neustars run hot NL3` does the same calculation; see [Command Line and Python](terminal.md).
```

(hot-what)=
## What it does

This screen calculates matter in beta equilibrium at a fixed temperature or a fixed entropy per baryon, and stars made of it. Neutrinos can leave the matter or be trapped in it, as in a star just after a supernova or a merger.

(hot-example)=
## An example

1. Open **Hot Matter** and tick NL3 (RMF).
1. Set **Hold fixed** to the temperature and type 10 MeV.
1. Leave the neutrinos free and press **Run**.

**Check your numbers: NL3 at 10 MeV without neutrinos**

| Quantity | Name in results | NL3 |
| --- | --- | --- |
| $M\ (\mathrm{max})$ | `M@max` | 2.776 |
| $R\ (\mathrm{max})$ | `R@max` | 13.42 |
| $R\ (1.4)$ | `R@1.4` | 15.21 |
| $\Lambda \ (1.4)$ | `Lambda@1.4` | 1404 |

The heaviest star hardly changes, but the star of 1.4 M☉ is 0.4 km larger than with T = 0 on this screen, 14.80 km.

Do not compare it with the 14.55 km of [Neutron Stars](stars.md): cold stars join their crust in another way, which alone makes 0.2 km here.

(hot-options)=
## Options

| Option | Values | Usual |
| --- | --- | --- |
| **Hold fixed** | temperature, or entropy per baryon | temperature |
| **T (MeV)** | 0 to 100 | 10 |
| **S (k_B per baryon)** | 0.01 to 10 | 1 |
| **Neutrinos** | free; $\nu_e$ trapped; $\nu_e$ and $\nu_\mu$ trapped | free |
| **Y_l = Yₑ + Y_νe** | 0 to 1 | 0.4 |
| **Y_lμ = Y_μ + Y_νμ** | 0 to 1 | 0 |
| **Also calculate hot stars** | yes or no | yes |
| Cold envelope | the three crusts of Neutron stars | HZD-NV |

Models: RMF, DD-RMF, and four BHF fits that were made for hot matter.

(hot-quantities)=
## Quantities

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $T$ | `T` | Temperature | $\mathrm{MeV}$ |  |
| $S$ | `S` | Entropy per baryon | $k_{\mathrm{B}}$ | $S=\frac{s}{n}$ |
| $Y_{\nu e}$ | `Ynue` | Electron neutrino fraction |  | $Y_{\nu e}=\frac{n_{\nu_e}-n_{\bar\nu_e}}{n}$ |
| $Y_{\nu \mu }$ | `Ynumu` | Muon neutrino fraction |  | $Y_{\nu\mu}=\frac{n_{\nu_\mu}-n_{\bar\nu_\mu}}{n}$ |
| $Y_{e}$ | `Ye` | Electron fraction |  | $Y_e=\frac{n_e}{n}$ |
| $Y_{p}$ | `Yp` | Proton fraction |  | $Y_p=\frac{n_p}{n}$ |

(hot-limits)=
## Limits

- The star has the same temperature, or the same entropy per baryon, everywhere in the hot part. Below 0.06 fm⁻³ (0.08 for BHF fits) it has a cold crust. Real hot stars have a hot envelope and are larger.
- The two fits of Liu et al. (2022) hold for 0.05 to 1 fm⁻³ and for 5 to 70 MeV, and also for exactly 0. Other temperatures are refused.
- There are no hyperons, no pions and no nuclei in hot matter here.
- Each neutrino flavour has one helicity, and its antineutrinos are included.
- Your own models from couplings run here. Your formulas and programs do not, because their mean field at a temperature is not known.

(hot-references)=
## References

The equations are in [Formalism](#eq-hot). The other two hot fits are those of Burgio and Schulze (2010) and of Nicotra et al. (2006); each result has its papers in `references.bib`.

- Prakash, Bombaci, Prakash et al., Phys.Rept. 280 1 (1997): [Composition and structure of protoneutron stars](https://doi.org/10.1016/S0370-1573(96)00023-3)
- Liu, Zhang, Li et al., Phys.Rev.C 106 025801 (2022): [Microscopic nuclear equation of state at finite temperature and stellar stability](https://doi.org/10.1103/PhysRevC.106.025801)
