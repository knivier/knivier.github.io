// Published roadmap. Each task is [stable ID, description, completed].
window.POPCORN_ROADMAP = {
  updated: "December 22, 2026",
  stages: [
    {
      id: "foundation", date: "Dec 2026", title: "Strengthen the kernel",
      tasks: [
        ["boot-cleanup", "Remove the unused boot path and improve startup speed and processor setup.", true],
        ["ownership", "Track who owns every piece of memory and test the new memory manager.", true],
        ["memory", "Keep kernel memory separate from other memory.", true],
        ["acpi", "Read the computer’s hardware descriptions through ACPI.", true],
        ["clock", "Improve timekeeping accuracy.", true],
        ["interrupts", "Update how devices signal the processor.", true],
        ["iommu", "Limit each device to its assigned memory using the IOMMU.", true],
        ["faults", "Handle serious hardware errors cleanly.", true]
      ]
    },
    {
      id: "cores", date: "Dec 2026", title: "Use every processor core",
      tasks: [
        ["startup", "Start all available cores.", true],
        ["sync", "Coordinate access to shared data.", true],
        ["balance", "Distribute tasks fairly across the cores.", true],
        ["watchdog", "Detect hangs and handle crashes across cores.", true]
      ]
    },
    {
      id: "applications", date: "Dec 2026", title: "Run applications safely",
      tasks: [
        ["userspace", "Run apps in user space so one crash doesn’t take down the kernel.", true],
        ["loader", "Load and run application files from disk.", true],
        ["calls", "Build a custom system call interface with a POSIX layer for C programs.", true],
        ["sdk", "Provide a toolkit for writing apps in Rust and C.", true]
      ]
    },
    {
      id: "processes", date: "Dec 2026", title: "Manage programs from launch to exit",
      tasks: [
        ["lifecycle", "Clean up memory and other resources when a program exits.", true],
        ["spawn", "Launch programs with one spawn operation.", true],
        ["access", "Give each program only the resources explicitly assigned to it.", true]
      ]
    },
    {
      id: "files", date: "Dec 2026", title: "Bring files and networking to apps",
      tasks: [
        ["storage", "Offer one way to access different disks and file formats.", true],
        ["network", "Let applications use the kernel’s existing network connections.", true]
      ]
    },
    {
      id: "future", date: "2028 and beyond", title: "Move services out of the kernel",
      tasks: [
        ["permissions", "Issue precise permissions that can be revoked.", true],
        ["messaging", "Let programs exchange messages quickly and securely.", true],
        ["drivers", "Move drivers outside the core so a failed driver can restart.", false],
        ["desktop", "Add graphics, windows, mouse input and audio.", false],
        ["packages", "Package, launch and isolate applications.", false],
        ["power", "Improve laptop battery life.", false],
        ["self-host", "Build Popcorn from inside Popcorn.", false],
        ["release", "Define the requirements for v1.0.", false]
      ]
    }
  ],
  history: [
    ["Dec 2026", "0.8 · The Communications Update", "On a ThinkPad T14s, fetch retrieved a web page over Wi-Fi and httpd served a file to a Mac. The release also introduced PDFS and isolated Rust and C programs."],
    ["Dec 2026", "Wi-Fi on a ThinkPad T14s", "Popcorn could scan, join a network, retry a failed connection and ping over Wi-Fi. Work began on the 0.8 memory manager."],
    ["Nov 2026", "Wired networking", "Ping worked over a wired connection. Screen drawing and task switching improved, and the project gained a driver framework, USB boot logs and parallel shell tests."],
    ["Sep – Oct 2026", "Real disks and USB installation", "Popcorn could install to a USB drive and boot on physical hardware. Rust drivers, FAT32 storage, crash reports, hardware timekeeping and Windows builds arrived.", "v0.7 · Oct 2026"],
    ["Jun 2026", "Booting on modern PCs", "Popcorn gained UEFI startup, including on computers without legacy boot support. One command built the complete image.", "v0.6"],
    ["Apr 2026", "Mac builds and virtual memory", "The keyboard began signaling new input. Work started on separate memory maps for programs."],
    ["Jan – Mar 2026", "A consolidated release", "Fedora 43 builds worked and the late 2025 changes came together in one release.", "v0.5 · Mar 2026"],
    ["Nov 2025", "Program foundations", "The kernel gained early support for starting and waiting on processes, mapping memory and reading file information. Security fixes followed."],
    ["Oct 2025", "64-bit multitasking", "Popcorn began switching between tasks. The Dolphin editor, command history, system calls, hardware detection and memory tracking arrived."],
    ["Mar 2025", "Files and folders", "An in-memory file system made it possible to create, read and organize files.", "v0.4"],
    ["Jan 2025", "First boot", "A virtual computer started Popcorn, displayed text and accepted commands. The first plug-ins, called Pops, ran alongside a basic clock.", "v0.2 and v0.3"]
  ]
};
