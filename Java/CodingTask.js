//fibonacci series
function fibonacci(limit){
    let a =0;
    let b=1;
    let result =[];

    for(let i = 0;i < limit;i++){
        result.push(a);
        let next = a + b;
        a=b;
        b=next;
    }
    return result;
}
console.log(fibonacci(10));

//Move Zeroes to end
function movezeros(arr){
    let result=[];
    for(let i=0;i < arr.length;i++){
        if(arr[i] !== 0){
            result.push(arr[i]);
        }
    }
    while(result.length < arr.length){
          result.push(0);
    }
    return result;
}
console.log(movezeros([0, 1, 0, 3, 12]));

//Recursive Flatten & SUm
const numbers = [1,[2,3],[4],5]
function flattenSum(arr){
    let sum = 0;
    for(let i =0;i<arr.length;i++){
        if(Array.isArray(arr[i])){
            sum += flattenSum(arr[i]);
        }
        else{
            sum += arr[i];
        }
    }
    return sum;
}
console.log(flattenSum(numbers));