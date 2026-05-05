const inventory = [
    " apple_phone ",
    " mAcBook_PRO ",
    " iPaD_aIr ",
    " storage_case "
];
const VacuumSpace = inventory.map(item=> item.trim());
const onlyDevices = VacuumSpace.filter(item => !item.toLowerCase().includes("case"));
const cleanUnders = onlyDevices.map(item => item.replace(/_/g, " "));
console.log(cleanUnders);