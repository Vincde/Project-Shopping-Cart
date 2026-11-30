export default function randomizeHomeArray(items) {
    let homeArray = [];
    let exclude = [];
    if(items){
      for(let i = 1; i <= 6; i++){
        let random = Math.floor(Math.random() * 20) + 1;
        while(exclude.includes(random)){
          random = Math.floor(Math.random() * 20) + 1;
        }
        exclude.push(random);
        const elem = items.find((el) => el.id === random);
        homeArray.push({...elem});
      }
      return homeArray;
    }
    return [];
}