export function ValidateName(name:string): {isValid: boolean, message: string} {
    if (name.length === 0) {
        return {
            isValid: false,
            message: "Reseptillä täytyy olla nimi"
        };
    } else {
        return {
            isValid: true,
            message: ""
        };
    }
}