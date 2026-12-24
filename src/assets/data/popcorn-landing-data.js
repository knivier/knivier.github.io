// Each entry adds one expandable example to "Inside the kernel".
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
        detail: "An experimental build joined Wi-Fi on a ThinkPad T14s and sent a ping to check the connection. Support depends on your hardware."
    },
    {
        title: "Share processor time",
        summary: "Several tasks can take turns using the same processor.",
        detail: "A timer gives Popcorn regular chances to switch tasks. If one task is waiting for a keypress, another can use that time."
    }
];
