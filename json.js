let json, glyfhsaves

function jsonload() {
    json = loadJSON("objectlibraries/basic.json")
    glyfhsaves = loadJSON("saves.json")
}

function loadcomponds() {
    for (let i = 0; i < json.componds.length; i++) {
        componds.push(new compond(json.componds[i]))
    }
    console.log(componds)
}

function loadmacros() {
    for (let i = 0; i < json.macros.length; i++) {
        macros.push(new macro(json.macros[i]))
    }
    console.log(macros)
}

class macro {
    constructor(json) {
        this.size = json.size
        this.name = json.name
        this.debug = json.debug
        this.componds = json.componds
    }

    show(x, y, sx, sy, debug) {
        push()
        translate(x, y)
        translate(this.size.x/3, 0)

        for (let i = 0; i < this.componds.length; i++) {
            let id = findcompondbyname(this.componds[i].name)
            let xratio = (1/componds[id].size.x)*(this.size.x*sy)*this.componds[i].size.x
            let yratio = (1/componds[id].size.y)*(this.size.y*sy)*this.componds[i].size.y
            componds[id].show(0 + this.componds[i].position.x, 0 + this.componds[i].position.y, xratio, yratio, debug)
        }
        pop()
        push()
        translate(x, y)
            
        translate(this.size.x, 0)
        if (debug) {
                
                
            stroke(255, 0, 0, 200)
            strokeWeight(1)
            rectMode(CENTER)
            rect(0, 0, this.size.x * sx, this.size.y * sy)
        }
        pop()
    }
}

class compond {
    constructor(json) {
        this.name = json.name
        this.debug = json.debug
        this.render = json.objects
        this.size = json.size
    }

    show(x, y, sx, sy, debug) {
        for (let i = 0; i < this.render.length; i++) {
            push()
            translate(x, y)
            
            translate(this.size.x, 0)
            if (this.render[i].rotation != undefined) {
                rotate(this.render[i].rotation.angle)
            }
            if (this.render[i].shape == "elipse") {
                ellipseMode(CENTER)
                ellipse(this.render[i].position.x, this.render[i].position.y, this.render[i].size.x * sx, this.render[i].size.y * sy)
            }
            if (this.render[i].shape == "triangle") {
                triangle(this.render[i].position.one.x * sx, this.render[i].position.one.y * sy, this.render[i].position.two.x * sx, this.render[i].position.two.y * sy, this.render[i].position.three.x * sx, this.render[i].position.three.y * sy)
            }
            if (this.render[i].shape == "arc") {
                rotate(-this.render[i].rotation.angle)
                angleMode(DEGREES)
                arc(this.render[i].position.x * sx, this.render[i].position.y * sy, this.render[i].size.x * sx, this.render[i].size.y * sy, this.render[i].rotation.angle, this.render[i].rotation.angle + this.render[i].rotation.change)
            }
            if (this.render[i].shape == "line") {
                line(this.render[i].position.one.x * sx, this.render[i].position.one.y * sy, this.render[i].position.two.x * sx, this.render[i].position.two.y * sy)
            }
            if (this.render[i].shape == "rectangle") {
                rectMode(CENTER)
                rect(this.render[i].position.x, this.render[i].position.y, this.render[i].size.x * sx, this.render[i].size.y * sy)
            }
            if (this.render[i].shape == "point") {
                rectMode(CENTER)
                strokeWeight(5)
                point(this.render[i].position.x * sx, this.render[i].position.y * sy)
            }
            if (debug) {
                
                if (this.render[i].rotation != undefined) {
                    rotate(-this.render[i].rotation.angle)
                }
                stroke(255, 0, 0, 200)
                strokeWeight(1)
                rectMode(CENTER)
                rect(0, 0, this.size.x * sx, this.size.y * sy)
            }
            pop()
        }
    }
}

function findcompondbyname(name) {
    let id = -1
    for (let i = 0; i < componds.length; i++) {
        if (componds[i].name == name) {
            id = i
            
        }
    }

    if (id < 0) {
        return undefined
    } else {
    return id
    }
}