function NoOfBoatsToRescue(people,limit){
    let n = people.length
    people.sort((a,b)=>a-b)
    let left = 0
    let boatRequired = 0
    let right = n-1
    let weight = 0
    while(left <= right){
        weight = people[left] + people[right]
        if(weight <= limit){
            boatRequired++
            left++
            right--
        }
        else if(weight > limit){
            boatRequired++
            right--
        }
    }
    return boatRequired
}