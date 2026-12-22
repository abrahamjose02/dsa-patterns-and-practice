var wordPattern = function(pattern, s) {
    let words = s.split(" ")
    if(pattern.length !== words.length) return false
    let patternMap = new Map()
    let SMap = new Map()
    for(let i=0;i<pattern.length;i++){
        let source = pattern[i]
        let target = words[i]
        if(patternMap.has(source) && patternMap.get(source) !== target){
            return false
        }
        if(SMap.has(target) && SMap.get(target) !== source){
            return false
        }
        patternMap.set(source,target)
        SMap.set(target,source)
    }
    return true
};