# Problems

(problems-what)=
## What it does

This page lists the messages of NEUSTARS, what they mean and what to do. Dots stand for a name or a number.

(problems-example)=
## An example

The message says that options do not fit a model. Say that you chose hyperons and SLy4: hyperons need an RMF model. Press **Remove models that do not fit**, or choose nucleons only.

(problems-starting)=
## Starting and the window

| Message | Meaning | What to do |
| --- | --- | --- |
| `NEUSTARS does not answer. Is it still running?` | The page has lost the program behind it | Start NEUSTARS again |
| `The token is no longer valid` | The page is from an earlier start | Open the new address, which `neustars serve` prints |
| `The star engine does not load: …` | A part of the installation is missing or does not fit this computer | Install NEUSTARS again |
| `the server refused this (…)` | An error inside NEUSTARS | Try again; if it returns, tell the author the number and what you did |

(problems-folder)=
## Data folder

| Message | Meaning | What to do |
| --- | --- | --- |
| `the data folder … is not there. Connect its disk, or choose another folder in Settings` | Its disk is not connected, or it was moved | Connect the disk, or choose the new place |
| `the data folder … can only be read` | You may not write there | Old results can be used. To save new ones, move everything to a folder of your own |
| `the data folder … was made by a newer NEUSTARS` | This version is too old for it | Install the newer version |
| `There are files in it, and nothing says that NEUSTARS made them.` | The folder holds other things | Choose an empty folder or a new one |
| `This folder is synchronised by …` | Another service can move or lock files | Choose a folder outside it |
| `the data folder is being copied` | A move is under way | Wait for its end, or stop it in Settings |
| `has not enough space` | The disk is too full | Make room, or choose another disk |

(problems-running)=
## Running models

| Message | Meaning | What to do |
| --- | --- | --- |
| `These options cannot be used with …` | The family of a model does not fit | Press **Remove models that do not fit**, or change the options |
| `Choose at least one model.` | Nothing is ticked | Tick a model |
| `Not in your folder yet: …` | The CompOSE table is only in the list | Save it and open it in [CompOSE](compose.md) |
| `no saturation point between …` | The model has no bound symmetric matter | Its parameters are not meant for this, or are wrong |
| `the equation of state ends at n = …` | The field equations have no solution above this density | Nothing; stars below it are right |
| `before the maximum mass is reached` | The heaviest star needs more density than the model gives | Use a model or table that goes higher |
| `where the mass curve is already flat` | The heaviest star is at the end of the table, but its mass hardly changes there | Nothing |
| `no neutron stars` | The pressure of the model is not positive or falls | The model does not describe neutron stars |
| `this BHF fit holds for T = 0 and …` | The temperature is outside the range of the paper | Choose one inside |
| `every model failed` | No model of the run gave a result | Read the reason in the table of results |
| `the file of this table was changed after the run was started. Run it again` | A table changed during the run | Press **Run** again |
| `The files of this result are missing or damaged` | Files were deleted or changed | Tick **Calculate again** and press **Run** |
| `this result is no longer in the data folder` | Its folder was moved or deleted | Calculate it again |

(problems-own)=
## My Models

| Message | Meaning | What to do |
| --- | --- | --- |
| `Symmetric matter has no bound state` | $E(n,0)$ has no minimum between 0.04 and 0.32 fm⁻³ | Check signs and units: $E$ in MeV, $n$ in fm⁻³ |
| `There is no solution for these values` | No RMF couplings give these properties | Move the numbers closer to usual ones, first $M^*/M$ and $K_0$ |
| `line … is not a row of numbers` | A line in the table is text | Delete it, or put `#` before it |
| `must rise from row to row` | A row stands in the wrong place or twice | Sort the table by density |
| `Such matter is not stable` | The pressure falls while the density rises | Correct the table, for example with a constant pressure there |
| `Check the columns and units of n and ε` | $\varepsilon/n$ is not near 939 MeV | Choose the right column and unit |
| `the program changed after its test; press Test again` | The file is not the one that was tested | Press **Test**, then **Use** |
| `the speed of sound is above that of light` | The model breaks causality at high density | A warning only; compare with the density in the centre of your stars |
| `but pulsars of 2 M☉ are known` | The heaviest star is too light | A warning only |
| `this is not a .neustars file` | Another kind of file was chosen | Choose a file made with **Export** |

(problems-compose)=
## CompOSE

| Message | Meaning | What to do |
| --- | --- | --- |
| `this is not a zip file, or it is damaged` | The file was not saved completely, or is another file | Save `eos.zip` again |
| `so it is not an eos.zip of CompOSE` | A part of the table is missing | Take the file `eos.zip` from the page of the table |
| `too low for a neutron star` | It is the table of a crust | Choose a table of a whole star |
| `this is a table of pure neutron matter` | Its stars would be wrong | Choose a table in beta equilibrium |
| `changed on the disk or is damaged; open its eos.zip again` | The kept file is not the one that you opened | Open the saved file again |

(problems-work)=
## Projects, search and reports

| Message | Meaning | What to do |
| --- | --- | --- |
| `cannot be read. Write for example …` | A condition in the search field is not complete | Write it like the example |
| `There is no work to save yet: choose a model first.` | Nothing is chosen on any screen | Choose a model |
| `There is no finished result to report.` | Nothing is calculated on this screen | Press **Run** first |
| `no longer in the data folder. Press Run to calculate again.` | A project names results that were deleted | Press **Run** |
| `Something is still running on that screen. Wait for it, or cancel it there.` | An example would replace a run | Wait, or press **Cancel** |

(problems-options)=
## If nothing here helps

1. Close NEUSTARS and start it again. Your results are safe on the disk.
1. Try the [first example](#start-example). If it gives the expected numbers, the installation is right.
1. Note the message, the model, the options and the version of NEUSTARS, and tell the author.

(problems-limits)=
## Limits

Not every message is here. Those of the engine for single models can name a density or a number that is too special for a list.

(problems-references)=
## References

See the limits on the page of each screen.
