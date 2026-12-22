var reverseWords = function(s) {
    let words = s.split(" ")
    let reverseWords = words.map((word) => word.split("").reverse().join(""))
    return reverseWords.join(" ")
};

//Two pointer apporach

function reverseSegment(char,left,right){
   while(left < right){
    [char[left],char[right]] = [char[right],char[left]]
    left++
    right--
   }
   return char
}
var reverseWords = function(s) {
    let char = s.split("")
    let left = 0
    for(let right = 0;right <= char.length;right++){
        if(right === char.length || char[right] === " "){
            reverseSegment(char,left,right-1)
            left = right + 1
        }
    }
    return char.join("")
};