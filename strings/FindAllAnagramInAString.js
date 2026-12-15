function FindAllAnagramInAString(s,p){
    let n = s.length
    let size = p.length
    let pFreq = new Array(26).fill(0);
    let windowFreq = new Array(26).fill(0);
    let result = []
    let left = 0
    for(let char of p){
        let index = char.charCodeAt(0) - 'a'.charCodeAt(0)
        pFreq[index]++
    }
    for(let right=0;right<n;right++){
        let index = s[right].charCodeAt(0) - 'a'.charCodeAt(0)
        windowFreq[index]++
        if(right - left + 1 > size){
            let index = s[left].charCodeAt(0) - 'a'.charCodeAt(0)
            windowFreq[index]--
            left++
        }
        let isAnagram = windowFreq.every((value,index)=>{
            return value === pFreq[index]
        })
        if(isAnagram){
            result.push(left)
        }
    }
    return result
}