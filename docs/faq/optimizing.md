---
description: "Frequently asked questions about Windows optimization with optimizerDuck. Learn about performance benefits, risks, FPS impact, how tweaks work, and how to revert changes."
---

# Optimizing

Frequently Asked Questions about optimizing, reverting, and how it impacts your system.

<Card title="New to optimization?" icon="lightbulb">

New to Windows optimization? Read our [Why Optimize Windows](/docs/guides/why-optimize-windows) guide for a simple explanation of how optimization works and why it matters.

</Card>

## Does optimizerDuck actually improve performance, reduce latency, or speed up my network?

The result depends on your hardware, Windows build, and workload. Open **Details** to see what a tweak targets and its sources. A documented setting can change Windows behavior without producing a measurable performance improvement.

v2.30.0 includes [62 optimizations across seven categories](/docs/features/optimize).

## How are these optimizations applied?

The optimizations are not magic. Depending on the optimization, optimizerDuck edits Registry entries, adjusts service startup modes, or runs system commands. See **Details** for what each optimization targets.

Every optimization has a clear name and description so you know exactly what it does before applying it.

Learn more about optimization on [Wikipedia](https://en.wikipedia.org/wiki/Optimization_(computer_science)).

## What are the benefits of optimizing Windows?

Optimizing Windows can help you to:

- Improve overall performance and system responsiveness
- Reduce system latency and input delay
- Free up wasted resources like RAM and CPU cycles
- Reduce micro stutters and game freezes
- Disable unnecessary background features, bloatware, and telemetries

## What are the risks of optimizing Windows?

Optimizing Windows can be risky if not done correctly. Common risks include:

- System instability or unexpected app behavior
- Data loss or corrupted Windows components
- Missing features (like losing Bluetooth if you disable its service)
- Performance issues from conflicts with other software

**Always create a restore point or backup before applying changes.**

## Can I double my FPS with this application?

The release gives no FPS estimate. To measure an effect, compare the same game, settings, and workload before and after the change.

## Where do these optimizations come from?

Each optimization lists its own references in **Details**.

## Why does Task Manager show 100% CPU after applying the power plan?

A 100% reading was reported after applying the power plan. Check the actual CPU load with a second monitor.

- If unwanted, turn off the custom power plan optimization when a backup is available.

This issue is tracked as [GitHub issue #29](https://github.com/itsfatduck/optimizerDuck/issues/29).

## Will optimizations reset after Windows Update?

**Windows feature updates** (major version upgrades like 22H2 → 23H2) can reset certain Registry settings and service configurations back to their defaults. This is normal Windows behavior.

After a major Windows update, simply re-apply your previous optimizations from the app:

1. Open optimizerDuck and check the live card status for changes made outside optimizerDuck
2. Re-apply any that were reset

## How does this app save the changes it makes?

When an optimization saves previous settings, optimizerDuck stores the recorded changes in a JSON backup. **Revert** uses this data to attempt restoration.

These backup files are stored locally at:

```bat
%localappdata%\optimizerDuck\Revert\
```

If you accidentally delete this folder, you can still use a System Restore point (if created) or manually reverse the changes.

## I found a bug / want to request a feature

Open an [issue](https://github.com/itsfatduck/optimizerDuck/issues) on GitHub with as much detail as possible: your Windows version, what optimizations you applied, and what went wrong. Feature requests are also welcome.
