# Tux Studio 0.13.9.147 development preview

TUX is a programming language for mathematics, measurements, and scientific computing. It supports exact fractions, decimal and floating-point arithmetic, units written directly in expressions, symbolic calculations, and structured output. Tux Studio provides the desktop editor, console, graphing tools, and Functions List.

TUX was created by **Aleksandar Arsić**, a developer from Serbia. The TUX interpreter is implemented in Python. Tux Studio uses Python and PySide6 for its desktop interface.

## What’s new in 0.13.9.147

- Create a project, run it before saving, and reopen it with its tabs and cursor positions restored.
- Search across the workspace, including unsaved edits.
- Use autocomplete and function hints. Press **F12** to jump to a declaration or **Ctrl+Enter** to view a function's implementation.
- Use `outer` to make a local variable or parameter available to the caller after a successful return.
- Define project-specific keyword aliases with `tux-keywords.toml`.
- Install packages from a local ZIP or an HTTPS release URL. Open **Packages → Installed Packages…** to insert an import, browse source, or uninstall.

See the [documentation update](https://arsic1992.github.io/TuxStudio/#release-updates) for details.

## Install Tux Studio

For 0.13.9.147, use the [source instructions below](#run-from-source). The existing [v1.0.0 installers](https://github.com/arsic1992/TuxStudio/releases/tag/v1.0.0) are for the earlier 0.13.9.128 build. Choose the earlier release asset for your system if you want its platform installer. All four packages target x86-64, and the Linux builds require glibc 2.38 or later. The earlier packages are unsigned.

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

- [Language documentation](https://arsic1992.github.io/TuxStudio/) covers installation, syntax, types, units, generators, symbolic mathematics, and file exports.
- [TUX Language Handbook](https://github.com/arsic1992/TuxStudio/blob/main/docs/TUX-Language-Handbook.pdf) contains extended worked programs, unit tables, and the catalog of all 746 functions shown in Studio.
- The Functions List in Studio is searchable by name and description. The science libraries contain 81 physics, 50 chemistry, and 50 biology functions.

## Run from source

The interpreter, standard libraries, and Studio interface are in [TuxStudio_DEMO_0_13_9_147.py](TuxStudio_DEMO_0_13_9_147.py). See the [source map](SOURCE_MAP.md) for the main entry points.

On Linux, run the development preview from the repository directory. The current source was tested with Python 3.12 and PySide6 6.8.3.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install PySide6==6.8.3 pyte==0.8.2 Pillow==13.0.0 reportlab==5.1.2 openpyxl==3.1.5
.venv/bin/python TuxStudio_DEMO_0_13_9_147.py
```

To check the source version without opening the GUI:

```bash
.venv/bin/python TuxStudio_DEMO_0_13_9_147.py --version
```

This is a development preview. Run programs you trust and check the language reference for version-specific support.

## Publish documentation and releases

The current GitHub Pages site serves `index.html` from the root of the default branch. The site uses static HTML, CSS, and JavaScript and needs no build step.

Use [RELEASE_NOTES.md](RELEASE_NOTES.md) for the 0.13.9.147 release description. Review [LICENSING.md](LICENSING.md) when preparing future platform installers.

## License and redistribution

A project license has not yet been selected. See [LICENSING.md](LICENSING.md) for the project status and third-party component notes.
