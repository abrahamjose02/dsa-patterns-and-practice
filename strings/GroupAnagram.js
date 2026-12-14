function GroupAnagram(strs){
    let n = strs.length
    let map = new Map()
    let result = []
    for(let str of strs){
       let key = str.split("").sort().join("")
       if(!map.has(key)){
        map.set(key,[str])
       }
       else{
        map.get(key).push(str)
       }
    }
    return [...map.values()]
}

// optimized method

function GroupAnagram(strs){
    let map = new Map()

    for(let str of strs){
        let freq = new Array(26).fill(0)
        for(let char of str){
            let index = char.charCodeAt(0) - 'a'.charCodeAt(0)
            freq[index]++
        }
        let key = freq.join("#")
        if(!map.has(key)){
            map.set(key,[str])
        }
        else{
            map.get(key).push(str)
        }
    }
    return [...map.values()]
}