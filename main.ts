function arrowmemory () {
    arrowint = randint(1, 4)
    arrowint2 = randint(1, 4)
    arrowint3 = randint(1, 4)
    arrowint4 = randint(1, 4)
    if (arrowint == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
    if (arrowint == 2) {
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
    if (arrowint == 3) {
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (arrowint == 4) {
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
    if (arrowint2 == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
    if (arrowint2 == 2) {
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
    if (arrowint2 == 3) {
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (arrowint2 == 4) {
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
    if (arrowint3 == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
    if (arrowint3 == 2) {
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
    if (arrowint3 == 3) {
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (arrowint3 == 4) {
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
    if (arrowint4 == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
    if (arrowint4 == 2) {
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
    if (arrowint4 == 3) {
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
    if (arrowint4 == 4) {
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
}
function colormemory () {
    arrowint = randint(1, 4)
    arrowint2 = randint(1, 4)
    arrowint3 = randint(1, 4)
    arrowint4 = randint(1, 4)
    if (arrowint == 1) {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
    }
    if (arrowint == 2) {
        strip.showColor(neopixel.colors(NeoPixelColors.Orange))
    }
    if (arrowint == 3) {
        strip.showColor(neopixel.colors(NeoPixelColors.Yellow))
    }
    if (arrowint == 4) {
        strip.showColor(neopixel.colors(NeoPixelColors.Green))
    }
    if (arrowint2 == 1) {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
    }
    if (arrowint2 == 2) {
        strip.showColor(neopixel.colors(NeoPixelColors.Orange))
    }
    if (arrowint2 == 3) {
        strip.showColor(neopixel.colors(NeoPixelColors.Yellow))
    }
    if (arrowint2 == 4) {
        strip.showColor(neopixel.colors(NeoPixelColors.Green))
    }
    if (arrowint3 == 1) {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
    }
    if (arrowint3 == 2) {
        strip.showColor(neopixel.colors(NeoPixelColors.Orange))
    }
    if (arrowint3 == 3) {
        strip.showColor(neopixel.colors(NeoPixelColors.Yellow))
    }
    if (arrowint3 == 4) {
        strip.showColor(neopixel.colors(NeoPixelColors.Green))
    }
    if (arrowint4 == 1) {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
    }
    if (arrowint4 == 2) {
        strip.showColor(neopixel.colors(NeoPixelColors.Orange))
    }
    if (arrowint4 == 3) {
        strip.showColor(neopixel.colors(NeoPixelColors.Yellow))
    }
    if (arrowint4 == 4) {
        strip.showColor(neopixel.colors(NeoPixelColors.Green))
    }
}
function soundmemory () {
    arrowint = randint(1, 4)
    arrowint2 = randint(1, 4)
    arrowint3 = randint(1, 4)
    arrowint4 = randint(1, 4)
    if (arrowint == 1) {
        music.play(music.stringPlayable("C5 - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint == 2) {
        music.play(music.stringPlayable("B - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint == 3) {
        music.play(music.stringPlayable("A - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint == 4) {
        music.play(music.stringPlayable("G - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint2 == 1) {
        music.play(music.stringPlayable("C5 - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint2 == 2) {
        music.play(music.stringPlayable("B - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint2 == 3) {
        music.play(music.stringPlayable("A - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint2 == 4) {
        music.play(music.stringPlayable("G - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint3 == 1) {
        music.play(music.stringPlayable("C5 - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint3 == 2) {
        music.play(music.stringPlayable("B - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint3 == 3) {
        music.play(music.stringPlayable("A - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint3 == 4) {
        music.play(music.stringPlayable("G - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint4 == 1) {
        music.play(music.stringPlayable("C5 - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint4 == 2) {
        music.play(music.stringPlayable("B - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint4 == 3) {
        music.play(music.stringPlayable("A - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
    if (arrowint4 == 4) {
        music.play(music.stringPlayable("G - - - - - - - ", 210), music.PlaybackMode.UntilDone)
    }
}
let strip: neopixel.Strip = null
let arrowint4 = 0
let arrowint3 = 0
let arrowint2 = 0
let arrowint = 0
let starterint = randint(1, 3)
if (starterint == 1) {
    basic.showString("Color Memory!")
    colormemory()
}
if (starterint == 2) {
    basic.showString("Sound Memory")
    soundmemory()
}
if (starterint == 3) {
    basic.showString("Arrow Memory")
    arrowmemory()
}
basic.forever(function () {
    strip = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)
})
