// SPDX-License-Identifier: AGPL-3.0-only
// install_shipped() (plugin/plugin_files.h): <from> <folder>, as plugin_rack.cpp calls it. Run by test_plugin_hosts.py.
#include "melodee/plugin/plugin_files.h"
#include <cstdio>

int main(int count, char** values) {
    if (count != 3) return 2;
    melodee::install_shipped(values[1], values[2]);
    std::puts("shipped ok");
    return 0;
}
