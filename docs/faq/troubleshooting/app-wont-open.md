---
description: "Fix optimizerDuck not opening or crashing on launch. Check system requirements, run as administrator, verify downloads, run SFC scan, and check Event Viewer."
---

# App Won't Open

> The app crashes or fails to launch

If optimizerDuck fails to start, don't worry! Try these simple solutions to get it running:

## Check system requirements

Make sure your system meets the minimum requirements:

| Requirement     | Details                                                |
| --------------- | ------------------------------------------------------ |
| **OS**          | Windows 10 or Windows 11 (x64 or ARM64)                      |
| **Permissions** | Administrator privileges required                      |
| **Disk space**  | At least 100 MB free on your system drive (usually C:) |

## Run as Administrator

optimizerDuck requires Administrator privileges to apply system optimizations.

<Steps>
  <Step title="Right-click the **optimizerDuck** application file" />
  <Step title='Select **"Run as administrator"**' />
</Steps>

<Card title="Set always run as Admin" icon="lightbulb">

If you always want to run optimizerDuck as Administrator:

<Steps variant="flat">
  <Step title="Right-click the file and select **Properties**" />
  <Step title="Go to the **Compatibility** tab" />
  <Step title='Check **"Run this program as an administrator"**' />
  <Step title="Click **OK** to save changes" />
</Steps>

</Card>

## Check for corrupted download

Your download may have been interrupted or corrupted:

1. **Delete** the downloaded file
2. **Re-download** optimizerDuck from the [download page](/docs/download)
3. Try running the newly downloaded file

## Check disk space

If your system drive (C:) is nearly full, apps may fail to launch or behave unexpectedly:

<Steps>
  <Step title="Open **File Explorer**" />
  <Step title="Right-click your **C: drive** and select **Properties**" />
  <Step title="Check the available free space" />
</Steps>

If space is low, try:

- Emptying the **Recycle Bin**
- Running **Disk Cleanup** (search for it in the Start menu)
- Moving large files to another drive

## Check for missing dependencies

In rare cases, optimizerDuck may require the **.NET Runtime** to be installed. If you see an error about missing frameworks:

1. Visit [Microsoft .NET Downloads](https://dotnet.microsoft.com/download)
2. Download and install the latest **.NET Desktop Runtime** (not just the Console Runtime)
3. Restart your computer and try again

## Run a System File Check

If the app crashes immediately without any error message, your system files may be corrupted:

1. Open **Command Prompt** as Administrator
2. Run:
   ```bat
   sfc /scannow
   ```
3. Wait for the scan to complete (this may take 15-30 minutes)
4. If issues are found, restart your computer and try launching optimizerDuck again

## Check Windows Event Viewer

If optimizerDuck still won't open, the Windows Event Viewer may contain helpful error details:

<Steps>
  <Step title="Press `Win + R`, type `eventvwr.msc`, and press Enter" />
  <Step title="Navigate to **Windows Logs** > **Application**" />
  <Step title="Look for error entries related to **optimizerDuck** or **.NET Runtime**" />
  <Step title="Inspect the error details to identify the root cause" />
</Steps>

## I found a bug / want to request a feature

Open an [issue](https://github.com/itsfatduck/optimizerDuck/issues) on GitHub with as much detail as possible: your Windows version, what you were trying to do, and what went wrong. Feature requests are also welcome.

## Still having issues?

If you continue to experience problems:

- Ask for help in our [Discord community](https://discord.gg/tDUBDCYw9Q)
- Report the issue on [GitHub Issues](https://github.com/itsfatduck/optimizerDuck/issues/new/choose)
