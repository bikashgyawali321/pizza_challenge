import { Point } from "./models/point.js";
import fs from "node:fs";


//function for part 1
function countHousesInPart1(directions){
    const visitedHouses = new Set();
    let currentPosition= new Point(0,0);
    visitedHouses.add(currentPosition.key());

    for (const d of directions){
        currentPosition= currentPosition.move(d);
        visitedHouses.add(currentPosition.key());
    }
    return visitedHouses.size;
}

//function for part 2
function countHousesInPart2(directions){
    const visitedHouses = new Set();
    let mariaPosition= new Point(0,0);
    let clovisPosition= new Point(0,0);

    visitedHouses.add(mariaPosition.key());

    for (let i=0; i<directions.length; i++){
        const d = directions[i];
        if(i%2===0){
            mariaPosition= mariaPosition.move(d);
            visitedHouses.add(mariaPosition.key());
        }
        else{
            clovisPosition= clovisPosition.move(d);
            visitedHouses.add(clovisPosition.key());
        }
    }
    return visitedHouses.size;
}

//main function
function main(){
    const input = fs.readFileSync('input.txt', 'utf-8').trim();

    const part1Result = countHousesInPart1(input);
    console.log('Part 1: Number of houses that receive at least one pizza:', part1Result);
    const part2Result = countHousesInPart2(input);
    console.log('Part 2: Number of houses that receive at least one pizza:', part2Result);
}
main();

