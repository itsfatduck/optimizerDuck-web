---
description: "Manage Windows startup programs with optimizerDuck's Startup Manager. Review startup apps and scheduled logon tasks, and control which entries run."
---

# Startup Manager

Manage the applications that automatically run when your computer starts up.

## What is the Startup Manager?

When you log into Windows, several programs start automatically. This is helpful for tools like antivirus, but many third-party apps add themselves to this list during installation. These extra programs use CPU and RAM, and they slow down boot time.

The Startup Manager gives you control over this process. It lists entries from sources such as Startup folders, Registry entries, Store startup apps, and scheduled logon tasks.

## Viewing startup items

<ImagePreview 
  src="/features/startup-manager/app.webp" 
  caption="Startup Manager (Startup Apps)"
/>

When you open the **Startup Manager** tab, optimizerDuck shows the startup entries it detects.

The interface shows each app's name, description, where the trigger is (registry or folder), and the exact command it runs.

The view has two sections: **Startup Apps** (traditional startup paths) and **Scheduled Tasks (Logon)** (tasks that run when you sign in).

## Disabling or enabling a startup program

Find a program you don’t want to start with your session.

1. Find the program in the list.
2. Click the **toggle switch** on its row to disable it.
3. The switch will update, and the program won't run at next boot.

To re-enable it, click the toggle switch again.

## Disabling or enabling a startup scheduled task (Logon)

Some apps bypass normal startup lists by creating a Task Scheduler entry set to run "At log on". optimizerDuck shows these in the **Startup Schedule** section.

Managing these works the same way. Review the task details and use the toggle switch to enable or disable them.

<Card title="Disabling is not removing" icon="lightbulb">

Disabling an entry prevents it from starting through that entry. The installed program remains available through its normal shortcut.

</Card>

## What should I disable?

Not sure what to turn off? Don't worry! Here is a simple guideline:

- **Safe to disable:** Cloud storage sync clients (if you don't need instant syncing), chat applications like Discord, Skype, or Microsoft Teams, media players, game launchers, and software update checkers.
- **Keep enabled:** Security and antivirus software, necessary hardware drivers (such as your audio control panel, graphics card companion software, or mouse/keyboard software), and crucial system utilities.

<Card title="Research before disabling" type="warning" icon="triangle-exclamation">

If you see a program you don't recognize, it is best to leave it on. Some system drivers and audio utilities have generic names. When in doubt, search the name online first before turning it off.

</Card>
