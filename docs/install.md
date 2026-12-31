# Installation

(what-you-need)=
## What you need

- A Mac with Apple silicon (M1 or newer) and macOS 14 or newer, or Linux with an Intel or AMD processor (Ubuntu 20.04 or newer).
- Python 3.12 or newer.

Other systems are not supported yet.

## Install

```bash
python3 -m pip install neustars
```

NumPy, SciPy, FastAPI and Uvicorn are installed
with it. A separate environment keeps them apart from your other work:

```bash
python3 -m venv ~/neustars-env
source ~/neustars-env/bin/activate
python3 -m pip install neustars
```

## Try it

```bash
neustars run ns NL3
```

The heaviest star of NL3 has 2.774 solar masses and a radius of 13.33 km.

## Update and remove

```bash
python3 -m pip install --upgrade neustars
python3 -m pip uninstall neustars
```

Your results are in `~/neustars` and stay in both cases.

## When it does not work

| Message of pip | What to do |
| --- | --- |
| `No matching distribution found for neustars` | Your Python or your computer does not fit; see [What you need](#what-you-need) |
| `externally-managed-environment` | Make an environment as shown above |
| `command not found: neustars` | Use `python3 -m neustars` in its place, or activate the environment |

Messages of NEUSTARS itself are explained in [Problems](problems.md).
