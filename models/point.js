export class Point{
    constructor(x,y){
        this.x = x;
        this.y = y;
    }

    move(direction){
        switch(direction){
            case '^': return new Point (this.x, this.y+1);
            case 'v': return new Point (this.x, this.y-1);
            case '>': return new Point (this.x+1, this.y);
            case '<': return new Point (this.x-1, this.y);
            default: return this;
        }
    }
    key(){
        return `${this.x},${this.y}`;
    }
}