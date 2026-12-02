# Licensing status

## TUX, Tux Studio, and the project documentation

This file grants no license for the project’s own material. A project license has not yet been selected. The copyright holder should approve the scope and text of any license before adding a `LICENSE` file. Visibility in a public repository does not itself grant permission to modify or redistribute the source. [GitHub’s guidance on repository licensing](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)

## Running 0.13.9.147 from source

This release update supplies the Python source and documentation. The [README](README.md#run-from-source) lists the runtime dependencies used for local development, including PySide6 for the interface, pyte for terminal emulation, and Pillow, ReportLab, and openpyxl for export features. Each dependency retains its own license.

## Third-party components in the earlier 0.13.9.128 installers

Third-party components keep their own licenses. The component list below is a starting point for reviewing the release artifacts.

| Component | Where it is used |
| --- | --- |
| CPython and its standard library | Python 3.12 in the Linux bundles and the CPython 3.14.10 embeddable runtime in the Windows installer. [Python licensing](https://docs.python.org/3.14/license.html) |
| Qt, PySide6, and Shiboken6 | The desktop UI and its runtime in both Linux and Windows packages. [Qt for Python licensing and third-party notices](https://doc.qt.io/qtforpython-6/licenses.html) |
| `pyte` and `wcwidth` | Terminal emulation and character-width handling. Review the notices supplied with the bundled versions. |
| PyInstaller 6.22.3 | Used to build the frozen Linux application. The bootloader is included in the output. [PyInstaller licensing and distribution exception](https://pyinstaller.org/en/stable/license.html) |
| NSIS | Used to create the Windows installer and uninstaller. [NSIS licensing](https://nsis.sourceforge.io/License) |
| Additional shared libraries and runtime components | The packages include dependencies collected by the Linux bundler or supplied with the Windows runtime and wheels. Review each artifact’s actual payload. |

The Linux packages include component notices under `/opt/tuxstudio/licenses/`. The Windows installation includes a `licenses/` directory, the Python license in `runtime/LICENSE.txt`, and wheel metadata under `runtime/site-packages/`.

Before redistributing installers, check the exact payload for each platform, record the licenses and copyright notices that apply, and confirm any required source availability and redistribution terms. The included notices and this inventory do not establish that the release audit is complete.
