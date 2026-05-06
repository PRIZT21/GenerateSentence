// let largestCountries = [
//     {
//         largCountry:["China","India", "USA"],
//         descriptionOfCountries : "The largest Countries"
//     },
//     {
//         bestFruits:["Apple","Orange"],
//         descriptionOfFruits : "This are the two best fruits"
//     }
// ]

function generateSentence(desc, arr){
    let baseString = `The ${arr.length} ${desc} are `
    const lastIndex = arr.length - 1
    for (let i = 0; i < arr.length; i++){
        if(i === lastIndex){
            baseString += arr[i] 
        } else{
            baseString += arr[i] + ", " 
        }
        
    }
    return baseString
}

const sentence = generateSentence("highest mountains", ["Mount Everest", "K2"])
console.log(sentence)