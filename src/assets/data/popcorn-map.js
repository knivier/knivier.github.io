// Each route is a sequence of [icon, label, explanation, implementation note].
window.POPCORN_MAP = [
    { name: "Startup", title: "From host to shell", steps: [
        ["build","Build","Your computer builds Popcorn and packages it into a disk image. This computer is called the host.","scripts/core.sh all builds the kernel and UEFI image. The build tools stay on the host."],
        ["pc","Launch","QEMU starts a virtual computer, called the guest, using that disk image.","scripts/core.sh run-uefi starts QEMU with UEFI firmware. The GRUB route uses an ISO instead."],
        ["load","Load","A small loader puts Popcorn into memory and hands it control of the virtual computer.","BOOTX64.EFI or GRUB passes the memory map and boot information to the kernel."],
        ["chip","Initialize","Popcorn sets up memory, a timer and a way to share processor time. Drivers connect it to the keyboard and display.","kernel.asm hands off to kmain. The initialization code in core/init.c prepares the system and calls rust_init during the transition to the console."],
        ["terminal","Shell","The shell is the prompt where you can type commands. Try sysinfo to see what hardware Popcorn found.","core/shell.c reads keyboard input from /dev/kbd and sends text to the console. Rust handles drawing through tty0 or fb0."]
    ]},
    { name: "Keyboard", title: "From keypress to screen", steps: [
        ["keys","Keypress","A keyboard signals that a key has changed state.","On the legacy keyboard path, IRQ1 reaches the interrupt controller."],
        ["chip","Interrupt","The processor briefly pauses its work to handle the keyboard signal.","The processor uses the interrupt descriptor table to find the registered handler."],
        ["queue","Input","The keyboard driver makes the input available to the kernel.","The Rust driver exposes keyboard input through /dev/kbd."],
        ["terminal","Display","The shell or the Dolphin editor reads the input and updates the screen.","The C console maintains the text. The Rust display backend draws it."]
    ]},
    { name: "Timer", title: "How tasks share a processor", steps: [
        ["clock","Tick","A hardware timer sends a signal at regular intervals.","The programmable interval timer uses IRQ0."],
        ["chip","Interrupt","The processor hands control to the timer handler.","The interrupt controller routes the signal to timer_interrupt_handler."],
        ["queue","Schedule","Popcorn checks which tasks are ready to run and which are still waiting.","The tick handler calls scheduler_tick after startup."],
        ["pc","Resume","The processor continues the current task or switches to another one.","The scheduler can preempt the current task and restore another task’s saved state."]
    ]},
    { name: "System calls", title: "How software asks for a service", steps: [
        ["terminal","Request","Software asks Popcorn for a service, such as reading from a device.","A system call passes a request number and arguments through the kernel’s interface."],
        ["chip","Route","The kernel looks up the code that handles the request.","The int 0x80 entry reaches syscall_dispatch. This is a software request, separate from hardware interrupts."],
        ["queue","Read","For a device read, Popcorn asks the matching driver for data.","Device calls go through the drive registry."],
        ["load","Return","The caller receives the result or an error if the request failed.","This describes the kernel interface. Full support for separate user programs is planned."]
    ]}
];
