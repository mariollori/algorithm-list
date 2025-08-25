// Es menos optimo tiene mas operaciones dado q en cada 
// bucle  hace 3 asignaciones
function insertionSortMine(arr:number[]):number[]{
  if(arr.length < 2) return arr;
  for(let i = 1; i < arr.length;i++){
      let currentIndex = i;
      while(arr[currentIndex]! < arr[currentIndex-1]!){
          const currentValue = arr[currentIndex]!;
          arr[currentIndex] = arr[currentIndex-1]!
          arr[currentIndex-1] = currentValue;          
        currentIndex--;
    } 
  }
  return arr;

}

// Es mucho mas optimo solo hace un desplazaminto y realiza 1 asignacion en cada
// bucle , y una operacion final para asingar el valor a su posicion correcta
function insertionSort(arr: number[]): number[] {
    if (arr.length < 2) return arr;
    for (let i = 1; i < arr.length; i++) {
        let value = arr[i]!;
        let j = i - 1;
        while (j >= 0 && value < arr[j]!) {
            arr[j + 1] = arr[j]!;
            j--;
        }
        arr[j + 1] = value;
    }
    return arr;

}

export { insertionSort }