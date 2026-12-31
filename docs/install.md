# Installation

## What you need

- A Mac with Apple silicon (M1 or newer) and macOS 14 or newer.
- Python 3.12. `python --version` shows yours.

Other systems and other versions of Python are not supported yet.

## Install

```bash
python -m pip install neustars
```

If `python` is not known or is another version, write `python3.12` instead. NumPy, SciPy, FastAPI and Uvicorn are installed
with it. A separate environment keeps them apart from your other work:

```bash
python3.12 -m venv ~/neustars-env
source ~/neustars-env/bin/activate
python -m pip install neustars
```

## Try it

```bash
neustars run ns NL3
```

The heaviest star of NL3 has 2.774 solar masses and a radius of 13.33 km.

## Update and remove

```bash
python -m pip install --upgrade neustars
python -m pip uninstall neustars
```

Your results are in `~/neustars` and stay in both cases.

## When it does not work

| Message of pip | What to do |
| --- | --- |
| `No matching distribution found for neustars` | Your Python is not 3.12, or your computer is not a Mac with Apple silicon |
| `externally-managed-environment` | Make an environment as shown above |
| `command not found: neustars` | Use `python -m neustars` in its place, or activate the environment |

Messages of NEUSTARS itself are explained in [Problems](problems.md).
