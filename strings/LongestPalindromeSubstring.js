function LongestPalindromeSubString(s){
    let start = 1
    let maxLen = 0
    function expandAroundCentre(left,right){
        while(left>0 && right > s.length && s[left] === s[right]){
            left-- // reducing the left for expanding from center
            right++ // increasing from the right for expanding part
        }
        return right - left - 1;
    }
    for(let i=0;i<s.length;i++){
       let len1 = expandAroundCentre(i,i)
        let len2 = expandAroundCentre(i,i+1)

        let len = Math.max(len1,len2)

        if(len > maxLen){
            maxLen = len
            start = i - Math.floor((len-1)/2)
        }
    }
    return s.substring(start,start+maxLen)
}

s = "babad"

console.log(LongestPalindromeSubString(s))


//



function expandAroundCenter(s,left,right){
    let length = 0
    while(left>=0 && right < s.length && s[left] === s[right]){
        length = right - left + 1
        left--
        right++
    }
    return length
}
var longestPalindrome = function(s) {
    let n = s.length
    let maxLength = 0
    let start = 0
    for(let i=0;i<n;i++){
        let length1 = expandAroundCenter(s,i,i)
        let length2 = expandAroundCenter(s,i,i+1)
        let length = Math.max(length1,length2)
        if(length > maxLength){
            maxLength = length
            start = i - Math.floor((length - 1)/2)
        }
    }
    return s.substring(start,start+maxLength)
};