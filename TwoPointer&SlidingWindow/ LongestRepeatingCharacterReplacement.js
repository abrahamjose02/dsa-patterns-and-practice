
//optimal solution

function LonggestRepeatingCharacterReplacement(s,k){
    let n = s.length
   let left = 0
   let maxFreq = 0
   let maxLength = 0
   let freq = new Array(26).fill(0)
   for(let right = 0;right<n;right++){
    let rightCharIndex = s.charCodeAt(right) - 65
    freq[rightCharIndex]++
    maxFreq = Math.max(maxFreq,freq[rightCharIndex])
    const windowLength = right - left + 1
    const replacementNeeded = windowLength - maxFreq
    if(replacementNeeded > k){
        let leftCharIndex = s.charCodeAt(left) - 65
        freq[leftCharIndex]--
        left++
    }
    maxLength = Math.max(maxLength,right-left+1)
   }
   return maxLength
}

//Another method of solving the problem

function LonggestRepeatingCharacterReplacement(s,k){
    let n = s.length;
    let map = new Map()
    let left = 0
    let maxFrequency = 0
    let maxLength = 0
    for(let right = 0;right<n;right++){
        map.set(s[right],(map.get(s[right])||0)+1)
        maxFrequency = Math.max(maxFrequency,map.get(s[right]))
        while((right - left + 1) - maxFrequency > k){
            map.set(s[left],(map.get(s[left]) - 1))
            left++
        }
        maxLength = Math.max(maxLength,right - left + 1)
    }
    return maxLength
}