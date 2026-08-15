#termshell checklist

[ ] 00.1 Understand terminal vs shell vs PTY
[ ] 00.2 Set up project laboratory
[ ] 00.3 Learn debugging workflow

BUFFER
[ ] 01.1 Represent empty screen
[ ] 01.2 Define terminal cell
[ ] 01.3 Write character
[ ] 01.4 Model cursor
[ ] 01.5 Handle screen edges
[ ] 01.6 Handle newline
[ ] 01.7 Implement scrolling
[ ] 01.8 Add scrollback
[ ] 01.9 Add viewport
[ ] 01.10 Add attributes
[ ] 01.11 Reset attributes
[ ] 01.12 Define TerminalState

KEYBOARD
[ ] 02.1 Understand keydown/keyup
[ ] 02.2 Understand modifiers
[ ] 02.3 Understand text vs keyboard input
[ ] 02.4 Handle browser defaults
[ ] 02.5 Handle focus
[ ] 02.6 Decide Enter behavior
[ ] 02.7 Decide Backspace behavior
[ ] 02.8 Understand arrow keys
[ ] 02.9 Understand Ctrl+C

PROTOCOL
[ ] 03.1 Understand bytes
[ ] 03.2 Understand UTF-8
[ ] 03.3 Understand control characters
[ ] 03.4 Understand escape sequences
[ ] 03.5 Build parser state machine
[ ] 03.6 Parse CSI
[ ] 03.7 Parse cursor movement
[ ] 03.8 Parse SGR
[ ] 03.9 Handle split sequences
[ ] 03.10 Handle malformed sequences

RENDERER
[ ] 04.1 Render terminal state
[ ] 04.2 Render cursor
[ ] 04.3 Calculate dimensions
[ ] 04.4 Handle resize
[ ] 04.5 Investigate rendering performance
[ ] 04.6 Incremental rendering
[ ] 04.7 Canvas experiment
[ ] 04.8 Separate renderer from terminal

NODE
[ ] 05.1 Understand process
[ ] 05.2 Understand stdin
[ ] 05.3 Understand stdout
[ ] 05.4 Understand stderr
[ ] 05.5 Understand file descriptors
[ ] 05.6 Understand streams
[ ] 05.7 Understand chunks
[ ] 05.8 Understand backpressure

PROCESSES
[ ] 06.1 Spawn process
[ ] 06.2 Read stdout
[ ] 06.3 Read stderr
[ ] 06.4 Write stdin
[ ] 06.5 Understand exit
[ ] 06.6 Understand signals
[ ] 06.7 Understand environment
[ ] 06.8 Understand cwd
[ ] 06.9 Connect processes with pipes

TTY/PTY
[ ] 07.1 Discover pipe limitations
[ ] 07.2 Understand TTY
[ ] 07.3 Understand canonical/raw mode
[ ] 07.4 Understand PTY
[ ] 07.5 Run shell inside PTY
[ ] 07.6 Understand terminal dimensions
[ ] 07.7 Understand signals
[ ] 07.8 Understand process groups

NETWORK
[ ] 08.1 Browser ↔ Node
[ ] 08.2 WebSocket
[ ] 08.3 Design protocol
[ ] 08.4 Input transport
[ ] 08.5 Output transport
[ ] 08.6 Resize transport
[ ] 08.7 Disconnect handling
[ ] 08.8 Multiple sessions

FIRST TERMINAL
[ ] 09.1 Launch real shell
[ ] 09.2 Send input
[ ] 09.3 Receive output
[ ] 09.4 Parse output
[ ] 09.5 Render output
[ ] 09.6 Test normal commands
[ ] 09.7 Test colors
[ ] 09.8 Test interactive applications

SHELL
[ ] 10.1 Define command model
[ ] 10.2 Build lexer
[ ] 10.3 Handle whitespace
[ ] 10.4 Handle quotes
[ ] 10.5 Handle escapes
[ ] 10.6 Handle operators
[ ] 10.7 Define grammar
[ ] 10.8 Build AST
[ ] 10.9 Build parser
[ ] 10.10 Handle syntax errors

EXECUTION
[ ] 11.1 Execute commands
[ ] 11.2 Pass arguments
[ ] 11.3 Pass environment
[ ] 11.4 Handle cwd
[ ] 11.5 Implement pwd
[ ] 11.6 Implement cd
[ ] 11.7 Implement echo
[ ] 11.8 Implement exit
[ ] 11.9 Track exit status

REDIRECTION
[ ] 12.1 stdout redirect
[ ] 12.2 append
[ ] 12.3 stdin redirect
[ ] 12.4 stderr redirect
[ ] 12.5 File descriptor duplication

PIPELINES
[ ] 13.1 A | B
[ ] 13.2 A | B | C
[ ] 13.3 Pipeline status
[ ] 13.4 Pipeline failures
[ ] 13.5 Large-output pipelines

SHELL STATE
[ ] 14.1 Current directory
[ ] 14.2 Environment
[ ] 14.3 Shell variables
[ ] 14.4 PATH
[ ] 14.5 Command lookup
[ ] 14.6 Exit status

EXPANSION
[ ] 15.1 Variable expansion
[ ] 15.2 Braced variables
[ ] 15.3 Special variables
[ ] 15.4 Quoting interaction
[ ] 15.5 Globbing
[ ] 15.6 Command substitution
[ ] 15.7 Expansion ordering

INTERACTIVE SHELL
[ ] 16.1 Prompt
[ ] 16.2 Command editing
[ ] 16.3 History
[ ] 16.4 History persistence
[ ] 16.5 Completion
[ ] 16.6 Path completion

ADVANCED TERMINAL
[ ] 17.1 Alternate screen
[ ] 17.2 Scroll regions
[ ] 17.3 Cursor modes
[ ] 17.4 Application cursor mode
[ ] 17.5 Bracketed paste
[ ] 17.6 Mouse reporting
[ ] 17.7 Terminal title

UNICODE
[ ] 18.1 UTF-8
[ ] 18.2 UTF-16
[ ] 18.3 Code points
[ ] 18.4 Graphemes
[ ] 18.5 Combining marks
[ ] 18.6 Wide characters
[ ] 18.7 Emoji
[ ] 18.8 Unicode-aware cursor

PERFORMANCE
[ ] 19.1 Generate huge output
[ ] 19.2 Profile
[ ] 19.3 Find bottleneck
[ ] 19.4 Batch updates
[ ] 19.5 Frame rendering
[ ] 19.6 Dirty rows
[ ] 19.7 Optimize scrollback
[ ] 19.8 Compare DOM vs Canvas

RESIZE
[ ] 20.1 Browser dimensions
[ ] 20.2 Resize protocol
[ ] 20.3 PTY resize
[ ] 20.4 Interactive resize
[ ] 20.5 Rapid resize

JOB CONTROL
[ ] 21.1 Ctrl+C
[ ] 21.2 SIGTERM
[ ] 21.3 Process groups
[ ] 21.4 Foreground/background
[ ] 21.5 Jobs
[ ] 21.6 fg
[ ] 21.7 bg

TESTING
[ ] 22.1 Buffer tests
[ ] 22.2 Cursor tests
[ ] 22.3 Parser tests
[ ] 22.4 Chunking tests
[ ] 22.5 Shell lexer tests
[ ] 22.6 Shell parser tests
[ ] 22.7 Execution tests
[ ] 22.8 Integration tests
[ ] 22.9 Failure tests

TYPESCRIPT
[ ] 23.1 Model terminal state
[ ] 23.2 Model parser states
[ ] 23.3 Model terminal commands
[ ] 23.4 Model shell AST
[ ] 23.5 Model protocol messages
[ ] 23.6 Exhaustive checking
[ ] 23.7 Runtime vs compile-time validation

ARCHITECTURE
[ ] 24.1 Remove DOM coupling
[ ] 24.2 Remove WebSocket coupling
[ ] 24.3 Test without browser
[ ] 24.4 Test without PTY
[ ] 24.5 Multiple renderers
[ ] 24.6 Mock transport
[ ] 24.7 Refactor boundaries

SECURITY
[ ] 25.1 Threat model
[ ] 25.2 Command injection
[ ] 25.3 Authentication
[ ] 25.4 Authorization
[ ] 25.5 Resource limits
[ ] 25.6 Session isolation
[ ] 25.7 Cleanup

RESEARCH
[ ] 26.1 Compare terminal emulator implementations
[ ] 26.2 Compare shell implementations
[ ] 26.3 Compare your architecture
[ ] 26.4 Document what you got wrong
