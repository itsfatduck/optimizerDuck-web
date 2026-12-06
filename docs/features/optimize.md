---
description: "Explore the Windows optimization catalog in optimizerDuck v2.30.0. Read live status, review trade-offs, choose options, and use saved revert backups."
---

# Optimize

In v2.30.0, **Optimize** contains 62 optimizations across seven categories.
The available cards depend on your Windows build, hardware, and installed components.

| Category | Optimizations | Examples |
|---|---:|---|
| Performance | 11 | Service host grouping, File Explorer folder discovery, and network adapter power saving |
| Security & Privacy | 17 | Location tracking, diagnostic logging, and automatic BitLocker encryption |
| GPU | 8 | Vendor-specific AMD, NVIDIA, and Intel settings |
| Power Management | 5 | Hibernation, Fast Startup, and Modern Standby networking |
| Bloatware & Services | 5 | Optional feature services, Windows Search indexing, and Edge background startup |
| User Experience | 9 | Menu hover delay, Start menu web search, and Open With suggestions |
| AI | 7 | Recall, Click To Do, Copilot, AI Fabric, and AI features in Edge, Paint, and Notepad |

## Apply an optimization

1. Open **Optimize** and choose a category.
2. Open **Details** to review what the change targets, sources, trade-offs, and any restart or Group Policy notice.
3. Review the risk rating (**Safe**, **Caution**, or **Expert**) and turn on the card’s switch. Expert changes and changes flagged for confirmation open a warning dialog.
4. When options are offered, choose which to apply. **Disable Optional Feature Services** lets you select service groups. **Disable Hibernation & Fast Startup** lets you choose Fast Startup only or full hibernation. Use **Reconfigure** to revisit your choices.
5. Follow the restart notice if one appears.

Cards check live Windows settings. **Already optimal** means Windows already
matches the target without a saved backup. **Changed externally** means the
current state differs from what optimizerDuck previously applied. Open
**Details** to review the actions available for that card.

## Revert an optimization

Turn off an applied optimization when a saved backup is available. If the card shows **Changed externally**, open **Details** and review the available actions. Reverting attempts to restore the
recorded changes. Check the reported result, since Windows permissions, current
system state, or missing backup data can prevent a complete restore.

Open **Legacy Backups** under **Optimize** to review backups for retired
optimizations. Keep any backup you still need for a later revert.

See the [v2.30.0 release notes](https://github.com/itsfatduck/optimizerDuck/releases/tag/v2.30.0)
for the changes in this release.
