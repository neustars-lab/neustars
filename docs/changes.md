# Changes

## 0.1.8

**Radii are different from those of 0.1.7.** Crust and core of cold stars now meet at the same chemical potential; before, it jumped there.
The radius of a star of 1.4 M☉ changes by less than 0.1 km in about half of the models, and by less than 0.5 km in all but four:
PRC45, SGOII, Sefm068 and BSR22. For NL3 it is 14.55 km instead of 14.79 km. Maximum masses stay the same within 0.001 M☉, with
five exceptions: BSR22, D1S, GT2, SQMC2 and SQMC3. Compared 66 times with tables of [CompOSE](https://compose.obspm.fr), the middle difference in
this radius is now 0.04 km, and was 0.09 km. Stars that are stored in your data folder are calculated again when you ask for them.
Name the version of NEUSTARS when you publish radii.

Hot stars keep the joint of 0.1.7, because their crust is a cold one below hot matter. To see what the temperature does, compare
them with `neustars run hot MODEL --T 0`, not with the cold stars of `neustars run ns MODEL`.

- `BigApple` with the source `user` had a wrong coupling: A is 2352.42 MeV, not 2347.62 MeV. It now gives the values of its paper.
  `BigApple` of Sun et al. was right.
- New models: `DINOa`, `DINOb` and `DINOc` of Reed et al., Phys. Rev. C 109, 035803 (2024).
- `neustars info MODEL` shows the full references of the model. It also has notes where the calculated numbers differ from the tables
  of Sun et al., Dutra et al. or CompOSE, with both values. The maximum masses in the table of Sun et al. are those of pure neutron matter,
  so they are often higher: 2.91 M☉ for NL3, where stars with protons and electrons reach 2.77 M☉.
- The preview of [My Models](mymodels.md) uses the same crust as the calculation.
