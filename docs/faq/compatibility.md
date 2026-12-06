---
description: "optimizerDuck compatibility guide covering anti-cheat systems like Vanguard and EAC, antivirus false positives, offline use, Windows Server, and work environments."
---

# Compatibility & Conflicts

A common concern with optimization tools is whether they will break other software, especially games that use strict Anti-Cheat systems.

## Anti-Cheat Systems (Vanguard, BattlEye, EAC)

Check the game vendor’s requirements before changing Windows security features or services. For example, disabling Memory Integrity changes a security setting that software may depend on.

## Antivirus Software

Some Antivirus applications (including Windows Defender) might flag optimization tools as "HackTools" or "PUPs" (Potentially Unwanted Programs). 
- Antivirus detections can have different causes. Verify the download source and investigate the specific detection before running the file.
- You can read more about this in our [Antivirus False Positive](/docs/faq/troubleshooting/antivirus) troubleshooting guide.

## Crash Logs

If optimizerDuck encounters an unexpected error, crash logs are automatically saved to help with troubleshooting and diagnostics.

Logs are stored locally at:

```text
%localappdata%\optimizerDuck\Crashes\*.log
```

These logs contain diagnostic information about the crash and can be shared with the development team for debugging. Review the log for any information you want to redact before sharing it.

To report a crash:

1. Navigate to `%localappdata%\optimizerDuck\Crashes\`
2. Find the most recent `.log` file
3. Attach it to a [GitHub Issue](https://github.com/itsfatduck/optimizerDuck/issues/new/choose) or share it in [Discord](https://discord.gg/tDUBDCYw9Q)

## Does optimizerDuck work offline?

Yes. The core functionality of optimizerDuck works entirely offline. The app does not require an internet connection to apply optimizations, revert changes, or use built-in tools like the Startup Manager, Scheduled Tasks, Bloatware Remover, and System Dashboard.

## Windows Updates

It is highly recommended to run Windows Update **before** applying optimizations, so your system is on the latest stable build. After updating, you may want to pause updates temporarily to prevent Windows from resetting your optimizations.

**Note:** Windows feature updates (major version upgrades) can occasionally reset Registry values and service configurations to defaults. If this happens, simply re-apply your previous optimizations from the app.

## Can I use optimizerDuck on Windows Server or other Windows editions?

v2.30.0 is distributed as x64 and ARM64 executables for Windows 10 and Windows 11. It requires administrator rights and bundles the .NET runtime. Individual features check Windows build, hardware, or installed components where applicable. The release does not establish a tested matrix for every edition or Windows Server.

Older versions like Windows 7 or 8 are also not supported.

## Work Environment (Office / Developers)

If you are using a work computer:
- Be careful with **Network** and **Privacy** optimizations. Disabling services like Print Spooler or Remote Desktop may break printing or access to company servers.
- See our [Best Practices](/docs/guides/best-practices) for safe optimizing tips.

## I found a bug / want to request a feature

Open an [issue](https://github.com/itsfatduck/optimizerDuck/issues) on GitHub with as much detail as possible: your Windows version, what optimizations you applied, and what went wrong. Feature requests are also welcome.
