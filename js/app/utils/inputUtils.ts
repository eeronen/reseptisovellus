export const handleInputChange = (
    event: any, // TODO: find a proper typing for this
    changeFunction: (input: string | number) => void
): void => {
    const target = event.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const parsedValue = parseFloat(value) || value;
    changeFunction(parsedValue);
};
