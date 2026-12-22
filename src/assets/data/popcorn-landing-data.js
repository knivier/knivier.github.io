// Each entry adds one expandable example to "What works today".
window.POPCORN_LANDING = [
    {
        title: "Start a computer",
        summary: "Popcorn starts up and gives you a place to type commands.",
        detail: "Popcorn boots on real hardware and can install to a USB drive. You can also try it in QEMU, a virtual computer."
    },
    {
        title: "Check the hardware",
        summary: "Ask Popcorn what processor and memory it found.",
        detail: "Type sysinfo at the prompt for a system overview. The drive list command shows the devices Popcorn can talk to, including the keyboard and screen."
    },
    {
        title: "Connect to a network",
        summary: "Popcorn can reach another computer over Ethernet or Wi-Fi.",
        detail: "Type wifi -scan to find nearby networks on a supported ThinkPad T14s. Programs need network permission to use sockets."
    },
    {
        title: "Share processor time",
        summary: "Popcorn distributes tasks across processor cores.",
        detail: "The scheduler moves tasks between CPUs to balance the load. The ThinkPad T14s passed a 30-minute stress test using all 16 logical CPUs."
    }
];
