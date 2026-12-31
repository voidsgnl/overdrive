# Security Policy

Please do not disclose security vulnerabilities in public issues. Contact the maintainers privately through GitHub's security reporting feature.

OVERDRIVE executes tools on behalf of agents. Tool implementations must validate inputs, emit structured events, and respect the permission context supplied by the runtime. Destructive or high-impact operations must not be silently treated as ordinary read operations.
