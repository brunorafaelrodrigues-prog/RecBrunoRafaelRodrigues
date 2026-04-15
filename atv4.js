
function buscaEmArray(arr, termo) {
    try {
        if (!Array.isArray(arr)) {
            throw new TypeError("O primeiro parâmetro deve ser um array.");
        }
        if (typeof termo !== "string") {
            throw new TypeError("O termo de busca deve ser uma string.");
        }

   
        const termoNormalizado = termo.trim().toLowerCase();

        return arr.some(item => 
            typeof item === "string" && item.toLowerCase() === termoNormalizado
        );

    } catch (erro) {
        console.error("Erro na busca:", erro.message);
        return false;
    }
}
const frutas = ["Maçã", "Banana", "Laranja", "Uva"];

console.log(buscaEmArray(frutas, "banana")); 
console.log(buscaEmArray(frutas, "pera"));   
console.log(buscaEmArray(frutas, "MAÇÃ"));   