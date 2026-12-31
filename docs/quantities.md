# Quantities

Every number and column that a result can hold. The name in the second column is the one for `--show`, `--where` and `--plot` in a terminal, and for `r["…"]` in Python. Behind an @ stands the star: `R@max` is the radius of the heaviest star, `R@1.4` that of the star of 1.4 M☉. `neustars quantities ns` prints the list for one kind of calculation.

## Nuclear Matter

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

## Stars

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
| $y_{R}$ | `yR` | Tidal function at the surface |  | $y_R=y(R_{\mathrm{out}})$ |
| $I$ | `I` | Moment of inertia | $10^{45}\,\mathrm{g}\,\mathrm{cm}^{2}$ | $I=\frac{w_RR_{\mathrm{out}}^3}{6+2w_R}$ |
| $\bar{I}$ | `Ibar` | Moment of inertia without units |  | $\bar I=\frac{I}{M^3}$ |
| $z$ | `z` | Surface redshift |  | $z=\left(1-\frac{2M}{R_{\mathrm{out}}}\right)^{-1/2}-1$ |
| $\mathcal{K}_{s}$ | `Ks` | Curvature at the surface | $\mathrm{km}^{-2}$ | $\mathcal{K}_s=\frac{\sqrt{48}M}{R^3}$ |
| $\mathcal{K}_{s}/\mathcal{K}_{\odot}$ | `Ks_sun` | Curvature at the surface, against the Sun |  | $\frac{\mathcal{K}_s}{\mathcal{K}_\odot}$ |
| $\mathcal{K}_{c}$ | `Kc` | Curvature in the centre | $\mathrm{km}^{-2}$ | $\mathcal{K}_c=8\pi\sqrt{\tfrac{5}{3}\varepsilon_c^2+3P_c^2+2\varepsilon_cP_c}$ |
| $\mathcal{R}_{c}$ | `Rc` | Ricci scalar in the centre | $\mathrm{km}^{-2}$ | $\mathcal{R}_c=8\pi(\varepsilon_c-3P_c)$ |
| $f_{F}\ (\mathrm{radial})$ | `f_radial` | Radial mode | $\mathrm{kHz}$ | $f_F=\frac{\omega}{2\pi},\quad \eta(R)=0$ |
| $f_{f}\ (l=2)$ | `f_nonradial` | Quadrupole f-mode | $\mathrm{kHz}$ | $f_f=\frac{\mathrm{Re}\,\omega}{2\pi},\quad l=2$ |
| $M_{\chi }$ | `M_chi` | Dark matter mass | $\mathrm{M}_{\odot}$ | $M_\chi=\int_0^{R_\chi}4\pi r^2\varepsilon_\chi\,\mathrm{d}r$ |
| $R_{\chi }$ | `R_chi` | Dark matter radius | $\mathrm{km}$ | $P_\chi(R_\chi)=0$ |
| $f_{\chi }$ | `f_chi` | Dark matter mass fraction |  | $f_\chi=\frac{M_\chi}{M}$ |
| $R_{\mathrm{out}}$ | `R_out` | Outermost radius | $\mathrm{km}$ | $R_{\mathrm{out}}=\max(R,R_\chi)$ |

## Thresholds

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $n_{\mu }$ | `n_mu` | Muon onset | $\mathrm{fm}^{-3}$ | $\mu_e(n_\mu)=m_\mu$ |
| $n_{\mathrm{DU}}$ | `n_DU_e` | Direct Urca threshold | $\mathrm{fm}^{-3}$ | $k_{F,n}=k_{F,p}+k_{F,e}$ |
| $n_{\mathrm{DU},\mu }$ | `n_DU_mu` | Direct Urca threshold with muons | $\mathrm{fm}^{-3}$ | $k_{F,n}=k_{F,p}+k_{F,\mu}$ |
| $M_{\mu }$ | `M_mu` | Mass at the muon onset | $\mathrm{M}_{\odot}$ | $n_c(M_\mu)=n_\mu$ |
| $M_{\mathrm{DU}}$ | `M_DU_e` | Mass at the direct Urca threshold | $\mathrm{M}_{\odot}$ | $n_c(M_{\mathrm{DU}})=n_{\mathrm{DU}}$ |
| $M_{\mathrm{DU},\mu }$ | `M_DU_mu` | Mass at the direct Urca threshold with muons | $\mathrm{M}_{\odot}$ | $n_c(M_{\mathrm{DU},\mu})=n_{\mathrm{DU},\mu}$ |
| $n_{t}$ | `n_t` | Transition density of core and crust | $\mathrm{fm}^{-3}$ | $V_{\mathrm{ther}}(n_t)=0$ |
| $P_{t}$ | `P_t` | Transition pressure | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P_t=P(n_t)$ |
| $c^{2}_{s,\mathrm{max}}$ | `cs2_max` | Largest squared speed of sound |  | $c_{s,\max}^2=\max_{n>n_t}\frac{\mathrm{d}P}{\mathrm{d}\varepsilon}$ |
| $n_{\chi }\ \mathrm{onset}$ | `n_chi` | Onset of neutron decay into dark matter | $\mathrm{fm}^{-3}$ | $\mu_n(n_\chi)=m_\chi$ |
| $M_{t}$ | `M_t` | Mass at the transition density | $\mathrm{M}_{\odot}$ | $n_c(M_t)=n_t$ |
| $n_{\Lambda}$ | `n_Lambda` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Lambda}$ | `M_Lambda` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Sigma^{-}}$ | `n_Sigma-` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Sigma^{-}}$ | `M_Sigma-` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Sigma^{0}}$ | `n_Sigma0` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Sigma^{0}}$ | `M_Sigma0` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Sigma^{+}}$ | `n_Sigma+` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Sigma^{+}}$ | `M_Sigma+` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Xi^{-}}$ | `n_Xi-` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Xi^{-}}$ | `M_Xi-` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Xi^{0}}$ | `n_Xi0` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Xi^{0}}$ | `M_Xi0` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Delta^{-}}$ | `n_Delta-` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Delta^{-}}$ | `M_Delta-` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Delta^{0}}$ | `n_Delta0` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Delta^{0}}$ | `M_Delta0` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Delta^{+}}$ | `n_Delta+` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Delta^{+}}$ | `M_Delta+` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |
| $n_{\Delta^{++}}$ | `n_Delta++` | Onset density of a particle | $\mathrm{fm}^{-3}$ | $\mu_n-q_B\mu_e=E_B(k_B=0)$ |
| $M_{\Delta^{++}}$ | `M_Delta++` | Mass at the onset of a particle | $\mathrm{M}_{\odot}$ | $n_c(M_B)=n_B$ |

## Dark Matter

| Symbol | Name in results | Meaning | Unit | Formula |
| --- | --- | --- | --- | --- |
| $C$ | `C_fm2` | Repulsion of the dark matter | $\mathrm{fm}^{2}$ | $\varepsilon=\varepsilon_{\mathrm{gas}}+\frac{\hbar c}{2}Cn_\chi^2$ |
| $n_{0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:n0` | Saturation density | $\mathrm{fm}^{-3}$ | $\left.\frac{\partial E(n,0)}{\partial n}\right\vert _{n_0}=0$ |
| $E_{0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:E0` | Energy at saturation | $\mathrm{MeV}$ | $E_0=E(n_0,0)$ |
| $K_{0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:K0` | Incompressibility | $\mathrm{MeV}$ | $K_0=9n_0^2\left.\frac{\partial^2E}{\partial n^2}\right\vert _{n_0,\,\delta=0}$ |
| $Q_{0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Q0` | Skewness | $\mathrm{MeV}$ | $Q_0=27n_0^3\left.\frac{\partial^3E}{\partial n^3}\right\vert _{n_0,\,\delta=0}$ |
| $Z_{0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Z0` | Kurtosis | $\mathrm{MeV}$ | $Z_0=81n_0^4\left.\frac{\partial^4E}{\partial n^4}\right\vert _{n_0,\,\delta=0}$ |
| $H_{0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:H0` | Fifth-order coefficient | $\mathrm{MeV}$ | $H_0=243n_0^5\left.\frac{\partial^5E}{\partial n^5}\right\vert _{n_0,\,\delta=0}$ |
| $J\ (\mathrm{with}\ \mathrm{DM})$ | `nm:J` | Symmetry energy at saturation | $\mathrm{MeV}$ | $J=S_2(n_0)$ |
| $L\ (\mathrm{with}\ \mathrm{DM})$ | `nm:L` | Slope of the symmetry energy | $\mathrm{MeV}$ | $L=3n_0\left.\frac{\mathrm{d}S_2}{\mathrm{d}n}\right\vert _{n_0}$ |
| $K_{\mathrm{sym}}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Ksym` | Curvature of the symmetry energy | $\mathrm{MeV}$ | $K_{\mathrm{sym}}=9n_0^2\left.\frac{\mathrm{d}^2S_2}{\mathrm{d}n^2}\right\vert _{n_0}$ |
| $Q_{\mathrm{sym}}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Qsym` | Skewness of the symmetry energy | $\mathrm{MeV}$ | $Q_{\mathrm{sym}}=27n_0^3\left.\frac{\mathrm{d}^3S_2}{\mathrm{d}n^3}\right\vert _{n_0}$ |
| $Z_{\mathrm{sym}}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Zsym` | Kurtosis of the symmetry energy | $\mathrm{MeV}$ | $Z_{\mathrm{sym}}=81n_0^4\left.\frac{\mathrm{d}^4S_2}{\mathrm{d}n^4}\right\vert _{n_0}$ |
| $H_{\mathrm{sym}}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Hsym` | Fifth-order coefficient of the symmetry energy | $\mathrm{MeV}$ | $H_{\mathrm{sym}}=243n_0^5\left.\frac{\mathrm{d}^5S_2}{\mathrm{d}n^5}\right\vert _{n_0}$ |
| $J_{1}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:J1` | Difference of neutron and symmetric matter | $\mathrm{MeV}$ | $J_1=E(n_0,1)-E(n_0,0)$ |
| $L_{1}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:L1` | Slope of the difference | $\mathrm{MeV}$ | $L_1=3n_0\left.\frac{\mathrm{d}S_1}{\mathrm{d}n}\right\vert _{n_0}$ |
| $K_{\mathrm{sym},1}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Ksym1` | Curvature of the difference | $\mathrm{MeV}$ | $K_{\mathrm{sym},1}=9n_0^2\left.\frac{\mathrm{d}^2S_1}{\mathrm{d}n^2}\right\vert _{n_0}$ |
| $Q_{\mathrm{sym},1}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Qsym1` | Skewness of the difference | $\mathrm{MeV}$ | $Q_{\mathrm{sym},1}=27n_0^3\left.\frac{\mathrm{d}^3S_1}{\mathrm{d}n^3}\right\vert _{n_0}$ |
| $Z_{\mathrm{sym},1}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Zsym1` | Kurtosis of the difference | $\mathrm{MeV}$ | $Z_{\mathrm{sym},1}=81n_0^4\left.\frac{\mathrm{d}^4S_1}{\mathrm{d}n^4}\right\vert _{n_0}$ |
| $S_{4}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:S4` | Quartic symmetry energy | $\mathrm{MeV}$ | $S_4=\frac{1}{24}\left.\frac{\partial^4E}{\partial\delta^4}\right\vert _{\delta=0,\,n_0}$ |
| $L_{4}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:L4` | Slope of the quartic symmetry energy | $\mathrm{MeV}$ | $L_4=3n_0\left.\frac{\mathrm{d}S_4}{\mathrm{d}n}\right\vert _{n_0}$ |
| $E_{N0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:EN0` | Energy of neutron matter at saturation density | $\mathrm{MeV}$ | $E_{N0}=E(n_0,1)$ |
| $P_{N0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:PN0` | Pressure of neutron matter at saturation density | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P_{N0}=n_0^2\left.\frac{\partial E}{\partial n}\right\vert _{n_0,\,\delta=1}$ |
| $K_{N0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:KN0` | Incompressibility of neutron matter | $\mathrm{MeV}$ | $K_{N0}=9n_0^2\left.\frac{\partial^2E}{\partial n^2}\right\vert _{n_0,\,\delta=1}$ |
| $Q_{N0}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:QN0` | Skewness of neutron matter | $\mathrm{MeV}$ | $Q_{N0}=27n_0^3\left.\frac{\partial^3E}{\partial n^3}\right\vert _{n_0,\,\delta=1}$ |
| $K_{\tau }\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Ktau` | Isospin incompressibility | $\mathrm{MeV}$ | $K_\tau=K_{\mathrm{sym}}-6L-\frac{Q_0}{K_0}L$ |
| $K_{\mathrm{asy}}\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Kasy` | Isospin incompressibility without the Q term | $\mathrm{MeV}$ | $K_{\mathrm{asy}}=K_{\mathrm{sym}}-6L$ |
| $M^{*}/M\ (\mathrm{with}\ \mathrm{DM})$ | `nm:Mstar` | Effective mass over nucleon mass |  | $\frac{M^*}{M}$ |
| $\Delta M^{*}_{\mathrm{np}}/M\ \mathrm{per}\ \delta \ (\mathrm{with}\ \mathrm{DM})$ | `nm:dMnp` | Splitting of the effective masses |  | $\left.\frac{M^*_n-M^*_p}{M\,\delta}\right\vert _{n_0,\,\delta=0.1}$ |
| $S(\frac{2}{3}n_{0})\ (\mathrm{with}\ \mathrm{DM})$ | `nm:S_23` | Symmetry energy at two thirds of saturation | $\mathrm{MeV}$ | $S_2\!\left(\tfrac{2}{3}n_0\right)$ |
| $S(2n_{0})\ (\mathrm{with}\ \mathrm{DM})$ | `nm:S_2n0` | Symmetry energy at twice saturation | $\mathrm{MeV}$ | $S_2(2n_0)$ |
| $P_{\mathrm{SNM}}(2n_{0})\ (\mathrm{with}\ \mathrm{DM})$ | `nm:P_snm_2n0` | Pressure of symmetric matter at twice saturation | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P(2n_0,\,\delta=0)$ |
| $P_{\mathrm{PNM}}(2n_{0})\ (\mathrm{with}\ \mathrm{DM})$ | `nm:P_pnm_2n0` | Pressure of neutron matter at twice saturation | $\mathrm{MeV}\,\mathrm{fm}^{-3}$ | $P(2n_0,\,\delta=1)$ |
