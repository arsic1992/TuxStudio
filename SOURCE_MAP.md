# Source map for Tux Studio 0.13.9.128

The current development preview is implemented in [TuxStudio_DEMO_0_13_9_128.py](TuxStudio_DEMO_0_13_9_128.py). Use the links for this release or search by symbol when working on a later revision.

## Language frontend

| Component | Source |
| --- | --- |
| Keywords, contextual words, types, and operators | [`TuxLanguageRegistry`](TuxStudio_DEMO_0_13_9_128.py#L43) |
| Token and diagnostic records | [`TuxToken`](TuxStudio_DEMO_0_13_9_128.py#L51), [`TuxDiagnostic`](TuxStudio_DEMO_0_13_9_128.py#L60) |
| Tokenization and literal scanning | [`TuxLexer`](TuxStudio_DEMO_0_13_9_128.py#L72) |
| Syntax tree and symbolic-expression representation | [`TuxAstNode`](TuxStudio_DEMO_0_13_9_128.py#L178), [`TuxExpression`](TuxStudio_DEMO_0_13_9_128.py#L187) |
| Grammar and expression precedence | [`TuxParser`](TuxStudio_DEMO_0_13_9_128.py#L354) |
| Symbol resolution, type checks, and frontend diagnostics | [`TuxSemanticAnalyzer`](TuxStudio_DEMO_0_13_9_128.py#L1104) |
| Serialize the syntax tree | [`tux_ast_export`](TuxStudio_DEMO_0_13_9_128.py#L1402) |

## Runtime and libraries

| Component | Source |
| --- | --- |
| Unit dimensions and conversion | [`tux_unit_info`](TuxStudio_DEMO_0_13_9_128.py#L312), [`tux_unit_convert`](TuxStudio_DEMO_0_13_9_128.py#L340) |
| Errors, measurements, and generators | [`TuxFault`](TuxStudio_DEMO_0_13_9_128.py#L1414), [`TuxMeasurement`](TuxStudio_DEMO_0_13_9_128.py#L1429), [`TuxGenerator`](TuxStudio_DEMO_0_13_9_128.py#L1446) |
| Functions, objects, and module containers | [`TuxFunction`](TuxStudio_DEMO_0_13_9_128.py#L1515), [`TuxClass`](TuxStudio_DEMO_0_13_9_128.py#L1520), [`TuxModule`](TuxStudio_DEMO_0_13_9_128.py#L1543) |
| Capabilities and runtime checks | [`TuxCapabilityRegistry`](TuxStudio_DEMO_0_13_9_128.py#L1547) |
| Interpretation and standard library registration | [`TuxInterpreter`](TuxStudio_DEMO_0_13_9_128.py#L1856), [`load_module`](TuxStudio_DEMO_0_13_9_128.py#L1948), [`run`](TuxStudio_DEMO_0_13_9_128.py#L6917) |
| Chemistry formula parsing and equation balancing | [`tux_chemical_formula`](TuxStudio_DEMO_0_13_9_128.py#L1724), [`tux_balance_chemical_equation`](TuxStudio_DEMO_0_13_9_128.py#L1824) |
| Embedded science implementations | [Physics](TuxStudio_DEMO_0_13_9_128.py#L12469), [Chemistry](TuxStudio_DEMO_0_13_9_128.py#L13711), [Biology](TuxStudio_DEMO_0_13_9_128.py#L14385) |
| Embedded source lookup and compatibility functions | [`tux_native_source`](TuxStudio_DEMO_0_13_9_128.py#L14979), [`TUX_COMPATIBILITY_FUNCTIONS`](TuxStudio_DEMO_0_13_9_128.py#L15027) |
| Function descriptions and examples | [`TUX_FUNCTION_DOCUMENTATION`](TuxStudio_DEMO_0_13_9_128.py#L15085) |

## Projects, worker, and Studio

| Component | Source |
| --- | --- |
| Local module resolution and imports | [`load_local`](TuxStudio_DEMO_0_13_9_128.py#L4788), [`import_modules`](TuxStudio_DEMO_0_13_9_128.py#L4805), [`tux_module_snapshots`](TuxStudio_DEMO_0_13_9_128.py#L6986) |
| Project configuration and entry point | [`tux_project_config`](TuxStudio_DEMO_0_13_9_128.py#L7871), [`tux_project_entry`](TuxStudio_DEMO_0_13_9_128.py#L7884) |
| Worker transport | [`tux_wire_write`](TuxStudio_DEMO_0_13_9_128.py#L6945), [`tux_wire_read`](TuxStudio_DEMO_0_13_9_128.py#L6952) |
| Worker startup and resource limits | [`tux_worker_main`](TuxStudio_DEMO_0_13_9_128.py#L7827), [`tux_worker_command`](TuxStudio_DEMO_0_13_9_128.py#L7865), [`tux_os_limits`](TuxStudio_DEMO_0_13_9_128.py#L6967) |
| Worker communication and export processing | [`tux_process_run`](TuxStudio_DEMO_0_13_9_128.py#L8499), [`tux_prepare_exports`](TuxStudio_DEMO_0_13_9_128.py#L8443) |
| Editor analysis and syntax highlighting | [`TuxSyntaxHighlighter`](TuxStudio_DEMO_0_13_9_128.py#L22944), [`TuxEditorLanguage`](TuxStudio_DEMO_0_13_9_128.py#L22984) |
| Main window and entry point | [`Studio`](TuxStudio_DEMO_0_13_9_128.py#L23707), [`main`](TuxStudio_DEMO_0_13_9_128.py#L26353) |
| Run action, Functions List, and Export Manager | [`run_tux`](TuxStudio_DEMO_0_13_9_128.py#L25318), [`functions_list`](TuxStudio_DEMO_0_13_9_128.py#L23908), [`export_manager`](TuxStudio_DEMO_0_13_9_128.py#L23993) |

Studio prepares the source and accessible local modules, then starts a separate worker. The worker lexes, parses, analyzes, validates policy, and interprets the program. It sends output, diagnostics, graphics, and export plans back to Studio. The development preview is intended for programs you trust.

The [language reference](docs/index.html) explains supported syntax and preview limits. The [handbook](output/pdf/TUX-Language-Handbook.pdf) adds worked examples and the function catalog. Use the runtime source to resolve questions about what this version executes.
