# First Steps in Python

## One model

```python
import neustars

r = neustars.run("ns", "NL3")
print(r["M@max"], r["R@1.4"], r["Lambda@1.4"])
```

`"ns"` are neutron stars. The other systems are `"nm"` (nuclear matter), `"dm"` (stars with dark matter) and `"hot"` (hot
matter). Names of all numbers are on the page [Quantities](quantities.md).

A result is stored in `~/neustars`. If you ask for the same calculation again, it is read from there at once.

## Its curves

```python
star = r.table("sequence")
print(star["R"], star["M"])
eos = r.table("eos")
print(list(eos))
```

The columns are NumPy arrays.

## Several models at the same time

```python
many = neustars.run("ns", ["NL3", "IOPB", "DD2", "SLy4"], cores=4)
for one in many:
    print(one.id, one.name, one["M@max"], one["R@1.4"])
print(many["R@1.4"])
```

You do not need `multiprocessing`: each model already runs in its own process. If your program is a file and not a notebook,
nothing special such as `if __name__ == "__main__"` is needed.

## Choose models

```python
names = neustars.models(family="DDRMF")
soft = neustars.models(where="K0<240 L=40..60", system="ns")
print(len(names), len(soft))
print(neustars.info("NL3")["params"])
```

## A scan

`scan` calculates every model with every combination of the values.

```python
grid = {"dm.f": [0.0, 0.05, 0.1]}
dark = {"kind": "fermion", "m": 1, "C": 0}
scan = neustars.scan("dm", ["DD2", "NL3"], grid, dm=dark, cores=4)
print(scan["dm.f"], scan["M@max"])
```

## Select, compare, draw

```python
good = many.where("M@max>2 R@1.4=11..13.5").sort("-M@max")
print(good.names)
print(many.stats())
many.plot("MR", "mr.pdf")
open("stars.csv", "w").write(many.csv())
```

Files go where your program says. The rest of the functions are listed in [Command Line and Python](#terminal-python).

## Please cite

Each result has a file `references.bib` in its folder, with the papers of its model and methods. This prints the folder:

```python
print(r.folder)
```
