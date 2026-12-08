let componds = [], macros = []
let windowheight, windowwidth
let glyfhselect, signalselect, compondselect, add, remove, ame, reset, loadoptions, load
let primmary, secondary, debug = false
glyfhs = []

function preload() {
  jsonload()
  loadoptions = createSelect(false)
}

function setup() {
  createCanvas(400, 400);
  windowheight = height 
  windowwidth = width

  glyfhs.push(new glyfh())

  loadcomponds()
  loadmacros()

  glyfhselect = createSelect(false)
  glyfhselect.option("first",0)

  signalselect = createSelect(false)
  signalselect.option("primmary",true)
  signalselect.option("secondary",false)
  
  compondselect = createSelect(false)

  for (let i = 0; i < componds.length; i++) {
    compondselect.option(componds[i].debug, i)
  }

  add = createButton("add")
  remove = createButton("remove")

  primmary = createElement("p", "")
  secondary = createElement("p", "")

  ame = createInput("", "text")
  reset = createButton("new")
  
  load = createButton("load")

  for (let i = 0; i < glyfhsaves.projects.length; i++) {
    loadoptions.option(glyfhsaves.projects[i][0], i)
  }
  
  glyfhselect.style("height", "21px")
  signalselect.style("height", "21px")
  compondselect.style("height", "21px")
  add.style("height", "21px")
  remove.style("height", "21px")

  loadoptions.style("height", "21px")
  load.style("height", "21px")
  ame.parent(document.getElementById("top"))
  ame.style("width", "207px")
  reset.parent(document.getElementById("top"))
  load.parent(document.getElementById("top"))
  loadoptions.parent(document.getElementById("top"))
  


  noFill()
  strokeWeight(3)
  
}

function draw() {
  background(220);
  glyfhs[0].primmarysignal.splice(0)
  glyfhs[0].secondarysignal.splice(0)

  for (let i = 0; i < glyfhs[0].primmarytext.length; i++) {
    glyfhs[0].primmarysignal.push(glyfhs[0].primmarytext[i])
    for (let j = 0; j < macros.length; j++) {
      if (i < glyfhs[0].primmarytext.length - macros[j].componds.length + 1) {
        let equal = true
        for (let n = 0; n < macros[0].componds.length; n++) {
          if (glyfhs[0].primmarytext[i + n].name != macros[j].componds[n].name) {
            equal = false
          } 
        }
        if (equal == true) {
          glyfhs[0].primmarysignal.pop()
          glyfhs[0].primmarysignal.push(macros[j])
          i += (macros[0].componds.length - 1)
        }
        
      }
      
    }
  }

  for (let i = 0; i < glyfhs[0].secondarytext.length; i++) {
    glyfhs[0].secondarysignal.push(glyfhs[0].secondarytext[i])
    for (let j = 0; j < macros.length; j++) {
      if (i < glyfhs[0].secondarytext.length - macros[j].componds.length + 1) {
        let equal = true
        for (let n = 0; n < macros[0].componds.length; n++) {
          if (glyfhs[0].secondarytext[i + n].name != macros[j].componds[n].name) {
            equal = false
          } 
        }
        if (equal == true) {
          glyfhs[0].secondarysignal.pop()
          glyfhs[0].secondarysignal.push(macros[j])
          i += (macros[0].componds.length - 1)
        }
        
      }
      
    }
  }
  
  glyfhs[0].show(1,1, debug)

  primmary.html(""+glyfhs[glyfhselect.value()].written(glyfhs[glyfhselect.value()].primmarysignal))
  secondary.html(""+glyfhs[glyfhselect.value()].written(glyfhs[glyfhselect.value()].secondarysignal))
  
  add.mousePressed(function() {
    if (signalselect.value() == "true") {
      glyfhs[glyfhselect.value()].primmarytext.push(componds[compondselect.value()])
    } else {
      glyfhs[glyfhselect.value()].secondarytext.push(componds[compondselect.value()])
    }
    
  })

  remove.mousePressed(function() {
    if (signalselect.value() == "true") {
      glyfhs[glyfhselect.value()].primmarytext.pop()
    } else {
      glyfhs[glyfhselect.value()].secondarytext.pop()
    }
  })

  reset.mousePressed(function() {
      glyfhs.splice(0)
      glyfhs.push(new glyfh())
    
  })

  load.mousePressed(function() {
      glyfhs.splice(0)

      for (let g = 0; g < glyfhsaves.projects[loadoptions.value()].length-1; g++) {
        glyfhs.push(new glyfh())
        for (let p = 0; p < glyfhsaves.projects[loadoptions.value()][g+1].primmary.length; p++) {
          glyfhs[g].primmarytext.push(componds[findcompondbyname(glyfhsaves.projects[loadoptions.value()][g+1].primmary[p])])
        }
        for (let p = 0; p < glyfhsaves.projects[loadoptions.value()][g+1].secondary.length; p++) {
          glyfhs[g].secondarytext.push(componds[findcompondbyname(glyfhsaves.projects[loadoptions.value()][g+1].secondary[p])])
        }
        
      }
  })
}