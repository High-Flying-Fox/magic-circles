class glyfh {
    constructor() {
        this.primmarysignal = []
        this.secondarysignal = []
        this.primmarytext = []
        this.secondarytext = []
    }

    show(sizex, sizey, debug) {
        let y = 0
        for (let i = 0; i < this.primmarysignal.length; i++) {
            y += this.primmarysignal[i].size.y
        }
        let x = 0
        for (let i = 0; i < this.primmarysignal.length; i++) {
            if (this.primmarysignal[i].size.x > x) {
                x = this.primmarysignal[i].size.x
            }
        }
        if (this.primmarysignal.length > 0) {
            let height = (((windowheight) - y)/2 + (this.primmarysignal[0].size.y/2) * sizey) 
            for (let i = 0; i < this.primmarysignal.length; i++) {
                this.primmarysignal[i].show(width / 2 - this.primmarysignal[i].size.x, height, sizex, sizey, debug)
                if (i < this.primmarysignal.length-1) {
                    height += (this.primmarysignal[i].size.y/2) * sizey + (this.primmarysignal[i+1].size.y/2) * sizey
                }
            }

            

        }

        let y2 = 0
        for (let i = 0; i < this.secondarysignal.length; i++) {
            y2 += this.secondarysignal[i].size.y
        }

        let x2 = 0
        for (let i = 0; i < this.secondarysignal.length; i++) {
            if (this.secondarysignal[i].size.x > x2) {
                x2 = this.secondarysignal[i].size.x
            }
        }
        x2 += x + 40

        if (this.secondarysignal.length > 0) {
            let height = (((windowheight) - y2)/2 + (this.secondarysignal[0].size.y/2) * sizey) 
            for (let i = 0; i < this.secondarysignal.length; i++) {
                this.secondarysignal[i].show(width / 2 - this.secondarysignal[i].size.x + ((x/2 + 10)+this.secondarysignal[i].size.x/2), height, sizex, sizey, debug)
                this.secondarysignal[i].show(width / 2 - this.secondarysignal[i].size.x -  ((x/2 + 10)+this.secondarysignal[i].size.x/2), height, sizex, sizey, debug)
                if (i < this.secondarysignal.length-1) {
                    height += (this.secondarysignal[i].size.y/2) * sizey + (this.secondarysignal[i+1].size.y/2) * sizey
                }
            }

        }

        push()
            translate(width/2,((windowheight/2)))
            if (y > y2) {
                line(x/2 + 5, -y/2 + 10, x/2 + 5, y/2 - 10)
                line(-x/2 - 5, -y/2 + 10, -x/2 - 5, y/2 - 10)
            } else {
                line(x/2 + 5, -y2/2 + 10, x/2 + 5, y2/2 - 10)
                line(-x/2 - 5, -y2/2 + 10, -x/2 - 5, y2/2 - 10)
            }
            
        pop()

        y2 = y2

        push()
        translate(width/2,((windowheight/2)))
        ellipseMode(CENTER)
        if (y > x2 || y2 > x2) {
            if (y > y2) {
                ellipse(0,0,y + 32, y + 32)
            } else {
                ellipse(0,0,y2 + 32, y2 + 32)
            }
        } else {
            ellipse(0,0,x2 + 32, x2 + 32)
        }
        
        
        pop()
    }

    debug() {
        let arr = ""
        for (let i = 0; i < this.primmarysignal.length; i++) {
            arr += "[" + this.primmarysignal[i].debug + "]"
        }
        console.log(arr)
    }

    written(signal) {
        let arr = ""
        for (let i = 0; i < signal.length; i++) {
            arr += "" + signal[i].name + " "
        }
        return arr
    }
}