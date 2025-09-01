type RivAnimation = {
    name: string;
    riv_file_url: string;
};

export const rivAnimations: RivAnimation[] = [
    { name: "Generics", riv_file_url: "/animations/generic_medicine.riv" },
    { name: "Branded Generics", riv_file_url: "/animations/branded_generics.riv" },
    { name: "APIs", riv_file_url: "/animations/api.riv" },
    { name: "Biosimilars", riv_file_url: "/animations/biosimilar.riv" },
    { name: "Novel Molecules", riv_file_url: "/animations/novel_molecules.riv" },
    { name: "Consumer Health", riv_file_url: "/animations/consumer_health.riv" },
];

export const getRivUrlByIndex = (index: number): string => rivAnimations[index]?.riv_file_url || "";
