# Tux Studio 0.13.9.128 development preview

TUX is a programming language for mathematics, measurements, and scientific computing. It supports exact fractions, decimal and floating-point arithmetic, units written directly in expressions, symbolic calculations, and structured output. Tux Studio provides the desktop editor, console, graphing tools, and Functions List.

TUX was created by **Aleksandar Arsić**, a developer from Serbia. The TUX interpreter is implemented in Python. Tux Studio uses Python and PySide6 for its desktop interface.

## Install Tux Studio

Choose the release asset for your system. All four packages target x86-64, and the Linux builds require glibc 2.38 or later. The packages are unsigned. Compare the SHA-256 of the download with the matching entry in `SHA256SUMS` before installing.

| Platform | Release asset | Install |
| --- | --- | --- |
| Debian, Ubuntu, and Linux Mint | `TuxStudio.deb` | `sudo apt install ./TuxStudio.deb` |
| Arch Linux | `TuxStudio.pkg.tar.zst` | `sudo pacman -U ./TuxStudio.pkg.tar.zst` |
| Fedora and compatible RPM-based distributions | `TuxStudio.rpm` | `sudo dnf install ./TuxStudio.rpm` |
| openSUSE with compatible libraries | `TuxStudio.rpm` | `sudo zypper install ./TuxStudio.rpm` |
| 64-bit Windows | `TuxStudio.exe` | Open the installer on Windows and follow the prompts. |

On Linux, launch **Tux Studio** from the application menu or run `tuxstudio`. Remove the package with your package manager using the name `tuxstudio`. On Windows, launch Tux Studio from the Start menu and uninstall it through Windows Settings or the Start menu uninstall shortcut. The Windows installer includes its own Python and Qt runtime.

The Linux package payloads were checked on Linux Mint. The Windows install, launch, TUX execution, and uninstall were checked in Wine. Native Windows and distribution-specific checks outside Linux Mint are pending.

## First program

Create a TUX document in Studio and choose **Run**.

```tux
add physics

const distance = 1.2 km + 300 m
display(distance as m)
display(physics.speed(distance, 2 min))
```

The console shows `1500 m` and `12.5 m/s`. TUX carries units through the calculation and checks that the dimensions used together are compatible.

## Learn TUX

- [Language documentation]([docs/index.html](https://arsic1992.github.io/TuxStudio/)) covers installation, syntax, types, units, generators, symbolic mathematics, and file exports.
- [TUX Language Handbook]([output/pdf/TUX-Language-Handbook.pdf](https://github.com/arsic1992/TuxStudio/blob/main/docs/TUX-Language-Handbook.pdf)) contains extended worked programs, unit tables, and the catalog of all 746 functions shown in Studio.
- The Functions List in Studio is searchable by name and description. The science libraries contain 81 physics, 50 chemistry, and 50 biology functions.

## Run from source

The interpreter, standard libraries, and Studio interface are in [TuxStudio_DEMO_0_13_9_128.py](TuxStudio_DEMO_0_13_9_128.py). See the [source map](SOURCE_MAP.md) for the main entry points.

On Linux, run the development preview from the repository directory. The current source was tested with Python 3.12 and PySide6 6.8.3.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install PySide6==6.8.3 pyte==0.8.2
.venv/bin/python TuxStudio_DEMO_0_13_9_128.py
```

To check the source version without opening the GUI:

```bash
.venv/bin/python TuxStudio_DEMO_0_13_9_128.py --version
```

This is a development preview. Run programs you trust and check the language reference for version-specific support.

## Publish documentation and releases

Configure GitHub Pages to publish from the `docs/` directory on the default branch. The site uses static HTML, CSS, and JavaScript and needs no build step.

Attach the installers and `SHA256SUMS` to the corresponding GitHub release. Review [LICENSING.md](LICENSING.md) before publishing the binaries.

## License and redistribution

A project license has not yet been selected. See [LICENSING.md](LICENSING.md) for the project status and third-party component notes.
