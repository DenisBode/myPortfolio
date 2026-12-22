<?php
// Created by tools/make-visibility-config.py, which asks for the password and writes
// project-visibility.config.php. That file is listed in .gitignore and belongs on the server only.
return [
    'salt' => 'random-text-created-by-the-tool',
    'iterations' => 200000,
    'hash' => 'pbkdf2-sha256-hash-created-by-the-tool',
];
