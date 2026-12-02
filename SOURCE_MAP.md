# Source map for Tux Studio 0.13.9.147

The interpreter, standard libraries, and desktop editor are in [TuxStudio_DEMO_0_13_9_147.py](TuxStudio_DEMO_0_13_9_147.py). These line links target this build.

## Language frontend

| Component | Source |
| --- | --- |
| Keywords, types, operators, and project aliases | [`TuxLanguageRegistry`](TuxStudio_DEMO_0_13_9_147.py#L43), [`tux_project_keyword_config`](TuxStudio_DEMO_0_13_9_147.py#L336) |
| Tokens, lexer, and syntax tree | [`TuxToken`](TuxStudio_DEMO_0_13_9_147.py#L51), [`TuxLexer`](TuxStudio_DEMO_0_13_9_147.py#L73), [`TuxAstNode`](TuxStudio_DEMO_0_13_9_147.py#L186), [`TuxParser`](TuxStudio_DEMO_0_13_9_147.py#L416) |
| Name resolution, diagnostics, and AST export | [`TuxSemanticAnalyzer`](TuxStudio_DEMO_0_13_9_147.py#L1175), [`tux_ast_export`](TuxStudio_DEMO_0_13_9_147.py#L1513) |

## Runtime and libraries

| Component | Source |
| --- | --- |
| Measurement arithmetic and conversion | [`tux_unit_info`](TuxStudio_DEMO_0_13_9_147.py#L374), [`tux_unit_convert`](TuxStudio_DEMO_0_13_9_147.py#L402) |
| Interpreter, functions, and generators | [`TuxInterpreter`](TuxStudio_DEMO_0_13_9_147.py#L1967), [`TuxFunction`](TuxStudio_DEMO_0_13_9_147.py#L1626), [`TuxGenerator`](TuxStudio_DEMO_0_13_9_147.py#L1557) |
| Call execution and outer bindings | [`invoke`](TuxStudio_DEMO_0_13_9_147.py#L6431), [`mark_outer`](TuxStudio_DEMO_0_13_9_147.py#L6401), [`publish_outer`](TuxStudio_DEMO_0_13_9_147.py#L6414) |
| Standard library registration and embedded sources | [`load_module`](TuxStudio_DEMO_0_13_9_147.py#L2063), [`tux_native_source`](TuxStudio_DEMO_0_13_9_147.py#L15507), [`TUX_FUNCTION_DOCUMENTATION`](TuxStudio_DEMO_0_13_9_147.py#L15613) |
| Package archives, installation, and imports | [`tux_read_package`](TuxStudio_DEMO_0_13_9_147.py#L7167), [`tux_install_package`](TuxStudio_DEMO_0_13_9_147.py#L7305), [`tux_installed_package`](TuxStudio_DEMO_0_13_9_147.py#L7369), [`tux_uninstall_package`](TuxStudio_DEMO_0_13_9_147.py#L7275), [`tux_module_snapshots`](TuxStudio_DEMO_0_13_9_147.py#L7428) |
| Worker and export pipeline | [`tux_worker_main`](TuxStudio_DEMO_0_13_9_147.py#L8293), [`tux_process_run`](TuxStudio_DEMO_0_13_9_147.py#L9025), [`tux_prepare_exports`](TuxStudio_DEMO_0_13_9_147.py#L8969) |

## Tux Studio

| Component | Source |
| --- | --- |
| Main window and entry point | [`Studio`](TuxStudio_DEMO_0_13_9_147.py#L24770), [`main`](TuxStudio_DEMO_0_13_9_147.py#L27213) |
| Project scaffolding, history, and tab restoration | [`tux_create_project`](TuxStudio_DEMO_0_13_9_147.py#L8383), [`open_recent_project`](TuxStudio_DEMO_0_13_9_147.py#L27573), [`restore_workspace_tabs`](TuxStudio_DEMO_0_13_9_147.py#L27607) |
| Workspace search | [`tux_search_project`](TuxStudio_DEMO_0_13_9_147.py#L23601), [`show_project_search`](TuxStudio_DEMO_0_13_9_147.py#L26982) |
| Editor analysis, suggestions, and navigation | [`TuxEditorLanguage`](TuxStudio_DEMO_0_13_9_147.py#L23652), [`show_completion`](TuxStudio_DEMO_0_13_9_147.py#L24071), [`finish_definition`](TuxStudio_DEMO_0_13_9_147.py#L23905) |
| Function hints and source viewer | [`tux_library_signature`](TuxStudio_DEMO_0_13_9_147.py#L23565), [`update_function_hint`](TuxStudio_DEMO_0_13_9_147.py#L23768), [`show_function_source`](TuxStudio_DEMO_0_13_9_147.py#L24997) |
| Package installation and management dialogs | [`install_package`](TuxStudio_DEMO_0_13_9_147.py#L26577), [`manage_installed_packages`](TuxStudio_DEMO_0_13_9_147.py#L26416), [`insert_package_import`](TuxStudio_DEMO_0_13_9_147.py#L26546) |

Studio launches a separate TUX worker with the current source and required module snapshots. The worker sends console output, diagnostics, graphics, and export plans back to Studio.

See the [language documentation](index.html) and [TUX Language Handbook](docs/TUX-Language-Handbook.pdf).
