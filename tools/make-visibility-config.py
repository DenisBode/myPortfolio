"""Creates project-visibility.config.php for the hidden project menu of the portfolio.

The script asks for the password (it is not shown while typing) and writes only a salted
PBKDF2-SHA256 hash. Upload the created file next to project-visibility.php on the server.

Usage:  python tools/make-visibility-config.py <output folder>
"""

import getpass
import hashlib
import secrets
import sys
from pathlib import Path

ITERATIONS = 200_000
MIN_PASSWORD_LENGTH = 10
FILE_NAME = "project-visibility.config.php"


def ask_password() -> str:
    """Asks twice for the password and returns it when both entries match."""
    password = getpass.getpass("Passwort für das Projekt-Menü: ")
    if len(password) < MIN_PASSWORD_LENGTH:
        sys.exit(f"Das Passwort braucht mindestens {MIN_PASSWORD_LENGTH} Zeichen.")
    if password != getpass.getpass("Passwort wiederholen: "):
        sys.exit("Die beiden Eingaben stimmen nicht überein.")
    return password


def build_config(password: str) -> str:
    """Returns the PHP config with a fresh salt and the hash of the password."""
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("ascii"), ITERATIONS)
    return (
        "<?php\n// Gehört nur auf den Server, nicht ins Repository.\nreturn [\n"
        f"    'salt' => '{salt}',\n    'iterations' => {ITERATIONS},\n"
        f"    'hash' => '{digest.hex()}',\n];\n"
    )


def main() -> None:
    """Writes the config file into the folder given on the command line."""
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
    target = folder / FILE_NAME
    target.write_text(build_config(ask_password()), encoding="utf-8")
    print(f"Geschrieben: {target}")


if __name__ == "__main__":
    main()
